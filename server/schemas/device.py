"""
设备相关的请求/响应模型
"""
from pydantic import BaseModel


class DeviceCreateRequest(BaseModel):
    """添加新设备请求体"""
    name: str
    type: str
    ip: str | None = None


class DeviceResponse(BaseModel):
    """设备信息响应体"""
    id: str
    name: str
    type: str
    ip: str | None = None
    status: str
    last_active_at: str | None = None
