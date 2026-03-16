"""
用户业务逻辑
资料更新、设置更新
"""
import logging

from database import supabase

logger = logging.getLogger(__name__)


def update_profile(user_id: str, username: str | None, email: str | None) -> dict:
    """
    更新用户资料（用户名和/或邮箱）
    仅更新非空字段
    """
    update_data: dict = {}
    if username is not None:
        update_data["username"] = username
    if email is not None:
        # 检查邮箱是否已被其他用户占用
        existing = (
            supabase.table("users")
            .select("id")
            .eq("email", email)
            .neq("id", user_id)
            .execute()
        )
        if existing.data:
            raise ValueError("该邮箱已被其他用户使用")
        update_data["email"] = email

    if not update_data:
        raise ValueError("未提供任何需要更新的字段")

    result = (
        supabase.table("users")
        .update(update_data)
        .eq("id", user_id)
        .execute()
    )
    logger.info("用户资料已更新: %s", user_id)
    return result.data[0]


def update_settings(
    user_id: str,
    kill_switch: bool | None,
    auto_start: bool | None,
    two_fa_enabled: bool | None,
) -> dict:
    """
    更新 VPN 偏好设置
    仅更新非空字段
    """
    update_data: dict = {}
    if kill_switch is not None:
        update_data["kill_switch"] = kill_switch
    if auto_start is not None:
        update_data["auto_start"] = auto_start
    if two_fa_enabled is not None:
        update_data["two_fa_enabled"] = two_fa_enabled

    if not update_data:
        raise ValueError("未提供任何需要更新的字段")

    result = (
        supabase.table("users")
        .update(update_data)
        .eq("id", user_id)
        .execute()
    )
    logger.info("用户设置已更新: %s", user_id)
    return result.data[0]
