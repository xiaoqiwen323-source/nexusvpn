import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Zap, Globe, Monitor, Smartphone, Apple, Server, HelpCircle, FileText, Activity, BookOpen, Info, ShieldCheck, FileKey, Mail } from 'lucide-react';

export default function LandingPage() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <div className="bg-grid-pattern min-h-screen">
      {/* BEGIN: Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center neon-glow">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">快连<span className="text-blue-500">加速</span></span>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#features" className="text-slate-300 hover:text-blue-400 px-3 py-2 text-sm font-medium transition">功能特性</a>
                <a href="#pricing" className="text-slate-300 hover:text-blue-400 px-3 py-2 text-sm font-medium transition">价格方案</a>
                <a href="#download" className="text-slate-300 hover:text-blue-400 px-3 py-2 text-sm font-medium transition">软件下载</a>
                <Link to="/login" className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-full text-sm font-bold transition neon-glow">
                  登录
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
      {/* END: Navigation */}

      {/* BEGIN: Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-600/10 blur-[120px] rounded-full"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-widest mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            V3.0 版本现已发布
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            <span className="block">极速连接，</span>
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">极致隐私。</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10">
            全球网络加速，零日志，军事级加密，为您提供流畅的游戏、流媒体和专业办公上网体验。
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition transform hover:scale-105 neon-glow">
              开启免费试用
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl border border-slate-700 transition">
              查看全球节点
            </button>
          </div>
          {/* Abstract Network Graphic Placeholder */}
          <div className="mt-16 relative">
            <div className="glass-card rounded-2xl p-4 md:p-8 max-w-4xl mx-auto">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZl-aRyi-SnQXa7-VWd-yPjHkit7TReqlimpH26-BRsGPVznFq-laWa9Fm9vJ8ceH3XjJiKHGKSMzoWzE-Jq-6goC6B5c6kRCEUC5Ynl4yWIhVVrA8wX0AZtLvrfLS6Z0VRTUVckinFPDeEU2M43OxcZMmpoW7u_ZTNRigt_OKk8DIrzhE81xmWSCP3BbdFJjzcsv0GDFwzvS--4VzhyWnAIwKLQlvAzYLYvA-sRxqzHsItT0y8hzdPUynU97sGwcPiXoKeqQScbg" alt="全球节点地图" className="w-full h-auto rounded-lg opacity-80" />
            </div>
          </div>
        </div>
      </section>
      {/* END: Hero Section */}

      {/* BEGIN: Features Section */}
      <section id="features" className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">为性能而生</h2>
            <p className="text-slate-400">体验下一代互联网连接技术。</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="glass-card p-8 rounded-2xl border border-blue-500/20 hover:border-blue-500/50 transition">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">极速连接</h3>
              <p className="text-slate-400 leading-relaxed">独有的加速协议，消除缓冲，使国际线路延迟降低高达 80%。</p>
            </div>
            {/* Feature 2 */}
            <div className="glass-card p-8 rounded-2xl border border-blue-500/20 hover:border-blue-500/50 transition">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">军工级安全</h3>
              <p className="text-slate-400 leading-relaxed">采用 AES-256-GCM 加密技术，确保您的数据在公共 Wi-Fi 环境下依然私密安全。</p>
            </div>
            {/* Feature 3 */}
            <div className="glass-card p-8 rounded-2xl border border-blue-500/20 hover:border-blue-500/50 transition">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-6">
                <Globe className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">全球节点</h3>
              <p className="text-slate-400 leading-relaxed">遍布 60 多个国家的 2,000 多个服务器，专为高带宽任务和低延迟游戏优化。</p>
            </div>
          </div>
        </div>
      </section>
      {/* END: Features Section */}

      {/* BEGIN: Pricing Section */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">简单透明的定价</h2>
            {/* Pricing Toggle */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <span className="text-sm font-medium text-slate-400">月付</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked={isYearly} onChange={() => setIsYearly(!isYearly)} />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
              <span className="text-sm font-medium text-slate-400">年付 <span className="text-blue-400 ml-1">(省20%)</span></span>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Plan: Free */}
            <div className="glass-card p-8 rounded-2xl flex flex-col h-full border border-slate-700">
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">免费版</h3>
                <div className="text-4xl font-bold">¥0</div>
                <p className="text-slate-400 text-sm mt-2">适合日常简单的网页浏览</p>
              </div>
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-center gap-3 text-sm text-slate-300">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                  每日 2 小时使用时长
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-300">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                  标准连接速度
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-300 opacity-50">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                  仅限单台设备
                </li>
              </ul>
              <button className="w-full py-3 px-4 rounded-xl border border-slate-600 font-bold hover:bg-slate-800 transition">立即开始</button>
            </div>
            {/* Plan: Bronze */}
            <div className="gradient-border p-8 rounded-2xl flex flex-col h-full shadow-2xl shadow-blue-900/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-blue-600 text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">最受欢迎</div>
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">青铜会员</h3>
                <div className="text-4xl font-bold">
                  {isYearly ? '¥55' : '¥69'}
                  <span className="text-lg font-normal text-slate-400">/月</span>
                </div>
                <p className="text-slate-400 text-sm mt-2">为进阶用户提供更强性能</p>
              </div>
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-center gap-3 text-sm text-slate-300">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                  每日不限流量
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-300">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                  基础高速线路
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-300">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                  最多支持 3 台设备
                </li>
              </ul>
              <button className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold transition neon-glow">立即订阅</button>
            </div>
            {/* Plan: Platinum */}
            <div className="glass-card p-8 rounded-2xl flex flex-col h-full border border-slate-700">
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">白金会员</h3>
                <div className="text-4xl font-bold">
                  {isYearly ? '¥103' : '¥129'}
                  <span className="text-lg font-normal text-slate-400">/月</span>
                </div>
                <p className="text-slate-400 text-sm mt-2">专为专业人士设计的极致体验</p>
              </div>
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-center gap-3 text-sm text-slate-300">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                  极致加速 (专线优化)
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-300">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                  最多支持 5 台设备
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-300">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                  24/7 优先技术支持
                </li>
              </ul>
              <button className="w-full py-3 px-4 rounded-xl border border-slate-600 font-bold hover:bg-slate-800 transition">升级白金版</button>
            </div>
          </div>
        </div>
      </section>
      {/* END: Pricing Section */}

      {/* BEGIN: Download Section */}
      <section id="download" className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">全平台覆盖，随时连接</h2>
          <p className="text-slate-400 mb-12 max-w-xl mx-auto">一个账号，多端通用。无论是在家还是在旅途中，都能即刻连接。</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto">
            {/* Windows */}
            <a href="#" className="glass-card p-6 rounded-2xl flex flex-col items-center gap-4 hover:bg-slate-800 transition group">
              <div className="w-12 h-12 flex items-center justify-center text-slate-400 group-hover:text-blue-400 transition">
                <Monitor className="w-10 h-10" />
              </div>
              <span className="font-bold">Windows</span>
            </a>
            {/* macOS */}
            <a href="#" className="glass-card p-6 rounded-2xl flex flex-col items-center gap-4 hover:bg-slate-800 transition group">
              <div className="w-12 h-12 flex items-center justify-center text-slate-400 group-hover:text-blue-400 transition">
                <Apple className="w-10 h-10" />
              </div>
              <span className="font-bold">macOS</span>
            </a>
            {/* iOS */}
            <a href="#" className="glass-card p-6 rounded-2xl flex flex-col items-center gap-4 hover:bg-slate-800 transition group">
              <div className="w-12 h-12 flex items-center justify-center text-slate-400 group-hover:text-blue-400 transition">
                <Smartphone className="w-10 h-10" />
              </div>
              <span className="font-bold">iOS</span>
            </a>
            {/* Android */}
            <a href="#" className="glass-card p-6 rounded-2xl flex flex-col items-center gap-4 hover:bg-slate-800 transition group">
              <div className="w-12 h-12 flex items-center justify-center text-slate-400 group-hover:text-blue-400 transition">
                <Smartphone className="w-10 h-10" />
              </div>
              <span className="font-bold">Android</span>
            </a>
          </div>
        </div>
      </section>
      {/* END: Download Section */}

      {/* BEGIN: Footer */}
      <footer className="py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
                  <Shield className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-bold text-white">快连<span className="text-blue-500">加速</span></span>
              </div>
              <p className="text-sm text-slate-400">下一代网络加速技术，助您连接全球。极速、安全、私密。</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">产品</h4>
              <ul className="text-sm text-slate-400 space-y-2">
                <li><a href="#" className="hover:text-blue-400 transition">功能特性</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">价格方案</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">全球节点</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">安全保障</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">资源</h4>
              <ul className="text-sm text-slate-400 space-y-2">
                <li><a href="#" className="hover:text-blue-400 transition">帮助中心</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">API 文档</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">服务状态</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">官方博客</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">公司</h4>
              <ul className="text-sm text-slate-400 space-y-2">
                <li><a href="#" className="hover:text-blue-400 transition">关于我们</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">隐私政策</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">服务条款</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">联系我们</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-500">© 2023 快连加速 Inc. 保留所有权利。</p>
            <div className="flex gap-6">
              <a href="#" className="text-slate-500 hover:text-white transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path></svg>
              </a>
              <a href="#" className="text-slate-500 hover:text-white transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.041-1.413-4.041-1.413-.546-1.387-1.333-1.756-1.333-1.756-1.089-.744.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
      {/* END: Footer */}
    </div>
  );
}
