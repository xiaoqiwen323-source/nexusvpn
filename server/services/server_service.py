"""
服务器节点业务逻辑
"""
import logging

from database import supabase

logger = logging.getLogger(__name__)


def get_all_servers(user_id: str) -> list[dict]:
    """
    获取所有服务器节点列表
    并标注当前用户是否已收藏
    """
    servers_result = supabase.table("servers").select("*").execute()
    favorites_result = (
        supabase.table("user_favorite_servers")
        .select("server_id")
        .eq("user_id", user_id)
        .execute()
    )
    favorite_ids = {f["server_id"] for f in favorites_result.data}

    servers = []
    for s in servers_result.data:
        s["is_favorite"] = s["id"] in favorite_ids
        servers.append(s)

    return servers


def add_favorite(user_id: str, server_id: str) -> None:
    """添加服务器到用户收藏"""
    server = supabase.table("servers").select("id").eq("id", server_id).execute()
    if not server.data:
        raise ValueError("服务器不存在")

    supabase.table("user_favorite_servers").upsert({
        "user_id": user_id,
        "server_id": server_id,
    }).execute()
    logger.info("服务器已收藏: %s, 用户: %s", server_id, user_id)


def remove_favorite(user_id: str, server_id: str) -> None:
    """从用户收藏中移除服务器"""
    supabase.table("user_favorite_servers").delete().eq(
        "user_id", user_id
    ).eq("server_id", server_id).execute()
    logger.info("服务器已取消收藏: %s, 用户: %s", server_id, user_id)
