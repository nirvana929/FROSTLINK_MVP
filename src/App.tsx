import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Sword, 
  Trophy, 
  Coffee, 
  User, 
  Clock, 
  Tag, 
  School, 
  ChevronRight,
  Sparkles,
  Search,
  CheckCircle2
} from 'lucide-react';
import { Player, GameplayType, Job, Schedule } from './types';
import { getTopMatches } from './services/matchingService';

const JOBS: Job[] = ['碎梦', '铁衣', '血河', '神相', '素问', '九灵', '龙吟', '玄机', '荒羽', '鸿音'];
const SCHEDULES: Schedule[] = ['清晨', '午后', '黄金档', '深夜', '全天候'];
const GAMEPLAY_TYPES: GameplayType[] = ['副本竞速', '战场PVP', '休闲养成'];
const UNIVERSITIES = [
  '中山大学', 
  '华南理工大学', 
  '暨南大学', 
  '华南师范大学', 
  '广东外语外贸大学', 
  '华南农业大学', 
  '广州大学', 
  '广东工业大学',
  '南方医科大学',
  '广州中医药大学',
  '清华大学', 
  '北京大学', 
  '复旦大学', 
  '上海交通大学', 
  '浙江大学'
];
const TAG_POOL = ['操作犀利', '意识流', '风景党', '庄园主', '指挥', '高战', '萌新', '灵性', '社交达人', '固定队'];

export default function App() {
  const [step, setStep] = useState<'profile' | 'results'>('profile');
  const [activeTab, setActiveTab] = useState<GameplayType>('副本竞速');
  
  const [userProfile, setUserProfile] = useState<Player>({
    id: 'user-1',
    name: '',
    university: UNIVERSITIES[0],
    job: '神相',
    preferences: ['副本竞速'],
    schedule: ['黄金档'],
    tags: ['灵性'],
    avatar: 'https://picsum.photos/seed/me/100/100',
    description: ''
  });

  const matches = useMemo(() => {
    return getTopMatches(userProfile, activeTab);
  }, [userProfile, activeTab]);

  const togglePreference = (type: GameplayType) => {
    setUserProfile(prev => ({
      ...prev,
      preferences: prev.preferences.includes(type)
        ? prev.preferences.filter(t => t !== type)
        : [...prev.preferences, type]
    }));
  };

  const toggleTag = (tag: string) => {
    setUserProfile(prev => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag]
    }));
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#2d3436] font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <Sword size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">寒窗会 <span className="text-indigo-600">MVP</span></h1>
          </div>
          {step === 'results' && (
            <button 
              onClick={() => setStep('profile')}
              className="text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors flex items-center gap-1"
            >
              <User size={16} /> 修改画像
            </button>
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {step === 'profile' ? (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-2xl mx-auto"
            >
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-900 mb-3">构建你的游戏画像</h2>
                <p className="text-gray-500">完善信息，让算法为你匹配最契合的校友队友</p>
              </div>

              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 space-y-8">
                {/* Basic Info */}
                <section className="space-y-4">
                  <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <User size={18} className="text-indigo-500" /> 基础信息
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="游戏昵称"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                      value={userProfile.name}
                      onChange={e => setUserProfile(p => ({ ...p, name: e.target.value }))}
                    />
                    <select
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none appearance-none bg-white"
                      value={userProfile.university}
                      onChange={e => setUserProfile(p => ({ ...p, university: e.target.value }))}
                    >
                      {UNIVERSITIES.map(u => <option key={u} value={u}>{u}</option>)}
                    </select>
                  </div>
                </section>

                {/* Job & Schedule */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                      <Sword size={18} className="text-indigo-500" /> 职业选择
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {JOBS.map(job => (
                        <button
                          key={job}
                          onClick={() => setUserProfile(p => ({ ...p, job }))}
                          className={`py-2 text-xs rounded-lg border transition-all ${
                            userProfile.job === job 
                              ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                              : 'bg-white border-gray-200 text-gray-600 hover:border-indigo-300'
                          }`}
                        >
                          {job}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                      <Clock size={18} className="text-indigo-500" /> 在线作息
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {SCHEDULES.map(s => (
                        <button
                          key={s}
                          onClick={() => setUserProfile(p => ({ ...p, schedule: [s] }))}
                          className={`py-2 text-xs rounded-lg border transition-all ${
                            userProfile.schedule.includes(s)
                              ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                              : 'bg-white border-gray-200 text-gray-600 hover:border-indigo-300'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Preferences */}
                <section className="space-y-4">
                  <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <Trophy size={18} className="text-indigo-500" /> 玩法偏好
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {GAMEPLAY_TYPES.map(type => (
                      <button
                        key={type}
                        onClick={() => togglePreference(type)}
                        className={`px-4 py-2 rounded-full text-sm border transition-all flex items-center gap-2 ${
                          userProfile.preferences.includes(type)
                            ? 'bg-indigo-50 border-indigo-200 text-indigo-700 font-medium'
                            : 'bg-white border-gray-200 text-gray-500 hover:border-indigo-200'
                        }`}
                      >
                        {userProfile.preferences.includes(type) && <CheckCircle2 size={14} />}
                        {type}
                      </button>
                    ))}
                  </div>
                </section>

                {/* Tags */}
                <section className="space-y-4">
                  <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <Tag size={18} className="text-indigo-500" /> 个性标签
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {TAG_POOL.map(tag => (
                      <button
                        key={tag}
                        onClick={() => toggleTag(tag)}
                        className={`px-3 py-1.5 rounded-lg text-xs border transition-all ${
                          userProfile.tags.includes(tag)
                            ? 'bg-amber-50 border-amber-200 text-amber-700'
                            : 'bg-gray-50 border-gray-100 text-gray-500 hover:bg-white hover:border-gray-200'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </section>

                <button
                  onClick={() => setStep('results')}
                  disabled={!userProfile.name}
                  className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-200 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                >
                  开始智能匹配 <ChevronRight size={20} />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8"
            >
              {/* Tabs */}
              <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100 max-w-md mx-auto">
                {GAMEPLAY_TYPES.map(type => (
                  <button
                    key={type}
                    onClick={() => setActiveTab(type)}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                      activeTab === type 
                        ? 'bg-indigo-600 text-white shadow-md' 
                        : 'text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {type === '副本竞速' && <Trophy size={16} />}
                    {type === '战场PVP' && <Sword size={16} />}
                    {type === '休闲养成' && <Coffee size={16} />}
                    {type}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Teammates List */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                      <Users className="text-indigo-500" /> 推荐队友 Top 5
                    </h3>
                    <span className="text-xs text-gray-400">基于标签重合度计算</span>
                  </div>
                  
                  <div className="space-y-4">
                    {matches.players.map((match, idx) => (
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        key={match.player.id}
                        className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all group"
                      >
                        <div className="flex items-start gap-4">
                          <img 
                            src={match.player.avatar} 
                            alt={match.player.name}
                            className="w-14 h-14 rounded-xl object-cover ring-2 ring-gray-50"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <h4 className="font-bold text-gray-900 truncate">{match.player.name}</h4>
                              <div className="flex items-center gap-1 text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md text-xs font-bold">
                                <Sparkles size={12} /> {match.score}% 契合
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-2 text-xs text-gray-500 mb-3">
                              <span className="flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded-md">
                                <Sword size={12} /> {match.player.job}
                              </span>
                              <span className="flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded-md">
                                <School size={12} /> {match.player.university}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {match.matchReason.map((reason, rIdx) => (
                                <span key={rIdx} className="text-[10px] font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                                  {reason}
                                </span>
                              ))}
                            </div>
                          </div>
                          <button className="self-center p-2 rounded-full bg-gray-50 text-gray-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                            <ChevronRight size={20} />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Guilds List */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <School className="text-indigo-500" /> 推荐帮会
                  </h3>
                  <div className="space-y-4">
                    {matches.guilds.map((match, idx) => (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        key={match.guild.id}
                        className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm relative overflow-hidden group"
                      >
                        <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-50 -mr-8 -mt-8 rounded-full group-hover:scale-150 transition-transform" />
                        <div className="relative">
                          <h4 className="font-bold text-gray-900 mb-1">{match.guild.name}</h4>
                          <p className="text-xs text-gray-500 mb-3 line-clamp-2">{match.guild.description}</p>
                          <div className="flex items-center justify-between text-[10px] font-bold">
                            <span className="text-indigo-600 uppercase tracking-wider">{match.guild.type}</span>
                            <span className="text-gray-400">{match.guild.memberCount} 成员</span>
                          </div>
                          <div className="mt-3 pt-3 border-t border-gray-50 flex flex-wrap gap-1">
                            {match.guild.tags.map(tag => (
                              <span key={tag} className="px-1.5 py-0.5 bg-gray-50 text-gray-400 rounded text-[10px]">#{tag}</span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Stats Card */}
                  <div className="bg-indigo-900 rounded-3xl p-6 text-white shadow-xl shadow-indigo-200">
                    <h4 className="font-bold mb-4 flex items-center gap-2">
                      <Search size={18} /> 匹配洞察
                    </h4>
                    <div className="space-y-4 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-indigo-300">活跃校友</span>
                        <span className="font-mono">1,248</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-indigo-300">今日组队成功</span>
                        <span className="font-mono">156</span>
                      </div>
                      <div className="pt-4 border-t border-indigo-800">
                        <p className="text-xs text-indigo-300 leading-relaxed">
                          当前 <span className="text-white font-bold">{activeTab}</span> 玩法在校友圈热度极高，建议优先联系同校队友。
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="max-w-5xl mx-auto px-4 py-12 text-center text-gray-400 text-sm">
        <p>© 2026 寒窗会 - 高校逆水寒轻量化匹配解决方案</p>
        <p className="mt-1">助力每一位大宋学子找到江湖羁绊</p>
      </footer>
    </div>
  );
}
