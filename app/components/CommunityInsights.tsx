'use client'

import { TrendingUp, Users, DollarSign } from 'lucide-react'

export function CommunityInsights() {
  const insights = [
    {
      service: 'Netflix',
      avgCost: 15.99,
      users: 1234,
      trend: 'up',
      savings: 'Switch to annual plan and save $20/year',
    },
    {
      service: 'Spotify',
      avgCost: 9.99,
      users: 2341,
      trend: 'stable',
      savings: 'Student discount available - save 50%',
    },
    {
      service: 'GitHub',
      avgCost: 4.00,
      users: 892,
      trend: 'down',
      savings: 'Free tier covers most use cases',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Community Stats */}
      <div className="bg-surface rounded-lg p-6 border border-white/10">
        <h2 className="text-sm font-semibold text-muted uppercase tracking-wide mb-4">
          Community Stats
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="flex items-center gap-2 text-muted mb-1">
              <Users className="w-4 h-4" />
              <span className="text-xs">Active Users</span>
            </div>
            <div className="text-2xl font-bold text-fg">4,567</div>
          </div>
          <div>
            <div className="flex items-center gap-2 text-muted mb-1">
              <DollarSign className="w-4 h-4" />
              <span className="text-xs">Total Saved</span>
            </div>
            <div className="text-2xl font-bold text-success">$89.2K</div>
          </div>
        </div>
      </div>

      {/* Popular Services */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-muted uppercase tracking-wide">
          Popular Services
        </h3>
        {insights.map((insight) => (
          <div
            key={insight.service}
            className="bg-surface rounded-lg p-4 border border-white/10"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-semibold text-fg mb-1">
                  {insight.service}
                </h4>
                <div className="flex items-center gap-3 text-sm text-muted">
                  <span>${insight.avgCost}/mo avg</span>
                  <span>•</span>
                  <span>{insight.users.toLocaleString()} users</span>
                </div>
              </div>
              <div
                className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                  insight.trend === 'up'
                    ? 'bg-danger/10 text-danger'
                    : insight.trend === 'down'
                    ? 'bg-success/10 text-success'
                    : 'bg-muted/10 text-muted'
                }`}
              >
                <TrendingUp
                  className={`w-3 h-3 ${
                    insight.trend === 'down' ? 'rotate-180' : ''
                  }`}
                />
                <span className="capitalize">{insight.trend}</span>
              </div>
            </div>
            <div className="p-3 bg-accent/10 rounded-lg">
              <p className="text-sm text-fg">💡 {insight.savings}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Contribute */}
      <div className="bg-surface rounded-lg p-6 border border-white/10">
        <h3 className="text-sm font-semibold text-muted uppercase tracking-wide mb-3">
          Contribute
        </h3>
        <p className="text-sm text-muted mb-4">
          Share your subscription data anonymously to help the community discover better deals
        </p>
        <button className="w-full px-4 py-3 bg-accent hover:bg-accent/90 text-white font-medium rounded-lg transition-colors">
          Share Anonymously
        </button>
      </div>
    </div>
  )
}
