"""
订阅与账单业务逻辑
"""
import logging
from datetime import datetime, timezone

from database import supabase

logger = logging.getLogger(__name__)


def get_subscription_info(user: dict) -> dict:
    """
    根据用户数据计算订阅信息
    主要计算会员剩余天数
    """
    remaining_days = 0
    if user.get("plan_expires_at"):
        try:
            expires = datetime.fromisoformat(user["plan_expires_at"].replace("Z", "+00:00"))
            delta = expires - datetime.now(timezone.utc)
            remaining_days = max(0, delta.days)
        except (ValueError, TypeError):
            remaining_days = 0

    return {
        "plan_type": user.get("plan_type", "free"),
        "plan_expires_at": user.get("plan_expires_at"),
        "remaining_days": remaining_days,
    }


def get_billing_records(user_id: str) -> list[dict]:
    """获取用户的全部账单记录，按时间倒序"""
    result = (
        supabase.table("billing_records")
        .select("*")
        .eq("user_id", user_id)
        .order("paid_at", desc=True)
        .execute()
    )
    return result.data
