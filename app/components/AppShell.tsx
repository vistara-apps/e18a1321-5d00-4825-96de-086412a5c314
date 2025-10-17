'use client'

import { type ReactNode } from 'react'
import { CreditCard, TrendingUp, Users } from 'lucide-react'

interface AppShellProps {
  children: ReactNode
  activeTab: 'subscriptions' | 'analytics' | 'community'
  onTabChange: (tab: 'subscriptions' | 'analytics' | 'community') => void
}

export function AppShell({ children, activeTab, onTabChange }: AppShellProps) {
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold">SubTracker</h1>
            </div>
            <button className="w-10 h-10 rounded-lg bg-surface hover:bg-white/5 transition-colors flex items-center justify-center">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-6">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-3 gap-2 py-3">
            <button
              onClick={() => onTabChange('subscriptions')}
              className={`flex flex-col items-center gap-1 py-2 px-4 rounded-lg transition-colors ${
                activeTab === 'subscriptions'
                  ? 'bg-accent/10 text-accent'
                  : 'text-muted hover:text-fg'
              }`}
            >
              <CreditCard className="w-5 h-5" />
              <span className="text-xs font-medium">Manage</span>
            </button>
            <button
              onClick={() => onTabChange('analytics')}
              className={`flex flex-col items-center gap-1 py-2 px-4 rounded-lg transition-colors ${
                activeTab === 'analytics'
                  ? 'bg-accent/10 text-accent'
                  : 'text-muted hover:text-fg'
              }`}
            >
              <TrendingUp className="w-5 h-5" />
              <span className="text-xs font-medium">Analytics</span>
            </button>
            <button
              onClick={() => onTabChange('community')}
              className={`flex flex-col items-center gap-1 py-2 px-4 rounded-lg transition-colors ${
                activeTab === 'community'
                  ? 'bg-accent/10 text-accent'
                  : 'text-muted hover:text-fg'
              }`}
            >
              <Users className="w-5 h-5" />
              <span className="text-xs font-medium">Community</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  )
}
