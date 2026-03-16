-- ========================================
-- NexusVPN 数据库初始化脚本
-- 在 Supabase SQL Editor 中执行此脚本
-- ========================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ---- 1. 用户表 ----
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    plan_type VARCHAR(20) NOT NULL DEFAULT 'free',
    plan_expires_at TIMESTAMPTZ,
    kill_switch BOOLEAN NOT NULL DEFAULT true,
    auto_start BOOLEAN NOT NULL DEFAULT false,
    two_fa_enabled BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ---- 2. 设备表 ----
CREATE TABLE IF NOT EXISTS devices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(20) NOT NULL CHECK (type IN ('mobile', 'laptop', 'desktop')),
    ip VARCHAR(45),
    status VARCHAR(20) NOT NULL DEFAULT 'offline' CHECK (status IN ('active', 'offline')),
    last_active_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_devices_user_id ON devices(user_id);

-- ---- 3. 服务器节点表 ----
CREATE TABLE IF NOT EXISTS servers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    country VARCHAR(50) NOT NULL,
    city VARCHAR(50) NOT NULL,
    flag VARCHAR(10) NOT NULL,
    ping INT NOT NULL DEFAULT 0,
    load_percent INT NOT NULL DEFAULT 0
);

-- ---- 4. 用户收藏服务器关联表 ----
CREATE TABLE IF NOT EXISTS user_favorite_servers (
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    server_id UUID NOT NULL REFERENCES servers(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, server_id)
);

-- ---- 5. 连接活动日志表 ----
CREATE TABLE IF NOT EXISTS connection_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    server_id UUID REFERENCES servers(id) ON DELETE SET NULL,
    device_id UUID REFERENCES devices(id) ON DELETE SET NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'connected' CHECK (status IN ('connected', 'disconnected', 'active')),
    data_used_mb FLOAT NOT NULL DEFAULT 0,
    duration_seconds INT NOT NULL DEFAULT 0,
    connected_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_connection_logs_user_id ON connection_logs(user_id);

-- ---- 6. 账单记录表 ----
CREATE TABLE IF NOT EXISTS billing_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    amount FLOAT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'paid' CHECK (status IN ('paid', 'pending', 'failed')),
    paid_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_billing_records_user_id ON billing_records(user_id);


-- ========================================
-- 种子数据 (Seed Data)
-- ========================================

-- 插入服务器节点
INSERT INTO servers (country, city, flag, ping, load_percent) VALUES
    ('美国', '洛杉矶', '🇺🇸', 45, 32),
    ('日本', '东京', '🇯🇵', 68, 85),
    ('新加坡', '新加坡', '🇸🇬', 52, 45),
    ('德国', '法兰克福', '🇩🇪', 145, 20),
    ('英国', '伦敦', '🇬🇧', 130, 60),
    ('韩国', '首尔', '🇰🇷', 75, 90),
    ('澳大利亚', '悉尼', '🇦🇺', 110, 35),
    ('加拿大', '多伦多', '🇨🇦', 95, 50),
    ('法国', '巴黎', '🇫🇷', 140, 28),
    ('中国香港', '香港', '🇭🇰', 30, 70);

-- NOTE: 测试用户密码为 "password123"，使用 bcrypt 加密
INSERT INTO users (id, username, email, password_hash, plan_type, plan_expires_at, kill_switch, auto_start, two_fa_enabled)
VALUES (
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    'John Doe',
    'john.doe@example.com',
    '$2b$12$LJ3m4ys3Lk0TSwHjRB0enuSzlGKmZql.FpAhCgW3N1hM5RtBuPO.e',
    'platinum',
    NOW() + INTERVAL '245 days',
    true,
    false,
    true
);

-- 为测试用户插入设备
INSERT INTO devices (user_id, name, type, ip, status, last_active_at) VALUES
    ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'iPhone 15 Pro', 'mobile', '104.28.23.12', 'active', NOW()),
    ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'MacBook Air M2', 'laptop', '103.11.201.5', 'offline', NOW() - INTERVAL '2 hours'),
    ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'Windows 游戏主机', 'desktop', '143.19.0.2', 'offline', NOW() - INTERVAL '1 day');

-- 为测试用户插入收藏服务器（美国和日本）
INSERT INTO user_favorite_servers (user_id, server_id)
SELECT 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', id FROM servers WHERE country IN ('美国', '日本');

-- 为测试用户插入连接日志
INSERT INTO connection_logs (user_id, server_id, device_id, status, data_used_mb, duration_seconds, connected_at)
SELECT
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    s.id,
    d.id,
    'connected',
    1228.8,
    15780,
    NOW() - INTERVAL '4 hours'
FROM servers s, devices d
WHERE s.country = '美国' AND d.name = 'iPhone 15 Pro'
LIMIT 1;

INSERT INTO connection_logs (user_id, server_id, device_id, status, data_used_mb, duration_seconds, connected_at)
SELECT
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    s.id,
    d.id,
    'disconnected',
    8601.6,
    43500,
    NOW() - INTERVAL '1 day'
FROM servers s, devices d
WHERE s.country = '日本' AND d.name = 'Windows 游戏主机'
LIMIT 1;

INSERT INTO connection_logs (user_id, server_id, device_id, status, data_used_mb, duration_seconds, connected_at)
SELECT
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    s.id,
    d.id,
    'disconnected',
    460.8,
    4320,
    NOW() - INTERVAL '2 days'
FROM servers s, devices d
WHERE s.country = '德国' AND d.name = 'iPhone 15 Pro'
LIMIT 1;

INSERT INTO connection_logs (user_id, server_id, device_id, status, data_used_mb, duration_seconds, connected_at)
SELECT
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    s.id,
    d.id,
    'active',
    12.3,
    120,
    NOW()
FROM servers s, devices d
WHERE s.country = '新加坡' AND d.name = 'MacBook Air M2'
LIMIT 1;

-- 为测试用户插入账单记录
INSERT INTO billing_records (user_id, amount, status, paid_at) VALUES
    ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 103.00, 'paid', '2025-11-15T00:00:00Z'),
    ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 103.00, 'paid', '2024-11-15T00:00:00Z');
