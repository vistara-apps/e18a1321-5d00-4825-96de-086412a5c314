# SubTracker - Base Mini App

Reclaim control of your subscriptions with Web3 privacy.

## Features

- 🔍 **Automated Discovery**: Scan connected wallets for recurring payments
- ✂️ **Easy Cancellation**: One-click subscription management
- 📊 **Private Analytics**: Onchain spending insights with privacy
- 👥 **Community Insights**: Discover deals and compare costs

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```bash
cp .env.local.example .env.local
```

3. Add your OnchainKit API key to `.env.local`

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (L2)
- **Wallet**: OnchainKit
- **Styling**: Tailwind CSS
- **Theme**: Coinbase (Dark Navy)

## Base Mini App Integration

This app is built as a Farcaster Mini App using:
- `@coinbase/onchainkit` for wallet and identity
- `@farcaster/miniapp-sdk` for Farcaster integration
- Base network for gasless transactions

## Deployment

Deploy to Vercel or any Next.js-compatible platform:

```bash
npm run build
npm start
```

## License

MIT
