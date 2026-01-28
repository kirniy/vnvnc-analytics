'use client'

import { useState } from 'react'
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts'
import analyticsData from '@/data/analytics.json'
import insightsData from '@/data/insights.json'

const COLORS = ['#FF8C5A', '#FFA776', '#FFB090', '#FFDDC7', '#2D2D2D', '#666', '#999', '#CCC']

function formatNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
  return num.toString()
}

export default function Dashboard() {
  const { overview, mediaTypes, monthlyTrends, weekdayStats, hourlyStats, topPosts } = analyticsData
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="min-h-screen p-4 md:p-8">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          VNVNC <span className="text-peach-500">Analytics</span>
        </h1>
        <p className="text-gray-600">
          {overview.dateRange.start} — {overview.dateRange.end} · {overview.totalPosts.toLocaleString()} постов
        </p>
      </header>

      {/* Navigation */}
      <nav className="flex gap-2 mb-8 flex-wrap">
        {['overview', 'trends', 'content', 'timing', 'top', 'insights'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-full font-medium transition-all ${
              activeTab === tab 
                ? 'bg-peach-500 text-white shadow-lg' 
                : 'bg-white text-gray-700 hover:bg-peach-50 border border-peach-200'
            }`}
          >
            {tab === 'overview' && '📊 Обзор'}
            {tab === 'trends' && '📈 Тренды'}
            {tab === 'content' && '🎬 Контент'}
            {tab === 'timing' && '⏰ Время'}
            {tab === 'top' && '🏆 Топ посты'}
            {tab === 'insights' && '💡 Инсайты'}
          </button>
        ))}
      </nav>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="stat-card">
              <p className="text-sm text-gray-500 mb-1">Всего просмотров</p>
              <p className="text-3xl font-bold text-gray-900">{formatNumber(overview.totalViews)}</p>
            </div>
            <div className="stat-card">
              <p className="text-sm text-gray-500 mb-1">Репостов</p>
              <p className="text-3xl font-bold text-peach-500">{formatNumber(overview.totalForwards)}</p>
            </div>
            <div className="stat-card">
              <p className="text-sm text-gray-500 mb-1">Реакций</p>
              <p className="text-3xl font-bold text-gray-900">{formatNumber(overview.totalReactions)}</p>
            </div>
            <div className="stat-card">
              <p className="text-sm text-gray-500 mb-1">Avg просмотров</p>
              <p className="text-3xl font-bold text-peach-500">{formatNumber(overview.avgViewsPerPost)}</p>
            </div>
          </div>

          {/* Views Trend + Media Types */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Просмотры по месяцам</h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={monthlyTrends}>
                  <defs>
                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF8C5A" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#FF8C5A" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                  <XAxis dataKey="month" tick={{fontSize: 11}} />
                  <YAxis tickFormatter={formatNumber} tick={{fontSize: 11}} />
                  <Tooltip formatter={(v: number) => [v.toLocaleString(), 'Просмотры']} />
                  <Area type="monotone" dataKey="views" stroke="#FF8C5A" fill="url(#colorViews)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Типы контента</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={mediaTypes}
                    dataKey="count"
                    nameKey="type"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={({type, percent}) => `${type} ${(percent*100).toFixed(0)}%`}
                  >
                    {mediaTypes.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v: number) => [v.toLocaleString(), 'Постов']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Engagement Rate */}
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Вовлечённость по месяцам</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="month" tick={{fontSize: 11}} />
                <YAxis tickFormatter={formatNumber} tick={{fontSize: 11}} />
                <Tooltip formatter={(v: number) => [v.toLocaleString(), '']} />
                <Legend />
                <Bar dataKey="engagement" name="Репосты + Реакции" fill="#FF8C5A" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Trends Tab */}
      {activeTab === 'trends' && (
        <div className="space-y-8">
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Посты и avg просмотры по месяцам</h3>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="month" tick={{fontSize: 11}} />
                <YAxis yAxisId="left" tickFormatter={formatNumber} tick={{fontSize: 11}} />
                <YAxis yAxisId="right" orientation="right" tick={{fontSize: 11}} />
                <Tooltip formatter={(v: number) => [v.toLocaleString(), '']} />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="views" name="Просмотры" stroke="#FF8C5A" strokeWidth={2} dot={false} />
                <Line yAxisId="right" type="monotone" dataKey="posts" name="Посты" stroke="#2D2D2D" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Средние просмотры на пост</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="month" tick={{fontSize: 11}} />
                <YAxis tickFormatter={formatNumber} tick={{fontSize: 11}} />
                <Tooltip formatter={(v: number) => [v.toLocaleString(), 'Avg просмотров']} />
                <Bar dataKey="avgViews" fill="#FFA776" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Content Tab */}
      {activeTab === 'content' && (
        <div className="space-y-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Количество по типам</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={mediaTypes} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                  <XAxis type="number" tickFormatter={formatNumber} />
                  <YAxis type="category" dataKey="type" width={80} tick={{fontSize: 12}} />
                  <Tooltip formatter={(v: number) => [v.toLocaleString(), 'Постов']} />
                  <Bar dataKey="count" fill="#FF8C5A" radius={[0,4,4,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Avg просмотров по типам</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={mediaTypes} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                  <XAxis type="number" tickFormatter={formatNumber} />
                  <YAxis type="category" dataKey="type" width={80} tick={{fontSize: 12}} />
                  <Tooltip formatter={(v: number) => [v.toLocaleString(), 'Avg просмотров']} />
                  <Bar dataKey="avgViews" fill="#FFA776" radius={[0,4,4,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Статистика по типам контента</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-peach-100">
                    <th className="py-3 px-4 font-semibold">Тип</th>
                    <th className="py-3 px-4 font-semibold text-right">Количество</th>
                    <th className="py-3 px-4 font-semibold text-right">Avg просмотров</th>
                    <th className="py-3 px-4 font-semibold text-right">% от всех</th>
                  </tr>
                </thead>
                <tbody>
                  {mediaTypes.map((m: any, i: number) => (
                    <tr key={i} className="border-b border-peach-50 hover:bg-peach-50">
                      <td className="py-3 px-4 font-medium">{m.type}</td>
                      <td className="py-3 px-4 text-right">{m.count.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-peach-500 font-semibold">{m.avgViews.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right">{((m.count / overview.totalPosts) * 100).toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Timing Tab */}
      {activeTab === 'timing' && (
        <div className="space-y-8">
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Активность по дням недели</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weekdayStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="day" />
                <YAxis yAxisId="left" tickFormatter={formatNumber} />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip formatter={(v: number) => [v.toLocaleString(), '']} />
                <Legend />
                <Bar yAxisId="right" dataKey="posts" name="Постов" fill="#2D2D2D" radius={[4,4,0,0]} />
                <Bar yAxisId="left" dataKey="avgViews" name="Avg просмотров" fill="#FF8C5A" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Активность по часам (UTC)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={hourlyStats}>
                <defs>
                  <linearGradient id="colorPosts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF8C5A" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#FF8C5A" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="hour" tick={{fontSize: 10}} />
                <YAxis tickFormatter={formatNumber} tick={{fontSize: 11}} />
                <Tooltip formatter={(v: number) => [v.toLocaleString(), '']} />
                <Legend />
                <Area type="monotone" dataKey="posts" name="Постов" stroke="#FF8C5A" fill="url(#colorPosts)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Лучшие дни для постинга</h3>
              <div className="space-y-3">
                {[...weekdayStats].sort((a: any, b: any) => b.avgViews - a.avgViews).map((d: any, i: number) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-peach-50">
                    <span className="font-medium">{d.day}</span>
                    <span className="text-peach-500 font-bold">{d.avgViews.toLocaleString()} avg</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Лучшие часы для постинга</h3>
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {[...hourlyStats].sort((a: any, b: any) => b.avgViews - a.avgViews).slice(0, 8).map((h: any, i: number) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-peach-50">
                    <span className="font-medium">{h.hour}</span>
                    <div className="text-right">
                      <span className="text-peach-500 font-bold">{h.avgViews.toLocaleString()}</span>
                      <span className="text-gray-400 text-sm ml-2">({h.posts} постов)</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Top Posts Tab */}
      {activeTab === 'top' && (
        <div className="space-y-4">
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Топ-15 постов по просмотрам</h3>
            <div className="space-y-4">
              {topPosts.map((post: any, i: number) => (
                <div key={i} className="p-4 rounded-xl bg-gradient-to-r from-peach-50 to-white border border-peach-100 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl font-bold text-peach-500">#{i + 1}</span>
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-peach-100 text-peach-600">
                          {post.mediaType}
                        </span>
                        <span className="text-gray-400 text-sm">{post.date}</span>
                      </div>
                      <p className="text-gray-700 line-clamp-2">{post.text || '[Медиа без текста]'}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-2xl font-bold text-gray-900">{post.views.toLocaleString()}</p>
                      <p className="text-sm text-gray-500">
                        ↗ {post.forwards} · ❤ {post.reactions}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Insights Tab */}
      {activeTab === 'insights' && (
        <div className="space-y-8">
          {/* Key Insights */}
          <div className="card">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="text-2xl">🔑</span> Ключевые инсайты
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {insightsData.keyInsights.map((insight: string, i: number) => (
                <div key={i} className="p-4 rounded-xl bg-gradient-to-br from-peach-50 to-white border border-peach-100">
                  <p className="text-gray-700">{insight}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Content Strategy */}
          <div className="card">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="text-2xl">📝</span> Рекомендации по контенту
            </h3>
            <div className="space-y-3">
              {insightsData.contentStrategy.map((item: string, i: number) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg hover:bg-peach-50 transition-colors">
                  <span className="text-peach-500 font-bold">{i + 1}.</span>
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Best Practices */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="text-2xl">✅</span> Что работает
              </h3>
              <div className="space-y-3">
                {insightsData.bestPractices.map((item: string, i: number) => (
                  <div key={i} className="p-3 rounded-lg bg-green-50 border border-green-100">
                    <p className="text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="text-2xl">🎯</span> Что улучшить
              </h3>
              <div className="space-y-3">
                {insightsData.improvements.map((item: string, i: number) => (
                  <div key={i} className="p-3 rounded-lg bg-amber-50 border border-amber-100">
                    <p className="text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Audience Insights */}
          <div className="card">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="text-2xl">👥</span> Аудитория
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {insightsData.audienceInsights.map((item: string, i: number) => (
                <div key={i} className="p-4 rounded-xl border border-gray-200 hover:border-peach-300 transition-colors">
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Seasonal Patterns */}
          <div className="card">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="text-2xl">📅</span> Сезонные паттерны
            </h3>
            <div className="space-y-4">
              {insightsData.seasonalPatterns.map((item: string, i: number) => (
                <div key={i} className="p-4 rounded-xl bg-gradient-to-r from-peach-50 to-white border-l-4 border-peach-500">
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-12 text-center text-gray-400 text-sm">
        <p>VNVNC Analytics Dashboard · Сгенерировано {new Date().toLocaleDateString('ru-RU')}</p>
        <p className="mt-1">Инсайты: Gemini 2.5 Pro · Визуализация: Recharts</p>
      </footer>
    </div>
  )
}
