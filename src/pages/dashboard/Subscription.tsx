/**
 * 订阅管理页面
 * 从后端获取订阅信息和账单历史
 */
import { useState, useEffect } from 'react';
import { CreditCard, CheckCircle2, Zap } from 'lucide-react';
import { apiFetch } from '../../lib/api';

interface SubscriptionData {
  plan_type: string;
  plan_expires_at: string | null;
  remaining_days: number;
}

interface BillingRecord {
  id: string;
  amount: number;
  status: string;
  paid_at: string;
}

/** 会员等级中文标签 */
const planLabels: Record<string, string> = {
  free: '免费版',
  bronze: '青铜会员',
  platinum: '白金会员',
};

export default function Subscription() {
  const [subscription, setSubscription] = useState<SubscriptionData | null>(null);
  const [billings, setBillings] = useState<BillingRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [subData, billData] = await Promise.all([
          apiFetch<SubscriptionData>('/api/subscription'),
          apiFetch<BillingRecord[]>('/api/billing'),
        ]);
        setSubscription(subData);
        setBillings(billData);
      } catch (err) {
        console.error('获取订阅数据失败:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="p-6 md:p-10 flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  /** 格式化到期日期 */
  const expiresDate = subscription?.plan_expires_at
    ? new Date(subscription.plan_expires_at).toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })
    : '无';

  /** 有效期进度百分比 */
  const progressPercent = subscription ? Math.min(100, Math.round((subscription.remaining_days / 365) * 100)) : 0;

  return (
    <div className="p-6 md:p-10">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-white tracking-tight">会员订阅</h1>
        <p className="text-slate-400 mt-1">管理您的订阅计划和账单信息。</p>
      </header>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card-solid rounded-2xl p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-xl font-bold text-white mb-2">
                  当前计划：{planLabels[subscription?.plan_type || 'free']}
                </h2>
                <p className="text-slate-400 text-sm">
                  您的订阅将在 {expiresDate} 到期 (剩余 {subscription?.remaining_days ?? 0} 天)
                </p>
              </div>
              <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-semibold border border-emerald-500/20">
                {subscription && subscription.remaining_days > 0 ? '活跃中' : '已过期'}
              </span>
            </div>
            
            <div className="w-full bg-slate-800 rounded-full h-2 mb-6">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${progressPercent}%` }}></div>
            </div>
            
            <div className="flex gap-4">
              <button className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors">
                立即续费
              </button>
              <button className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-medium transition-colors border border-slate-700">
                更改计划
              </button>
            </div>
          </div>

          <div className="glass-card-solid rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">账单历史</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-slate-500 text-xs font-semibold uppercase tracking-wider border-b border-slate-800">
                    <th className="pb-3 px-2">日期</th>
                    <th className="pb-3 px-2">金额</th>
                    <th className="pb-3 px-2">状态</th>
                    <th className="pb-3 px-2">发票</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {billings.map((bill) => (
                    <tr key={bill.id} className="group hover:bg-slate-800/30 transition-colors">
                      <td className="py-4 px-2 text-sm text-slate-300">
                        {new Date(bill.paid_at).toLocaleDateString('zh-CN')}
                      </td>
                      <td className="py-4 px-2 text-sm text-slate-300">¥{bill.amount.toFixed(2)}</td>
                      <td className="py-4 px-2">
                        <span className={`text-xs px-2 py-1 rounded ${
                          bill.status === 'paid'
                            ? 'text-emerald-400 bg-emerald-500/10'
                            : 'text-yellow-400 bg-yellow-500/10'
                        }`}>
                          {bill.status === 'paid' ? '已支付' : '待支付'}
                        </span>
                      </td>
                      <td className="py-4 px-2">
                        <button className="text-blue-400 text-sm hover:underline">下载</button>
                      </td>
                    </tr>
                  ))}
                  {billings.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-slate-500">暂无账单记录</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        <div className="lg:col-span-1">
          <div className="gradient-border rounded-2xl p-6 shadow-2xl shadow-blue-900/20">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="w-6 h-6 text-blue-400" />
              <h3 className="text-lg font-bold text-white">
                {planLabels[subscription?.plan_type || 'free']}特权
              </h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                <span>全球 2000+ 高速节点无限制访问</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                <span>最高支持 5 台设备同时在线</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                <span>流媒体解锁 (Netflix, Hulu, Disney+)</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                <span>24/7 优先人工客服支持</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
