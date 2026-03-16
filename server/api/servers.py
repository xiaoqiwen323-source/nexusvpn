"""
服务器节点 API 路由
查看节点列表、收藏/取消收藏
"""
from fastapi import APIRouter, HTTPException, Depends

from schemas.server import ServerResponse, FavoriteRequest
from services.server_service import get_all_servers, add_favorite, remove_favorite
from deps import get_current_user

router = APIRouter(prefix="/api/servers", tags=["服务器节点"])


@router.get("", response_model=list[ServerResponse])
async def list_servers(user: dict = Depends(get_current_user)):
    """获取全部服务器节点（含用户收藏状态）"""
    return get_all_servers(user["id"])


@router.post("/favorites", status_code=201)
async def add_server_favorite(
    req: FavoriteRequest,
    user: dict = Depends(get_current_user),
):
    """收藏一个服务器节点"""
    try:
        add_favorite(user["id"], req.server_id)
        return {"message": "已收藏"}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.delete("/favorites/{server_id}")
async def remove_server_favorite(
    server_id: str,
    user: dict = Depends(get_current_user),
):
    """取消收藏一个服务器节点"""
    remove_favorite(user["id"], server_id)
    return {"message": "已取消收藏"}
