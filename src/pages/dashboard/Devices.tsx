/**
 * 设备管理页面
 * 从后端获取设备列表，支持添加和删除设备
 */
import { useState, useEffect } from 'react';
import { Monitor, Smartphone, Laptop, Trash2, Plus, Loader2 } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { useAuth } from '../../contexts/AuthContext';

interface Device {
  id: string;
  name: string;
  type: string;
  ip: string | null;
  status: string;
  last_active_at: string | null;
}

/** 各套餐的设备上限 */
const PLAN_DEVICE_LIMITS: Record<string, number> = {
  free: 1,
  bronze: 3,
  platinum: 5,
};

/** 根据设备类型返回对应图标 */
function getIcon(type: string) {
  if (type === 'mobile') return <Smartphone className="w-6 h-6 text-blue-400" />;
  if (type === 'laptop') return <Laptop className="w-6 h-6 text-purple-400" />;
  return <Monitor className="w-6 h-6 text-emerald-400" />;
}

/** 格式化「最近活动」时间 */
function formatLastActive(dateStr: string | null): string {
  if (!dateStr) return '未知';
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);

  if (diffMins < 1) return '刚刚';
  if (diffMins < 60) return `${diffMins}分钟前`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}小时前`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}天前`;
}

export default function Devices() {
  const { user } = useAuth();
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);
  const [removing, setRemoving] = useState<string | null>(null);

  const maxDevices = PLAN_DEVICE_LIMITS[user?.plan_type || 'free'] || 1;

  useEffect(() => {
    fetchDevices();
  }, []);

  async function fetchDevices() {
    try {
      const data = await apiFetch<Device[]>('/api/devices');
      setDevices(data);
    } catch (err) {
      console.error('获取设备列表失败:', err);
    } finally {
      setLoading(false);
    }
  }

  /** 删除设备 */
  async function handleRemove(deviceId: string) {
    if (!confirm('确定要移除此设备吗？')) return;
    setRemoving(deviceId);
    try {
      await apiFetch(`/api/devices/${deviceId}`, { method: 'DELETE' });
      setDevices((prev) => prev.filter((d) => d.id !== deviceId));
    } catch (err) {
      alert(err instanceof Error ? err.message : '移除失败');
    } finally {
      setRemoving(null);
    }
  }

  if (loading) {
    return (
      <div className="p-6 md:p-10 flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">设备管理</h1>
          <p className="text-slate-400 mt-1">查看和管理连接到您账号的设备 ({devices.length}/{maxDevices})。</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors">
          <Plus className="w-4 h-4" />
          添加新设备
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {devices.map(device => (
          <div key={device.id} className="glass-card-solid rounded-2xl p-6 border border-slate-700/50 hover:border-slate-600 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-slate-800/50 rounded-xl">
                {getIcon(device.type)}
              </div>
              {device.status === 'active' ? (
                <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-xs rounded font-medium">在线</span>
              ) : (
                <span className="px-2 py-1 bg-slate-800 text-slate-400 text-xs rounded font-medium">离线</span>
              )}
            </div>
            <h3 className="text-lg font-bold text-white mb-1">{device.name}</h3>
            <div className="space-y-2 mt-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">最近活动</span>
                <span className="text-slate-300">{formatLastActive(device.last_active_at)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">IP 地址</span>
                <span className="text-slate-300">{device.ip || '-'}</span>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => handleRemove(device.id)}
                disabled={removing === device.id}
                className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 transition-colors disabled:opacity-50"
              >
                {removing === device.id ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Trash2 className="w-4 h-4" />
                )}
                移除设备
              </button>
            </div>
          </div>
        ))}
        {devices.length === 0 && (
          <div className="col-span-full text-center py-12 text-slate-500">
            暂无设备，请添加新设备
          </div>
        )}
      </div>
    </div>
  );
}
