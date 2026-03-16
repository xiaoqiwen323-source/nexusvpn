/**
 * 仪表盘概览页面
 * 从后端获取统计数据和连接活动日志
 */
import { useState, useEffect } from 'react';
import { Calendar, Download, MonitorSmartphone, Link as LinkIcon, Copy, Activity, ArrowUp } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { useAuth } from '../../contexts/AuthContext';

interface OverviewData {
  username: string;
  plan_type: string;
  remaining_days: number;
  data_used_gb: number;
  data_limit: string;
  active_devices: number;
  max_devices: number;
  subscription_link: string;
}

interface ConnectionLog {
  id: string;
  server_country: string | null;
  server_city: string | null;
  server_flag: string | null;
  server_ip: string | null;
  device_name: string | null;
  status: string;
  data_used_mb: number;
  duration_seconds: number;
  connected_at: string;
}

/** 会员等级中文标签 */
const planLabels: Record<string, string> = {
  free: '免费用户',
  bronze: '青铜会员',
  platinum: '白金会员',
};

/** 将秒数转换为可读的时长格式 */
function formatDuration(seconds: number): string {
  if (seconds < 60) return '刚刚';
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  if (hours > 0) return `${hours}小时 ${mins.toString().padStart(2, '0')}分`;
  return `${mins}分钟`;
}

/** 格式化流量大小 */
function formatDataSize(mb: number): string {
  if (mb >= 1024) return `${(mb / 1024).toFixed(1)} GB`;
  return `${Math.round(mb)} MB`;
}

export default function Overview() {
  const { user } = useAuth();
  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [connections, setConnections] = useState<ConnectionLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const [overviewData, logsData] = await Promise.all([
          apiFetch<OverviewData>('/api/overview'),
          apiFetch<ConnectionLog[]>('/api/connections'),
        ]);
        setOverview(overviewData);
        setConnections(logsData);
      } catch (err) {
        console.error('获取概览数据失败:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  /** 复制订阅链接到剪贴板 */
  const handleCopy = async () => {
    if (!overview) return;
    try {
      await navigator.clipboard.writeText(overview.subscription_link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error('复制失败');
    }
  };

  if (loading) {
    return (
      <div className="p-6 md:p-10 flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const remainingPercent = overview ? Math.min(100, Math.round((overview.remaining_days / 365) * 100)) : 0;

  return (
    <div className="p-6 md:p-10">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">你好，{overview?.username || user?.username}</h1>
          <p className="text-slate-400 mt-1">欢迎回来，您的安全网络已就绪。</p>
        </div>
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 ring-1 ring-inset ring-blue-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400"></span>
            {planLabels[overview?.plan_type || 'free']}
          </span>
        </div>
      </header>

      {/* Stats Overview Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Remaining Days */}
        <div className="glass-card-solid rounded-2xl p-6 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-4">
            <p className="text-slate-400 text-sm font-medium">会员有效期</p>
            <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
              <Calendar className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-white">{overview?.remaining_days ?? 0}</span>
            <span className="text-slate-400">天剩余</span>
          </div>
          <div className="mt-4 w-full bg-slate-700/50 h-1.5 rounded-full overflow-hidden">
            <div className="bg-blue-500 h-full" style={{ width: `${remainingPercent}%` }}></div>
          </div>
        </div>

        {/* Data Used */}
        <div className="glass-card-solid rounded-2xl p-6 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-4">
            <p className="text-slate-400 text-sm font-medium">本月流量使用</p>
            <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-500">
              <Download className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-white">{overview?.data_used_gb ?? 0}<span className="text-xl">GB</span></span>
            <span className="text-slate-400">/ {overview?.data_limit}</span>
          </div>
          <p className="text-xs text-emerald-400 mt-4 flex items-center gap-1">
            <ArrowUp className="h-3 w-3" />
            本月使用量
          </p>
        </div>

        {/* Active Devices */}
        <div className="glass-card-solid rounded-2xl p-6 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-4">
            <p className="text-slate-400 text-sm font-medium">在线设备</p>
            <div className="p-2 bg-purple-500/10 rounded-lg text-purple-500">
              <MonitorSmartphone className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-white">{overview?.active_devices ?? 0}<span className="text-xl">/{overview?.max_devices ?? 1}</span></span>
            <span className="text-slate-400">已连接</span>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Subscription Link Section */}
        <section className="lg:col-span-1 space-y-6">
          <div className="glass-card-solid rounded-2xl p-6 h-full flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-500 rounded-lg">
                <LinkIcon className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-lg font-semibold text-white">订阅链接</h2>
            </div>
            <div className="space-y-4 flex-1">
              <div className="bg-white p-4 rounded-xl mx-auto w-48 h-48 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(overview?.subscription_link || '')}`} alt="订阅二维码" className="w-full h-full" />
              </div>
              <p className="text-xs text-slate-400 text-center px-4 leading-relaxed">
                扫码或使用下方链接手动配置您的 VPN。
              </p>
              <div className="space-y-2 pt-2">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">您的专属订阅链接</label>
                <div className="flex gap-2">
                  <input type="text" readOnly value={overview?.subscription_link || ''} className="w-full bg-slate-900/50 border border-slate-700 rounded-lg text-sm text-slate-300 px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500" />
                  <button onClick={handleCopy} className={`${copied ? 'bg-emerald-600' : 'bg-blue-600 hover:bg-blue-500'} p-2 rounded-lg transition-colors flex-shrink-0 text-white`} title="复制链接">
                    <Copy className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Activity Section */}
        <section className="lg:col-span-2">
          <div className="glass-card-solid rounded-2xl p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold flex items-center gap-2 text-white">
                <Activity className="h-5 w-5 text-blue-400" />
                最近连接活动
              </h2>
            </div>
            <div className="flex-1 overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-slate-500 text-xs font-semibold uppercase tracking-wider border-b border-slate-800">
                    <th className="pb-3 px-2">位置</th>
                    <th className="pb-3 px-2">设备</th>
                    <th className="pb-3 px-2">时长</th>
                    <th className="pb-3 px-2">流量</th>
                    <th className="pb-3 px-2 text-right">状态</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {connections.map((log) => (
                    <tr key={log.id} className="group hover:bg-slate-800/30 transition-colors">
                      <td className="py-4 px-2">
                        <div className="flex items-center gap-3">
                          <span className="text-xl">{log.server_flag || '🌐'}</span>
                          <div>
                            <p className="text-sm font-medium text-white">
                              {log.server_country}{log.server_city ? `，${log.server_city}` : ''}
                            </p>
                            <p className="text-[10px] text-slate-500">{log.server_ip || '-'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-2 text-sm text-slate-400">{log.device_name || '-'}</td>
                      <td className="py-4 px-2 text-sm text-slate-400">{formatDuration(log.duration_seconds)}</td>
                      <td className="py-4 px-2 text-sm text-slate-400">{formatDataSize(log.data_used_mb)}</td>
                      <td className="py-4 px-2 text-right">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                          log.status === 'connected' || log.status === 'active'
                            ? 'bg-emerald-500/10 text-emerald-400'
                            : 'bg-slate-700/30 text-slate-500'
                        }`}>
                          {log.status === 'connected' ? '已连接' : log.status === 'active' ? '活跃' : '已断开'}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {connections.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-slate-500">暂无连接记录</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
