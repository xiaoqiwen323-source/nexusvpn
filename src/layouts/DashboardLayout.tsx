/**
 * Dashboard 布局组件
 * 侧边栏导航 + 主内容区域
 * 从认证上下文读取用户真实信息
 */
import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Shield, Home, CreditCard, Monitor, Server, Settings, Menu, X, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function DashboardLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  const navItems = [
    { path: '/dashboard', icon: Home, label: '控制台' },
    { path: '/dashboard/subscription', icon: CreditCard, label: '会员订阅' },
    { path: '/dashboard/devices', icon: Monitor, label: '设备管理' },
    { path: '/dashboard/servers', icon: Server, label: '节点列表' },
    { path: '/dashboard/settings', icon: Settings, label: '设置' },
  ];

  /** 会员等级显示名称映射 */
  const planLabels: Record<string, string> = {
    free: '免费用户',
    bronze: '尊享青铜会员',
    platinum: '尊享白金会员',
  };

  /** 用户名首字母缩写（用于头像） */
  const initials = user?.username
    ? user.username.slice(0, 2).toUpperCase()
    : 'U';

  return (
    <div className="min-h-screen flex bg-slate-950">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 border-r border-slate-800 bg-slate-950 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 flex flex-col ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 text-blue-500 font-bold text-2xl">
            <Shield className="w-8 h-8" />
            <span>NexusVPN</span>
          </Link>
          <button className="md:hidden text-slate-400" onClick={() => setIsMobileMenuOpen(false)}>
            <X className="w-6 h-6" />
          </button>
        </div>
        <nav className="flex-1 px-4 py-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                  isActive ? 'bg-blue-600/10 text-blue-400' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800/50 p-4 rounded-xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold text-white text-sm">
              {initials}
            </div>
            <div className="overflow-hidden flex-1">
              <p className="text-sm font-semibold truncate text-white">{user?.username || '用户'}</p>
              <p className="text-xs text-slate-400 truncate">{planLabels[user?.plan_type || 'free']}</p>
            </div>
            <button
              onClick={logout}
              className="text-slate-400 hover:text-red-400 transition-colors p-1"
              title="退出登录"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto w-full">
        <Outlet />
      </main>

      {/* Mobile Menu Trigger */}
      <div className="fixed bottom-6 right-6 md:hidden z-40">
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="w-14 h-14 bg-blue-600 rounded-full shadow-lg flex items-center justify-center text-white"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>
      
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}
