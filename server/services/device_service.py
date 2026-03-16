"""
设备管理业务逻辑
"""
import logging

from database import supabase

logger = logging.getLogger(__name__)

# NOTE: 各会员级别的最大允许设备数
PLAN_DEVICE_LIMITS: dict[str, int] = {
    "free": 1,
    "bronze": 3,
    "platinum": 5,
}


def get_user_devices(user_id: str) -> list[dict]:
    """获取用户所有设备列表"""
    result = (
        supabase.table("devices")
        .select("*")
        .eq("user_id", user_id)
        .order("last_active_at", desc=True)
        .execute()
    )
    return result.data


def add_device(user_id: str, name: str, device_type: str, ip: str | None, plan_type: str) -> dict:
    """
    为用户添加新设备
    需检查是否超过当前套餐的设备上限
    """
    max_devices = PLAN_DEVICE_LIMITS.get(plan_type, 1)
    current = supabase.table("devices").select("id").eq("user_id", user_id).execute()
    if len(current.data) >= max_devices:
        raise ValueError(f"已达到设备上限 ({max_devices} 台)")

    result = supabase.table("devices").insert({
        "user_id": user_id,
        "name": name,
        "type": device_type,
        "ip": ip or "",
        "status": "offline",
    }).execute()

    logger.info("新设备已添加: %s, 用户: %s", name, user_id)
    return result.data[0]


def remove_device(user_id: str, device_id: str) -> None:
    """
    移除指定设备
    确保设备属于当前用户以防越权操作
    """
    result = (
        supabase.table("devices")
        .delete()
        .eq("id", device_id)
        .eq("user_id", user_id)
        .execute()
    )
    if not result.data:
        raise ValueError("设备不存在或无权操作")
    logger.info("设备已移除: %s", device_id)
