'use client'

interface ConnectWalletButtonProps {
  onConnect: () => void
}

export function ConnectWalletButton({ onConnect }: ConnectWalletButtonProps) {
  const handleConnect = () => {
    // Simulate wallet connection
    setTimeout(() => {
      onConnect()
    }, 500)
  }

  return (
    <button
      onClick={handleConnect}
      className="w-full max-w-sm px-8 py-4 bg-accent hover:bg-accent/90 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
    >
      Connect Wallet
    </button>
  )
}
