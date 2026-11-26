"""add composite indexes for chat_history and study_sessions

Revision ID: 7b4e91c2d3f0
Revises: 3a9c71b4e892
Create Date: 2026-11-26 21:15:00.000000

"""
from typing import Sequence, Union

from alembic import op


# revision identifiers, used by Alembic.
revision: str = "7b4e91c2d3f0"
down_revision: Union[str, Sequence[str], None] = "3a9c71b4e892"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_index(
        "ix_chat_history_conv_id",
        "chat_history",
        ["conversation_id", "id"],
        unique=False,
        if_not_exists=True,
    )
    op.create_index(
        "ix_study_sessions_user_created",
        "study_sessions",
        ["user_id", "created_at"],
        unique=False,
        if_not_exists=True,
    )


def downgrade() -> None:
    op.drop_index("ix_study_sessions_user_created", table_name="study_sessions", if_exists=True)
    op.drop_index("ix_chat_history_conv_id", table_name="chat_history", if_exists=True)
