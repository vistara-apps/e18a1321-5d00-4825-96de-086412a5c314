'use client'

import { useEffect, useState } from 'react'
import { AppShell } from './components/AppShell'
import { ConnectWalletButton } from './components/ConnectWalletButton'
import { SubscriptionList } from './components/SubscriptionList'
import { SpendingOverview } from './components/SpendingOverview'
import { CommunityInsights } from './components/CommunityInsights'

export default function Home() {
  const [isConnected, setIsConnected] = useState(false)
  const [activeTab, setActiveTab] = useState<'subscriptions' | 'analytics' | 'community'>('subscriptions')

  useEffect(() => {
    // Signal to Farcaster that the frame is ready
    if (typeof window !== 'undefined') {
      window.parent?.postMessage({ type: 'frame-ready' }, '*')
    }
  }, [])

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      {!isConnected ? (
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-6">
          <div className="text-center max-w-md">
            <div className="mb-8">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-surface flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-accent"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h1 className="text-3xl font-bold mb-4">
                Welcome to SubTracker
              </h1>
              <p className="text-muted text-lg mb-8">
                Discover, manage, and cancel subscriptions with Web3 privacy
              </p>
            </div>
            <ConnectWalletButton onConnect={() => setIsConnected(true)} />
            <p className="text-sm text-muted mt-6">
              Connect your Base wallet to start tracking your subscriptions
            </p>
          </div>
        </div>
      ) : (
        <div className="pb-24">
          {activeTab === 'subscriptions' && <SubscriptionList />}
          {activeTab === 'analytics' && <SpendingOverview />}
          {activeTab === 'community' && <CommunityInsights />}
        </div>
      )}
    </AppShell>
  )
}
