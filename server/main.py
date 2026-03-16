"""
NexusVPN 后端入口
FastAPI 应用初始化、CORS 配置、路由注册
"""
import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from api.auth import router as auth_router
from api.users import router as users_router
from api.devices import router as devices_router
from api.servers import router as servers_router
from api.subscriptions import router as subscriptions_router
from api.connections import router as connections_router

# 配置日志
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)

app = FastAPI(
    title="NexusVPN API",
    description="NexusVPN 后端服务接口",
    version="1.0.0",
)

# CORS 配置：允许前端开发服务器跨域请求
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 注册 API 路由
app.include_router(auth_router)
app.include_router(users_router)
app.include_router(devices_router)
app.include_router(servers_router)
app.include_router(subscriptions_router)
app.include_router(connections_router)


@app.get("/api/health")
async def health_check():
    """健康检查端点"""
    return {"status": "ok", "service": "NexusVPN API"}
