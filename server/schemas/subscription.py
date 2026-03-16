"""
订阅与账单相关的响应模型
"""
from pydantic import BaseModel


class SubscriptionResponse(BaseModel):
    """用户订阅信息响应体"""
    plan_type: str
    plan_expires_at: str | None = None
    remaining_days: int = 0


class BillingRecordResponse(BaseModel):
    """账单记录响应体"""
    id: str
    amount: float
    status: str
    paid_at: str
