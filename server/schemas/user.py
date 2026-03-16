"""
用户相关的请求/响应模型
"""
from pydantic import BaseModel, EmailStr


class ProfileUpdateRequest(BaseModel):
    """用户资料更新请求体"""
    username: str | None = None
    email: EmailStr | None = None


class SettingsUpdateRequest(BaseModel):
    """VPN 偏好设置更新请求体"""
    kill_switch: bool | None = None
    auto_start: bool | None = None
    two_fa_enabled: bool | None = None
