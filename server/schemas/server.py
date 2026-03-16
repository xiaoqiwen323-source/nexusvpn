"""
服务器节点相关的请求/响应模型
"""
from pydantic import BaseModel


class ServerResponse(BaseModel):
    """服务器节点响应体"""
    id: str
    country: str
    city: str
    flag: str
    ping: int
    load_percent: int
    is_favorite: bool = False


class FavoriteRequest(BaseModel):
    """收藏/取消收藏请求体"""
    server_id: str
