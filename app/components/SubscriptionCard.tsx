'use client'

import { Calendar, DollarSign, X } from 'lucide-react'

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

interface SubscriptionCardProps {
  subscription: Subscription
  onCancel: (id: string) => void
}

export function SubscriptionCard({ subscription, onCancel }: SubscriptionCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <div className="bg-surface rounded-lg p-4 border border-white/10 hover:border-accent/30 transition-colors">
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className="w-12 h-12 rounded-lg bg-bg flex items-center justify-center text-2xl flex-shrink-0">
          {subscription.icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <h4 className="font-semibold text-fg truncate">
                {subscription.name}
              </h4>
              <p className="text-sm text-muted truncate">
                {subscription.provider}
              </p>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="font-semibold text-fg">
                ${subscription.cost}
              </div>
              <div className="text-xs text-muted">/month</div>
            </div>
          </div>

          {/* Details */}
          <div className="flex items-center gap-4 text-sm text-muted mb-3">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>Next: {formatDate(subscription.nextBilling)}</span>
            </div>
          </div>

          {/* Actions */}
          {subscription.status === 'active' ? (
            <button
              onClick={() => onCancel(subscription.id)}
              className="w-full px-4 py-2 bg-danger/10 hover:bg-danger/20 text-danger rounded-lg text-sm font-medium transition-colors"
            >
              Cancel Subscription
            </button>
          ) : (
            <div className="px-4 py-2 bg-muted/10 text-muted rounded-lg text-sm text-center">
              Cancelled
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
