"""
认证 API 路由
注册、登录、获取当前用户信息
"""
from fastapi import APIRouter, HTTPException, Depends, status

from schemas.auth import RegisterRequest, LoginRequest, TokenResponse, UserResponse
from services.auth_service import register_user, login_user, create_access_token
from deps import get_current_user

router = APIRouter(prefix="/api/auth", tags=["认证"])


@router.post("/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
async def register(req: RegisterRequest):
    """注册新用户并返回 JWT token"""
    try:
        user = register_user(req.username, req.email, req.password)
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=str(e))

    token = create_access_token(user["id"])
    return TokenResponse(access_token=token)


@router.post("/login", response_model=TokenResponse)
async def login(req: LoginRequest):
    """用户登录并返回 JWT token"""
    try:
        user = login_user(req.email, req.password)
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail=str(e))

    token = create_access_token(user["id"])
    return TokenResponse(access_token=token)


@router.get("/me", response_model=UserResponse)
async def get_me(user: dict = Depends(get_current_user)):
    """获取当前登录用户的信息（脱敏）"""
    return UserResponse(
        id=user["id"],
        username=user["username"],
        email=user["email"],
        plan_type=user["plan_type"],
        plan_expires_at=user.get("plan_expires_at"),
        kill_switch=user["kill_switch"],
        auto_start=user["auto_start"],
        two_fa_enabled=user["two_fa_enabled"],
    )
