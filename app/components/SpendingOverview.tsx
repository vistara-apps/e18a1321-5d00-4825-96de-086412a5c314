'use client'

import { TrendingDown, TrendingUp } from 'lucide-react'

export function SpendingOverview() {
  const categories = [
    { name: 'Entertainment', amount: 25.98, percentage: 30, color: '#0052ff' },
    { name: 'Productivity', amount: 58.99, percentage: 68, color: '#05c46b' },
    { name: 'Other', amount: 2.00, percentage: 2, color: '#ffa502' },
  ]

  const totalSpend = categories.reduce((sum, cat) => sum + cat.amount, 0)

  return (
    <div className="space-y-6">
      {/* Total Spend Card */}
      <div className="bg-surface rounded-lg p-6 border border-white/10">
        <h2 className="text-sm font-semibold text-muted uppercase tracking-wide mb-4">
          Monthly Spending
        </h2>
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-4xl font-bold text-fg">
            ${totalSpend.toFixed(2)}
          </span>
          <span className="text-muted">/month</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <TrendingDown className="w-4 h-4 text-success" />
          <span className="text-success">12% less than last month</span>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="bg-surface rounded-lg p-6 border border-white/10">
        <h3 className="text-sm font-semibold text-muted uppercase tracking-wide mb-4">
          By Category
        </h3>
        <div className="space-y-4">
          {categories.map((category) => (
            <div key={category.name}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-fg">
                  {category.name}
                </span>
                <span className="text-sm font-semibold text-fg">
                  ${category.amount.toFixed(2)}
                </span>
              </div>
              <div className="h-2 bg-bg rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${category.percentage}%`,
                    backgroundColor: category.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Insights */}
      <div className="bg-surface rounded-lg p-6 border border-white/10">
        <h3 className="text-sm font-semibold text-muted uppercase tracking-wide mb-4">
          Insights
        </h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 bg-success/10 rounded-lg">
            <TrendingDown className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-fg mb-1">
                Great savings!
              </p>
              <p className="text-xs text-muted">
                You've saved $15.99 by canceling unused subscriptions this month
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-accent/10 rounded-lg">
            <TrendingUp className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-fg mb-1">
                Upcoming renewal
              </p>
              <p className="text-xs text-muted">
                Spotify Premium renews in 3 days for $9.99
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
