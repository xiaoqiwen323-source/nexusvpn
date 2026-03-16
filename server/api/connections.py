"""
连接活动与概览 API 路由
"""
from fastapi import APIRouter, Depends

from schemas.connection import ConnectionLogResponse, OverviewResponse
from services.connection_service import get_connection_logs, get_overview_data
from deps import get_current_user

router = APIRouter(prefix="/api", tags=["连接与概览"])


@router.get("/connections", response_model=list[ConnectionLogResponse])
async def list_connections(user: dict = Depends(get_current_user)):
    """获取用户最近的连接活动日志"""
    return get_connection_logs(user["id"])


@router.get("/overview", response_model=OverviewResponse)
async def get_overview(user: dict = Depends(get_current_user)):
    """获取 Dashboard 概览统计数据"""
    return get_overview_data(user)
