"""
订阅与账单 API 路由
"""
from fastapi import APIRouter, Depends

from schemas.subscription import SubscriptionResponse, BillingRecordResponse
from services.subscription_service import get_subscription_info, get_billing_records
from deps import get_current_user

router = APIRouter(prefix="/api", tags=["订阅"])


@router.get("/subscription", response_model=SubscriptionResponse)
async def get_subscription(user: dict = Depends(get_current_user)):
    """获取当前用户的订阅信息"""
    return get_subscription_info(user)


@router.get("/billing", response_model=list[BillingRecordResponse])
async def get_billing(user: dict = Depends(get_current_user)):
    """获取当前用户的账单历史"""
    return get_billing_records(user["id"])
