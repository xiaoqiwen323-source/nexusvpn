"""
连接活动与概览统计业务逻辑
"""
import logging
from datetime import datetime, timezone

from database import supabase
from services.device_service import PLAN_DEVICE_LIMITS

logger = logging.getLogger(__name__)


def get_connection_logs(user_id: str, limit: int = 10) -> list[dict]:
    """
    获取用户最近的连接活动日志
    通过关联查询获取服务器和设备名称信息
    """
    result = (
        supabase.table("connection_logs")
        .select("*, servers(country, city, flag), devices(name, ip)")
        .eq("user_id", user_id)
        .order("connected_at", desc=True)
        .limit(limit)
        .execute()
    )

    logs = []
    for row in result.data:
        server = row.get("servers") or {}
        device = row.get("devices") or {}
        logs.append({
            "id": row["id"],
            "server_country": server.get("country"),
            "server_city": server.get("city"),
            "server_flag": server.get("flag"),
            "server_ip": device.get("ip"),
            "device_name": device.get("name"),
            "status": row["status"],
            "data_used_mb": row["data_used_mb"],
            "duration_seconds": row["duration_seconds"],
            "connected_at": row["connected_at"],
        })

    return logs


def get_overview_data(user: dict) -> dict:
    """
    汇总 Dashboard 概览页所需的各项统计数据
    """
    user_id = user["id"]

    # 计算会员剩余天数
    remaining_days = 0
    if user.get("plan_expires_at"):
        try:
            expires = datetime.fromisoformat(
                user["plan_expires_at"].replace("Z", "+00:00")
            )
            delta = expires - datetime.now(timezone.utc)
            remaining_days = max(0, delta.days)
        except (ValueError, TypeError):
            remaining_days = 0

    # 统计本月流量使用量 (MB → GB)
    now = datetime.now(timezone.utc)
    month_start = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
    logs = (
        supabase.table("connection_logs")
        .select("data_used_mb")
        .eq("user_id", user_id)
        .gte("connected_at", month_start.isoformat())
        .execute()
    )
    total_mb = sum(row["data_used_mb"] for row in logs.data)
    data_used_gb = round(total_mb / 1024, 1)

    # 统计活跃设备数
    active_devices = (
        supabase.table("devices")
        .select("id")
        .eq("user_id", user_id)
        .eq("status", "active")
        .execute()
    )

    plan_type = user.get("plan_type", "free")
    max_devices = PLAN_DEVICE_LIMITS.get(plan_type, 1)

    # 数据限制描述
    data_limit = "无限制" if plan_type in ("bronze", "platinum") else "2小时/天"

    return {
        "username": user.get("username", "用户"),
        "plan_type": plan_type,
        "remaining_days": remaining_days,
        "data_used_gb": data_used_gb,
        "data_limit": data_limit,
        "active_devices": len(active_devices.data),
        "max_devices": max_devices,
        "subscription_link": f"https://api.nexusvpn.io/v1/sub/{user_id[:8]}",
    }
