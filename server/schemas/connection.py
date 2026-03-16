"""
连接活动和概览相关的响应模型
"""
from pydantic import BaseModel


class ConnectionLogResponse(BaseModel):
    """连接活动日志响应体"""
    id: str
    server_country: str | None = None
    server_city: str | None = None
    server_flag: str | None = None
    server_ip: str | None = None
    device_name: str | None = None
    status: str
    data_used_mb: float
    duration_seconds: int
    connected_at: str


class OverviewResponse(BaseModel):
    """仪表盘概览数据响应体"""
    username: str
    plan_type: str
    remaining_days: int
    data_used_gb: float
    data_limit: str
    active_devices: int
    max_devices: int
    subscription_link: str
