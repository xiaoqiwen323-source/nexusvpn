"""
认证业务逻辑
密码加密、JWT 生成、用户注册/登录验证
"""
import logging
from datetime import datetime, timedelta, timezone

from jose import jwt
from passlib.context import CryptContext

from config import JWT_SECRET, JWT_ALGORITHM, JWT_EXPIRE_HOURS
from database import supabase

logger = logging.getLogger(__name__)
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def hash_password(password: str) -> str:
    """对明文密码进行 bcrypt 哈希"""
    return pwd_context.hash(password)


def verify_password(plain: str, hashed: str) -> bool:
    """验证明文密码与哈希是否匹配"""
    return pwd_context.verify(plain, hashed)


def create_access_token(user_id: str) -> str:
    """
    生成 JWT access token
    payload 中仅包含用户 ID 和过期时间，避免泄露敏感信息
    """
    expire = datetime.now(timezone.utc) + timedelta(hours=JWT_EXPIRE_HOURS)
    payload = {"sub": user_id, "exp": expire}
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def register_user(username: str, email: str, password: str) -> dict:
    """
    注册新用户
    检查邮箱唯一性，创建用户记录，返回用户数据
    """
    existing = supabase.table("users").select("id").eq("email", email).execute()
    if existing.data:
        raise ValueError("该邮箱已被注册")

    password_hash = hash_password(password)
    result = supabase.table("users").insert({
        "username": username,
        "email": email,
        "password_hash": password_hash,
        "plan_type": "free",
    }).execute()

    if not result.data:
        raise RuntimeError("用户创建失败")

    logger.info("新用户注册成功: %s", email)
    return result.data[0]


def login_user(email: str, password: str) -> dict:
    """
    用户登录
    验证邮箱和密码，返回用户数据
    """
    result = supabase.table("users").select("*").eq("email", email).execute()
    if not result.data:
        raise ValueError("邮箱或密码错误")

    user = result.data[0]
    if not verify_password(password, user["password_hash"]):
        raise ValueError("邮箱或密码错误")

    logger.info("用户登录成功: %s", email)
    return user
