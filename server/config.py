"""
应用配置模块
从环境变量中读取 Supabase 和 JWT 相关配置
"""
import os
from dotenv import load_dotenv

load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), "..", ".env.local"))

SUPABASE_URL: str = os.getenv("SUPABASE_URL", "")
SUPABASE_SERVICE_ROLE_KEY: str = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "")
JWT_SECRET: str = os.getenv("JWT_SECRET", "nexusvpn-dev-secret-change-in-production")
JWT_ALGORITHM: str = "HS256"
# NOTE: Token 过期时间设为 7 天，生产环境建议缩短并配合 refresh token
JWT_EXPIRE_HOURS: int = 168
