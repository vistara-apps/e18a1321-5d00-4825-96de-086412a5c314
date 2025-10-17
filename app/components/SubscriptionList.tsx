'use client'

import { useState } from 'react'
import { SubscriptionCard } from './SubscriptionCard'

interface Subscription {
  id: string
  name: string
  provider: string
  cost: number
  currency: string
  nextBilling: string
  status: 'active' | 'inactive'
  icon: string
}

const mockSubscriptions: Subscription[] = [
  {
    id: '1',
    name: 'Netflix',
    provider: 'Netflix Inc.',
    cost: 15.99,
    currency: 'USD',
    nextBilling: '2024-02-15',
    status: 'active',
    icon: '🎬',
  },
  {
    id: '2',
    name: 'Spotify Premium',
    provider: 'Spotify AB',
    cost: 9.99,
    currency: 'USD',
    nextBilling: '2024-02-10',
    status: 'active',
    icon: '🎵',
  },
  {
    id: '3',
    name: 'GitHub Pro',
    provider: 'GitHub Inc.',
    cost: 4.00,
    currency: 'USD',
    nextBilling: '2024-02-20',
    status: 'active',
    icon: '💻',
  },
  {
    id: '4',
    name: 'Adobe Creative Cloud',
    provider: 'Adobe Inc.',
    cost: 54.99,
    currency: 'USD',
    nextBilling: '2024-02-25',
    status: 'active',
    icon: '🎨',
  },
]

export function SubscriptionList() {
  const [subscriptions, setSubscriptions] = useState(mockSubscriptions)

  const totalMonthly = subscriptions
    .filter(sub => sub.status === 'active')
    .reduce((sum, sub) => sum + sub.cost, 0)

  const handleCancel = (id: string) => {
    setSubscriptions(prev =>
      prev.map(sub =>
        sub.id === id ? { ...sub, status: 'inactive' as const } : sub
      )
    )
  }

  return (
    <div className="space-y-6">
      {/* Overview Card */}
      <div className="bg-surface rounded-lg p-6 border border-white/10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Monthly Overview</h2>
          <span className="text-xs text-muted">
            {subscriptions.filter(s => s.status === 'active').length} active
          </span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold text-accent">
            ${totalMonthly.toFixed(2)}
          </span>
          <span className="text-muted">/month</span>
        </div>
      </div>

      {/* Subscriptions List */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-muted uppercase tracking-wide">
          Active Subscriptions
        </h3>
        {subscriptions
          .filter(sub => sub.status === 'active')
          .map(subscription => (
            <SubscriptionCard
              key={subscription.id}
              subscription={subscription}
              onCancel={handleCancel}
            />
          ))}
      </div>

      {subscriptions.some(sub => sub.status === 'inactive') && (
        <div className="space-y-4 pt-6 border-t border-white/10">
          <h3 className="text-sm font-semibold text-muted uppercase tracking-wide">
            Cancelled
          </h3>
          {subscriptions
            .filter(sub => sub.status === 'inactive')
            .map(subscription => (
              <SubscriptionCard
                key={subscription.id}
                subscription={subscription}
                onCancel={handleCancel}
              />
            ))}
        </div>
      )}
    </div>
  )
}
