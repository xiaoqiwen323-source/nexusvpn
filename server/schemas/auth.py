"""
认证相关的请求/响应模型
"""
from pydantic import BaseModel, EmailStr


class RegisterRequest(BaseModel):
    """用户注册请求体"""
    username: str
    email: EmailStr
    password: str


class LoginRequest(BaseModel):
    """用户登录请求体"""
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    """JWT token 响应体"""
    access_token: str
    token_type: str = "bearer"


class UserResponse(BaseModel):
    """用户信息响应体（脱敏，不包含密码哈希）"""
    id: str
    username: str
    email: str
    plan_type: str
    plan_expires_at: str | None = None
    kill_switch: bool
    auto_start: bool
    two_fa_enabled: bool
