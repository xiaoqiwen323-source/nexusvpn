"""
设备管理 API 路由
查看、添加、删除设备
"""
from fastapi import APIRouter, HTTPException, Depends

from schemas.device import DeviceCreateRequest, DeviceResponse
from services.device_service import get_user_devices, add_device, remove_device
from deps import get_current_user

router = APIRouter(prefix="/api/devices", tags=["设备"])


@router.get("", response_model=list[DeviceResponse])
async def list_devices(user: dict = Depends(get_current_user)):
    """获取当前用户的所有设备"""
    devices = get_user_devices(user["id"])
    return devices


@router.post("", response_model=DeviceResponse, status_code=201)
async def create_device(
    req: DeviceCreateRequest,
    user: dict = Depends(get_current_user),
):
    """添加新设备到当前用户账号"""
    try:
        device = add_device(user["id"], req.name, req.type, req.ip, user["plan_type"])
        return device
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.delete("/{device_id}")
async def delete_device(
    device_id: str,
    user: dict = Depends(get_current_user),
):
    """移除指定设备"""
    try:
        remove_device(user["id"], device_id)
        return {"message": "设备已移除"}
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
