"""
用户 API 路由
资料更新、设置更新
"""
from fastapi import APIRouter, HTTPException, Depends

from schemas.user import ProfileUpdateRequest, SettingsUpdateRequest
from services.user_service import update_profile, update_settings
from deps import get_current_user

router = APIRouter(prefix="/api/users", tags=["用户"])


@router.put("/profile")
async def update_user_profile(
    req: ProfileUpdateRequest,
    user: dict = Depends(get_current_user),
):
    """更新当前用户的资料（用户名/邮箱）"""
    try:
        updated = update_profile(user["id"], req.username, req.email)
        return {"message": "资料已更新", "data": updated}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.put("/settings")
async def update_user_settings(
    req: SettingsUpdateRequest,
    user: dict = Depends(get_current_user),
):
    """更新 VPN 偏好设置"""
    try:
        updated = update_settings(
            user["id"], req.kill_switch, req.auto_start, req.two_fa_enabled
        )
        return {"message": "设置已更新", "data": updated}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
