import os
import json
import logging
from typing import Any, Optional
import requests

logger = logging.getLogger(__name__)


class UpstashRedisClient:
    """
    Lightweight, fail-safe Upstash Redis REST client.
    Uses HTTPS REST API so no extra TCP connection pools or packages are required.
    Falls back gracefully (returns None / False) if unconfigured or unreachable.
    """

    def __init__(self):
        self.url = (os.getenv("UPSTASH_REDIS_REST_URL") or "").strip().rstrip("/")
        self.token = (os.getenv("UPSTASH_REDIS_REST_TOKEN") or "").strip()
        self.timeout = 1.5  # seconds

    @property
    def enabled(self) -> bool:
        return bool(self.url and self.token)

    def _headers(self) -> dict:
        return {
            "Authorization": f"Bearer {self.token}",
            "Content-Type": "application/json",
        }

    def _cmd(self, *args) -> Any:
        if not self.enabled:
            return None
        try:
            resp = requests.post(
                self.url,
                headers=self._headers(),
                json=list(args),
                timeout=self.timeout,
            )
            if resp.status_code == 200:
                return resp.json().get("result")
        except Exception as e:
            logger.debug(f"Upstash Redis command {args[0] if args else ''} failed: {e}")
        return None

    def get_json(self, key: str) -> Optional[Any]:
        raw = self._cmd("GET", key)
        if raw is None:
            return None
        try:
            return json.loads(raw)
        except Exception:
            return None

    def set_json(self, key: str, value: Any, ttl_seconds: int = 3600) -> bool:
        try:
            serialized = json.dumps(value)
        except Exception:
            return False
        res = self._cmd("SET", key, serialized, "EX", int(ttl_seconds))
        return res == "OK"

    def incr_with_ttl(self, key: str, ttl_seconds: int) -> Optional[int]:
        """Atomically increments a counter and sets TTL on first hit."""
        count = self._cmd("INCR", key)
        if count is None:
            return None
        try:
            count_int = int(count)
            if count_int == 1:
                self._cmd("EXPIRE", key, int(ttl_seconds))
            return count_int
        except Exception:
            return None


redis_client = UpstashRedisClient()
