/**
 * 账户设置页面
 * 调用后端 API 更新用户资料和 VPN 偏好设置
 */
import { useState } from 'react';
import { User, Lock, Shield, Loader2, Check } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { useAuth } from '../../contexts/AuthContext';

export default function Settings() {
  const { user, refreshUser } = useAuth();

  // 个人资料表单状态
  const [username, setUsername] = useState(user?.username || '');
  const [email, setEmail] = useState(user?.email || '');
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMsg, setProfileMsg] = useState('');

  // VPN 偏好设置状态
  const [killSwitch, setKillSwitch] = useState(user?.kill_switch ?? true);
  const [autoStart, setAutoStart] = useState(user?.auto_start ?? false);
  const [twoFa, setTwoFa] = useState(user?.two_fa_enabled ?? false);
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [settingsMsg, setSettingsMsg] = useState('');

  /** 保存个人资料 */
  async function handleSaveProfile() {
    setProfileSaving(true);
    setProfileMsg('');
    try {
      await apiFetch('/api/users/profile', {
        method: 'PUT',
        body: { username, email },
      });
      await refreshUser();
      setProfileMsg('资料已保存');
      setTimeout(() => setProfileMsg(''), 3000);
    } catch (err) {
      setProfileMsg(err instanceof Error ? err.message : '保存失败');
    } finally {
      setProfileSaving(false);
    }
  }

  /** 保存 VPN 偏好设置 */
  async function handleSaveSettings(field: string, value: boolean) {
    setSettingsSaving(true);
    setSettingsMsg('');
    try {
      await apiFetch('/api/users/settings', {
        method: 'PUT',
        body: { [field]: value },
      });
      await refreshUser();
      setSettingsMsg('设置已保存');
      setTimeout(() => setSettingsMsg(''), 3000);
    } catch (err) {
      setSettingsMsg(err instanceof Error ? err.message : '保存失败');
    } finally {
      setSettingsSaving(false);
    }
  }

  return (
    <div className="p-6 md:p-10 max-w-4xl">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-white tracking-tight">账户设置</h1>
        <p className="text-slate-400 mt-1">管理您的个人信息和安全偏好。</p>
      </header>

      <div className="space-y-8">
        {/* Profile Section */}
        <section className="glass-card-solid rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
            <User className="w-5 h-5 text-blue-400" />
            <h2 className="text-lg font-semibold text-white">个人资料</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">用户名</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">电子邮箱</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="mt-6 flex items-center gap-4">
            <button
              onClick={handleSaveProfile}
              disabled={profileSaving}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              {profileSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              保存更改
            </button>
            {profileMsg && (
              <span className={`text-sm flex items-center gap-1 ${profileMsg.includes('失败') || profileMsg.includes('错误') ? 'text-red-400' : 'text-emerald-400'}`}>
                {!profileMsg.includes('失败') && <Check className="w-4 h-4" />}
                {profileMsg}
              </span>
            )}
          </div>
        </section>

        {/* Security Section */}
        <section className="glass-card-solid rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
            <Lock className="w-5 h-5 text-blue-400" />
            <h2 className="text-lg font-semibold text-white">安全设置</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <div>
                <h3 className="text-white font-medium">修改密码</h3>
                <p className="text-sm text-slate-400">定期更改密码以保护账户安全</p>
              </div>
              <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-sm transition-colors border border-slate-700">更新</button>
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <h3 className="text-white font-medium">两步验证 (2FA)</h3>
                <p className="text-sm text-slate-400">为您的账户增加一层额外保护</p>
              </div>
              <button
                onClick={() => {
                  const newVal = !twoFa;
                  setTwoFa(newVal);
                  handleSaveSettings('two_fa_enabled', newVal);
                }}
                className={`px-4 py-2 rounded-lg text-sm transition-colors border ${
                  twoFa
                    ? 'bg-emerald-600/20 text-emerald-400 border-emerald-500/30 hover:bg-emerald-600/30'
                    : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
                }`}
              >
                {twoFa ? '已开启' : '已关闭'}
              </button>
            </div>
          </div>
        </section>

        {/* VPN Preferences Section */}
        <section className="glass-card-solid rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
            <Shield className="w-5 h-5 text-blue-400" />
            <h2 className="text-lg font-semibold text-white">VPN 偏好设置</h2>
            {settingsMsg && (
              <span className="text-xs text-emerald-400 ml-auto flex items-center gap-1">
                <Check className="w-3 h-3" />
                {settingsMsg}
              </span>
            )}
          </div>
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <h3 className="text-white font-medium">Kill Switch (断网急救)</h3>
                <p className="text-sm text-slate-400">VPN 意外断开时自动切断网络连接</p>
              </div>
              <div className="relative">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={killSwitch}
                  onChange={() => {
                    const newVal = !killSwitch;
                    setKillSwitch(newVal);
                    handleSaveSettings('kill_switch', newVal);
                  }}
                />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </div>
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <h3 className="text-white font-medium">开机自动启动</h3>
                <p className="text-sm text-slate-400">设备启动时自动运行 NexusVPN</p>
              </div>
              <div className="relative">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={autoStart}
                  onChange={() => {
                    const newVal = !autoStart;
                    setAutoStart(newVal);
                    handleSaveSettings('auto_start', newVal);
                  }}
                />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </div>
            </label>
          </div>
        </section>
      </div>
    </div>
  );
}
