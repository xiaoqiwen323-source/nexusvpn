"""
Supabase 数据库客户端初始化
使用 service_role key 以获得完整的数据库操作权限
"""
from supabase import create_client, Client
from config import SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY

supabase: Client = create_client(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)
