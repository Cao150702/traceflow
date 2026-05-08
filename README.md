# TraceFlow

**Decentralized Product Traceability System**

Digital passports for physical goods with blockchain-verified provenance.

## The Problem

Counterfeit products cost the global economy over $4.5 trillion annually. Current supply chains lack transparency:

- No way to verify product origin
- Transfer records are easily falsified
- Consumers have zero visibility into the supply chain
- Counterfeit detection is reactive, not preventive

## The Solution

TraceFlow gives every product a **digital passport** — an immutable, blockchain-verified record of its entire journey:

- 🏷️ **Product Registration** — Unique ID + QR code + optional NFT passport
- 🔗 **Transfer Tracking** — Every handoff recorded on-chain
- 🔍 **QR Verification** — Scan to see full supply chain timeline
- 🤖 **AI Anomaly Detection** — Rule-based + AI analysis for risk scoring
- ✅ **Authenticity Scoring** — Confidence score based on data completeness and consistency

## Architecture

```
┌──────────────────────────────────────────────┐
│                 Frontend                     │
│          Next.js 14 + Tailwind CSS           │
├──────────────────────────────────────────────┤
│                 API Layer                    │
│  ┌──────────┬──────────┬────────┬────────┐  │
│  │ Register │ Transfer │ Verify │ QRCode │  │
│  └──────────┴──────────┴────────┴────────┘  │
├──────────────────────────────────────────────┤
│              Services                        │
│  ┌──────────┐  ┌───────────┐  ┌──────────┐ │
│  │  ethers  │  │  Rule     │  │ Supabase │ │
│  │ Polygon  │  │  Engine   │  │ Database │ │
│  └──────────┘  └───────────┘  └──────────┘ │
└──────────────────────────────────────────────┘
```

## Supply Chain Flow

```
Manufacturer → Distributor → Retailer → Consumer
      │              │            │          │
      └──────────────┴────────────┴──────────┘
                    Polygon
              (immutable ledger)
```

Each transfer generates:
- Timestamp + location
- Sender/recipient with role verification
- On-chain transaction hash
- Optional notes

## AI Risk Analysis

### Rule-Based Pre-Screening (Instant)

Checks for:
1. **Missing transfers** — No supply chain records
2. **Missing NFT** — No digital passport issued
3. **Incomplete on-chain proof** — Some transfers lack blockchain verification
4. **Role sequence anomalies** — Unexpected parties in the chain
5. **Timeline anomalies** — Suspiciously fast transfers across geographies

### AI Deep Analysis (GPT-4o-mini)

Analyzes:
1. **Geographic anomalies** — Unusual transit routes
2. **Time anomalies** — Suspicious timing patterns
3. **Role anomalies** — Unexpected chain participants
4. **Consistency check** — Do records tell a coherent story?

### Risk Scoring

| Anomaly | Score Impact |
|---------|-------------|
| No transfers | +40 |
| No NFT | +15 |
| Missing on-chain proofs | +20 |
| Non-manufacturer origin | +25 |
| Same-day cross-country | +30 |

Risk levels: `low` (0-15) → `medium` (16-40) → `high` (41-70) → `critical` (71-100)

## Pages

- **Home** — Product overview, featured trace, how it works
- **Product Detail** — Full timeline, risk analysis, authenticity badge
- **Scan & Verify** — Enter product ID or scan QR for instant verification
- **Verification Browse** — All products with verification status

## Use Cases

- **Campus Merchandise** — Limited edition items with provable origin
- **Specialty Coffee** — Bean-to-cup traceability from farm to cup
- **Electronics** — SDR devices, phones, laptops with anti-counterfeit
- **Collectibles** — Figures, art, and limited editions with NFT passports
- **Second-hand Markets** — Verify ownership chain and authenticity

## Tech Stack

- **Frontend**: Next.js 14 (App Router), Tailwind CSS
- **Backend**: Next.js API Routes, Supabase
- **AI**: OpenAI GPT-4o-mini, rule-based engine
- **Web3**: ethers.js, Polygon
- **QR**: qrcode.react

## License

MIT
