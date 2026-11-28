import React, { useState, useRef, useEffect } from 'react';
import { Zap, CheckCircle2, XCircle, Award, RotateCcw, Save, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import PageHeader from '../components/PageHeader';
import { apiRequest } from '../config/apiClient';
import MarkdownRenderer from '../components/MarkdownRenderer';
import { usePersistentArtifact } from '../hooks/usePersistentArtifact';

const Quiz = () => {
    const activeSessionId = (() => {
        try {
            return localStorage.getItem('asb_active_session_id') || 'default_session';
        } catch {
            return 'default_session';
        }
    })();

    const { data: savedQuizArtifact, setData: setSavedQuizArtifact, status: artifactStatus, isHydrated } = usePersistentArtifact({
        sessionId: activeSessionId,
        kind: 'quiz',
        initial: null
    });

    const [topic, setTopic] = useState('');
    const [quiz, setQuiz] = useState(null);
    const [loading, setLoading] = useState(false);
    const [answers, setAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [savedSuccess, setSavedSuccess] = useState(false);
    const [saving, setSaving] = useState(false);
    const [activityLogged, setActivityLogged] = useState(false);
    const [error, setError] = useState('');
    const quizStartTimeRef = useRef(null);
    const quizInstanceRef = useRef(null);
    const submitGuardRef = useRef(false);

    // Reconcile and restore quiz state from server artifact
    useEffect(() => {
        if (isHydrated && savedQuizArtifact) {
            if (savedQuizArtifact.topic) setTopic(savedQuizArtifact.topic);
            if (savedQuizArtifact.quiz) setQuiz(savedQuizArtifact.quiz);
            if (savedQuizArtifact.answers) setAnswers(savedQuizArtifact.answers);
            if (typeof savedQuizArtifact.submitted === 'boolean') setSubmitted(savedQuizArtifact.submitted);
        }
    }, [isHydrated, savedQuizArtifact]);

    const generateQuiz = async () => {
        if (!topic.trim() || saving || loading) return;
        submitGuardRef.current = false;
        setLoading(true);
        setQuiz(null);
        setAnswers({});
        setSubmitted(false);
        setActivityLogged(false);
        setError('');

        try {
            const data = await apiRequest('/api/generate-quiz', {
                method: 'POST',
                auth: 'optional',
                json: { topic: topic.trim() }
            });

            if (!data || !Array.isArray(data.questions) || data.questions.length === 0) {
                throw new Error('AI engine returned no questions. Please try another topic.');
            }
            const validQuestions = data.questions
                .filter(q => q && typeof q.question === 'string' && q.question.trim().length > 0 && Array.isArray(q.options) && q.options.length >= 2)
                .map(q => {
                    const rawAnswer = String(q.correct_answer || q.answer || '').trim();
                    if (!rawAnswer) return null;
                    if (!q.options.every(opt => typeof opt === 'string' && opt.trim().length > 0)) return null;
                    const normalizedOptions = q.options.map(opt => opt.trim());
                    // Reject questions with duplicate options (case-insensitive check)
                    if (new Set(normalizedOptions.map(opt => opt.toLowerCase())).size !== normalizedOptions.length) return null;
                    // Find option matching rawAnswer strictly (exact match case-insensitively)
                    const matchingOption = normalizedOptions.find(opt => opt.toLowerCase() === rawAnswer.toLowerCase());
                    if (!matchingOption) return null;
            const rawExplanation = typeof q.explanation === 'string' 
                ? q.explanation.trim() 
                : (q.explanation ? String(q.explanation) : '');
            return {
                ...q,
                question: q.question.trim(),
                options: normalizedOptions,
                correct_answer: matchingOption,
                answer: matchingOption,
                explanation: rawExplanation
            };
        })
        .filter(Boolean);

    if (validQuestions.length === 0) {
        throw new Error('Received malformed quiz questions. Please regenerate.');
    }
    const newInstanceId = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `quiz_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
            quizStartTimeRef.current = Date.now();
            quizInstanceRef.current = newInstanceId;
            setQuiz({ ...data, questions: validQuestions, instanceId: newInstanceId });
        } catch (err) {
            setError(err.kind === 'http' && !err.hasDetail
                ? 'Failed to generate quiz'
                : err.message || 'Error creating quiz.');
        } finally {
            setLoading(false);
        }
    };

    const handleSelect = (qIdx, option) => {
        if (submitted) return;
        const updatedAnswers = { ...answers, [qIdx]: option };
        setAnswers(updatedAnswers);

        // Auto-save quiz progress
        setSavedQuizArtifact({
            topic,
            quiz,
            answers: updatedAnswers,
            submitted: false,
            updatedAt: new Date().toISOString()
        });
    };

    const calculateScore = () => {
        if (!quiz || !quiz.questions) return 0;
        let score = 0;
        quiz.questions.forEach((q, idx) => {
            const correctAnswer = String(q.correct_answer || q.answer || '').trim().toLowerCase();
            const selectedAnswer = String(answers[idx] || '').trim().toLowerCase();
            if (selectedAnswer && selectedAnswer === correctAnswer) {
                score++;
            }
        });
        return score;
    };

    const handleSubmitQuiz = () => {
        if (submitGuardRef.current || submitted) return;
        submitGuardRef.current = true;
        setSubmitted(true);
        const score = calculateScore();
        const total = quiz?.questions?.length || 0;
        // Trigger celebration confetti if score >= 70%
        if (total > 0 && score / total >= 0.7) {
            try {
                confetti({
                    particleCount: 100,
                    spread: 70,
                    origin: { y: 0.6 }
                });
            } catch (error) {
                console.error('Quiz celebration failed:', error);
            }
        }

        // Track activity non-blocking with true measured elapsed time
        const thisInstance = quiz?.instanceId;
        const elapsedSecs = quizStartTimeRef.current 
            ? Math.max(10, Math.round((Date.now() - quizStartTimeRef.current) / 1000))
            : 60;
        
        apiRequest('/api/track-activity', {
            method: 'POST',
        auth: 'optional',
        responseType: 'none',
        json: { activity_type: 'quiz', duration_seconds: elapsedSecs }
        }).then(() => {
            if (quizInstanceRef.current === thisInstance) {
            setActivityLogged(true);
            }
        }).catch(() => {
            if (quizInstanceRef.current === thisInstance) {
                setActivityLogged(false);
            }
        });
    };

    const handleSaveQuiz = async () => {
        if (!quiz || !quiz.questions || quiz.questions.length === 0 || saving) return;
        const currentInstanceId = quiz.instanceId;
        setSaving(true);
        try {
            const score = calculateScore();
            await apiRequest('/api/library', {
                method: 'POST',
                auth: 'required',
                responseType: 'none',
                json: {
                    material_type: 'quiz',
                    title: `Quiz: ${topic || 'Practice Assessment'} (${score}/${quiz.questions.length})`,
                    topic: topic || 'Quiz',
                    content_json: JSON.stringify({
                        topic,
                        score,
                        total: quiz.questions.length,
                        questions: quiz.questions,
                        user_answers: answers
                    }),
                    tags: 'quiz,mcq,assessment'
                }
            });

            if (quiz?.instanceId === currentInstanceId) {
                setSavedSuccess(true);
                setTimeout(() => setSavedSuccess(false), 3000);
            }
        } catch (err) {
            alert(err.kind === 'http'
                ? 'Could not save quiz to personal library.'
                : 'Failed to save quiz: ' + err.message);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="py-12 min-h-screen">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header with Cloud Memory Indicator */}
                <PageHeader 
                    eyebrow="Adaptive Evaluation & Recall"
                    title="Dynamic MCQ Quiz Engine"
                    subtitle="Evaluate comprehension on any concept. Quiz questions and selected answers auto-persist in session memory."
                    syncStatus={artifactStatus}
                />

                {error && (
                    <div className="max-w-md mx-auto mb-6 p-4 rounded-xl bg-rose-950/50 border border-rose-800/60 text-rose-300 text-xs">
                        {error}
                    </div>
                )}

                {/* Generator Form with 3D Motion */}
                {!quiz && (
                    <div 
                        className="p-8 rounded-3xl max-w-lg mx-auto border shadow-2xl text-center card-motion-3d relative overflow-hidden backdrop-blur-xl"
                        style={{
                            backgroundColor: 'var(--sb-surface)',
                            borderColor: 'var(--sb-border-strong)',
                            boxShadow: 'var(--sb-shadow), var(--sb-highlight)',
                        }}
                    >
                        <div className="w-12 h-12 rounded-2xl mx-auto mb-4 flex items-center justify-center border float-slow"
                            style={{
                                backgroundColor: 'var(--sb-control)',
                                borderColor: 'var(--sb-border-strong)',
                                color: 'var(--sb-indigo)',
                            }}
                        >
                            <Zap className="w-6 h-6 text-indigo-500 animate-pulse" />
                        </div>
                        <label className="block text-xs font-mono uppercase tracking-wider mb-3 font-semibold" style={{ color: 'var(--sb-muted)' }}>
                            Enter Subject or Topic
                        </label>
                        <input
                            type="text"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && !loading && generateQuiz()}
                            disabled={loading}
                            placeholder="e.g. Operating Systems Concurrency, Docker, Calculus"
                            className="w-full px-4 py-3.5 rounded-xl glass-input text-sm font-mono placeholder:text-slate-500 mb-4 disabled:opacity-50"
                        />
                        <button
                            onClick={generateQuiz}
                            disabled={loading || !topic.trim()}
                            className="sb-cta-btn w-full py-3.5 px-4 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer disabled:opacity-40"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    Synthesizing Quiz Questions...
                                </span>
                            ) : (
                                <span className="flex items-center justify-center gap-2">
                                    <Zap className="w-4 h-4" /> Generate Quiz
                                </span>
                            )}
                        </button>
                    </div>
                )}

                {/* Active Quiz Card */}
                {quiz && quiz.questions && (
                    <div className="space-y-6">
                        {/* Animated Liquid Progress Bar & Stats */}
                        <div 
                            className="p-4 rounded-2xl flex flex-col gap-3 border backdrop-blur-xl transition-all"
                            style={{
                                backgroundColor: 'var(--sb-surface)',
                                borderColor: 'var(--sb-border)',
                            }}
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-mono font-bold uppercase" style={{ color: 'var(--sb-indigo)' }}>{topic}</span>
                                    <span className="text-xs" style={{ color: 'var(--sb-muted)' }}>•</span>
                                    <span className="text-xs font-mono" style={{ color: 'var(--sb-muted)' }}>{quiz.questions.length} Questions</span>
                                </div>
                                <button
                                    onClick={() => {
                                        setQuiz(null);
                                        setTopic('');
                                        setAnswers({});
                                        setSubmitted(false);
                                    }}
                                    className="text-xs font-mono flex items-center gap-1.5 transition-colors hover:opacity-80 cursor-pointer"
                                    style={{ color: 'var(--sb-muted)' }}
                                >
                                    <RotateCcw className="w-3.5 h-3.5" /> New Quiz
                                </button>
                            </div>

                            {/* Liquid Progress Bar */}
                            <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--sb-control)' }}>
                                <div 
                                    className="h-full rounded-full transition-all duration-500 ease-out"
                                    style={{
                                        width: `${(Object.keys(answers).length / quiz.questions.length) * 100}%`,
                                        background: 'linear-gradient(90deg, #6366f1 0%, #38bdf8 50%, #10b981 100%)',
                                    }}
                                />
                            </div>
                        </div>

                        {/* Questions List */}
                        <div className="space-y-6">
                            {quiz.questions.map((q, idx) => {
                                const correctAnswer = q.answer || q.correct_answer;
                                const selectedOption = answers[idx];
                                const norm = (val) => String(val || '').trim().toLowerCase();
                                return (
                                    <div 
                                        key={idx} 
                                        className="p-6 sm:p-7 rounded-3xl border space-y-4 card-motion-3d backdrop-blur-xl"
                                        style={{
                                            backgroundColor: 'var(--sb-surface)',
                                            borderColor: 'var(--sb-border)',
                                        }}
                                    >
                                        <div className="flex items-start gap-3">
                                            <span 
                                                className="w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border"
                                                style={{
                                                    backgroundColor: 'var(--sb-control)',
                                                    borderColor: 'var(--sb-border-strong)',
                                                    color: 'var(--sb-indigo)',
                                                }}
                                            >
                                                {idx + 1}
                                            </span>
                                            <h3 className="text-base font-bold leading-relaxed" style={{ color: 'var(--sb-text)' }}>
                                                {q.question}
                                            </h3>
                                        </div>

                                        <div className="grid grid-cols-1 gap-2.5 pt-2">
                                            {q.options && q.options.map((option, optIdx) => {
                                                const isSelected = selectedOption === option;
                                                const isThisCorrect = submitted && norm(option) === norm(correctAnswer);
                                                const isThisWrong = submitted && isSelected && norm(option) !== norm(correctAnswer);

                                                let btnStyle = "border-[var(--sb-border)] hover:border-[var(--sb-border-strong)] hover:translate-x-1.5";
                                                if (isSelected && !submitted) {
                                                    btnStyle = "border-indigo-500 bg-indigo-500/15 text-indigo-400 font-semibold shadow-[0_0_15px_rgba(99,102,241,0.25)] translate-x-1";
                                                }
                                                if (isThisCorrect) {
                                                    btnStyle = "border-emerald-500 bg-emerald-500/20 text-emerald-400 font-semibold shadow-[0_0_15px_rgba(16,185,129,0.3)]";
                                                } else if (isThisWrong) {
                                                    btnStyle = "border-rose-500 bg-rose-500/20 text-rose-400 font-semibold";
                                                }

                                                return (
                                                    <button
                                                        key={optIdx}
                                                        onClick={() => handleSelect(idx, option)}
                                                        disabled={submitted}
                                                        className={`p-4 rounded-xl text-left text-sm font-mono transition-all duration-200 flex items-center justify-between border cursor-pointer ${btnStyle}`}
                                                        style={{
                                                            backgroundColor: isSelected || isThisCorrect || isThisWrong ? undefined : 'var(--sb-surface-solid)',
                                                            color: isSelected || isThisCorrect || isThisWrong ? undefined : 'var(--sb-text)',
                                                        }}
                                                    >
                                                        <span>{option}</span>
                                                        {isThisCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                                                        {isThisWrong && <XCircle className="w-4 h-4 text-rose-500 shrink-0" />}
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        {submitted && q.explanation && (
                                            <div 
                                                className="p-4 rounded-xl border text-xs font-sans leading-relaxed"
                                                style={{
                                                    backgroundColor: 'var(--sb-control)',
                                                    borderColor: 'var(--sb-border)',
                                                    color: 'var(--sb-text-secondary)',
                                                }}
                                            >
                                                <span className="font-bold block mb-1 text-emerald-500">Explanation: </span>
                                                <MarkdownRenderer content={q.explanation} />
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        {/* Submission Bar / Results */}
                        <div 
                            className="sticky bottom-6 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 border shadow-2xl backdrop-blur-2xl"
                            style={{
                                backgroundColor: 'var(--sb-surface-elevated)',
                                borderColor: 'var(--sb-border-strong)',
                                boxShadow: 'var(--sb-shadow), var(--sb-highlight)',
                            }}
                        >
                            {!submitted ? (
                                <>
                                    <div className="text-xs font-mono" style={{ color: 'var(--sb-muted)' }}>
                                        Answered: <span className="font-bold" style={{ color: 'var(--sb-indigo)' }}>{Object.keys(answers).length}</span> of {quiz.questions.length}
                                    </div>
                                    <button
                                        onClick={handleSubmitQuiz}
                                        disabled={Object.keys(answers).length === 0}
                                        className="sb-cta-btn w-full sm:w-auto px-8 py-3 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer disabled:opacity-40"
                                    >
                                        Submit & Calculate Score
                                    </button>
                                </>
                            ) : (
                                <>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl flex items-center justify-center border" style={{ backgroundColor: 'var(--sb-control)', borderColor: 'var(--sb-border-strong)' }}>
                                            <Award className="w-5 h-5 text-amber-500 animate-bounce" />
                                        </div>
                                        <div>
                                            <div className="text-base font-display font-extrabold" style={{ color: 'var(--sb-text)' }}>
                                                Final Score: {calculateScore()} / {quiz.questions.length} ({quiz.questions.length > 0 ? Math.round((calculateScore() / quiz.questions.length) * 100) : 0}%)
                                            </div>
                                            <div className="text-xs font-mono" style={{ color: 'var(--sb-muted)' }}>
                                                {activityLogged === true ? 'Activity logged to your study dashboard.' : activityLogged === false ? 'Assessment complete (activity sync unavailable).' : 'Assessment complete.'}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 w-full sm:w-auto">
                                        <button
                                            onClick={handleSaveQuiz}
                                            disabled={saving}
                                            className="px-5 py-2.5 rounded-xl font-mono text-xs border font-semibold flex items-center justify-center gap-1.5 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer disabled:opacity-50"
                                            style={{
                                                backgroundColor: 'var(--sb-surface)',
                                                borderColor: 'var(--sb-border)',
                                                color: 'var(--sb-text)',
                                            }}
                                            title="Save Quiz & answers to Library"
                                        >
                                            {savedSuccess ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Save className="w-3.5 h-3.5" />}
                                            <span>{savedSuccess ? 'Saved' : saving ? 'Saving...' : 'Save Quiz'}</span>
                                        </button>
                                        <button
                                            onClick={() => {
                                                submitGuardRef.current = false;
                                                quizInstanceRef.current = null;
                                                setQuiz(null);
                                                setAnswers({});
                                                setSubmitted(false);
                                                setActivityLogged(false);
                                            }}
                                            disabled={saving}
                                            className="sb-cta-btn flex-1 sm:flex-initial px-6 py-2.5 rounded-xl font-mono text-xs font-bold text-center cursor-pointer disabled:opacity-50"
                                        >
                                            Practice Another Topic
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Quiz;
