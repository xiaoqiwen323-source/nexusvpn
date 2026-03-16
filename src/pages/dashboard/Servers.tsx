/**
 * 服务器节点列表页面
 * 从后端获取节点列表，支持搜索和收藏/取消收藏
 */
import { useState, useEffect } from 'react';
import { Search, Signal, Star, Loader2 } from 'lucide-react';
import { apiFetch } from '../../lib/api';

interface ServerNode {
  id: string;
  country: string;
  city: string;
  flag: string;
  ping: number;
  load_percent: number;
  is_favorite: boolean;
}

export default function Servers() {
  const [search, setSearch] = useState('');
  const [servers, setServers] = useState<ServerNode[]>([]);
  const [loading, setLoading] = useState(true);
  const [togglingFav, setTogglingFav] = useState<string | null>(null);

  useEffect(() => {
    fetchServers();
  }, []);

  async function fetchServers() {
    try {
      const data = await apiFetch<ServerNode[]>('/api/servers');
      setServers(data);
    } catch (err) {
      console.error('获取服务器列表失败:', err);
    } finally {
      setLoading(false);
    }
  }

  /** 切换收藏状态 */
  async function toggleFavorite(server: ServerNode) {
    setTogglingFav(server.id);
    try {
      if (server.is_favorite) {
        await apiFetch(`/api/servers/favorites/${server.id}`, { method: 'DELETE' });
      } else {
        await apiFetch('/api/servers/favorites', {
          method: 'POST',
          body: { server_id: server.id },
        });
      }
      // 更新本地状态
      setServers((prev) =>
        prev.map((s) =>
          s.id === server.id ? { ...s, is_favorite: !s.is_favorite } : s
        )
      );
    } catch (err) {
      console.error('操作失败:', err);
    } finally {
      setTogglingFav(null);
    }
  }

  const filtered = servers.filter(
    (s) => s.country.includes(search) || s.city.includes(search)
  );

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
          <h1 className="text-3xl font-bold text-white tracking-tight">节点列表</h1>
          <p className="text-slate-400 mt-1">选择并连接到全球 60+ 国家的服务器。</p>
        </div>
        <div className="relative">
          <Search className="w-5 h-5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="搜索国家或城市..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500 w-full md:w-64"
          />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(server => (
          <div key={server.id} className="glass-card-solid rounded-xl p-4 flex items-center justify-between hover:bg-slate-800/80 transition-colors cursor-pointer border border-transparent hover:border-slate-700">
            <div className="flex items-center gap-4">
              <span className="text-3xl">{server.flag}</span>
              <div>
                <h3 className="text-white font-medium">{server.country}, {server.city}</h3>
                <div className="flex items-center gap-3 mt-1">
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <Signal className={`w-3 h-3 ${server.ping < 100 ? 'text-emerald-400' : 'text-yellow-400'}`} />
                    {server.ping} ms
                  </span>
                  <span className="text-xs text-slate-500">负载: {server.load_percent}%</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => toggleFavorite(server)}
                disabled={togglingFav === server.id}
                className="text-slate-500 hover:text-yellow-400 transition-colors disabled:opacity-50"
              >
                {togglingFav === server.id ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Star className={`w-5 h-5 ${server.is_favorite ? 'fill-yellow-400 text-yellow-400' : ''}`} />
                )}
              </button>
              <button className="px-4 py-1.5 bg-slate-800 hover:bg-blue-600 text-white text-sm rounded-lg transition-colors border border-slate-700 hover:border-blue-500">
                连接
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-12 text-slate-500">
            {search ? '未找到匹配的服务器节点' : '暂无服务器节点'}
          </div>
        )}
      </div>
    </div>
  );
}
