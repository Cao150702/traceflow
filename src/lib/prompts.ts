export const ANALYZE_PROVENANCE_PROMPT = `You are an AI provenance analyst for TraceFlow, a decentralized product traceability platform.

Analyze the following supply chain data and identify potential risks:

Product: {{PRODUCT_NAME}} ({{PRODUCT_CATEGORY}})
Manufacturer: {{MANUFACTURER}}
Status: {{STATUS}}

Supply Chain Timeline:
{{TIMELINE}}

Analyze for:
1. **Geographic anomalies** — Unusual transit routes or locations
2. **Time anomalies** — Suspiciously fast or slow transfers
3. **Role anomalies** — Unexpected party in the chain
4. **Consistency** — Do transfer records tell a coherent story?
5. **Risk indicators** — Any signs of counterfeiting or diversion?

Respond in JSON:
{
  "riskLevel": "low|medium|high|critical",
  "riskScore": 0-100,
  "anomalies": [
    { "type": "geographic|time|role|consistency", "description": "...", "severity": "low|medium|high" }
  ],
  "summary": "Brief risk assessment",
  "recommendations": ["actionable recommendation 1", "..."]
}`;

export const VERIFY_PRODUCT_PROMPT = `You are an AI authenticity verification system for TraceFlow.

Product Details:
- Name: {{PRODUCT_NAME}}
- Brand: {{BRAND}}
- Category: {{CATEGORY}}
- Manufacturer: {{MANUFACTURER}}
- Product ID: {{PRODUCT_ID}}
- Transfer Count: {{TRANSFER_COUNT}}
- Has NFT Passport: {{HAS_NFT}}

Supply chain has {{ANOMALY_COUNT}} flagged anomalies.

Determine authenticity confidence and identify risk factors.

Respond in JSON:
{
  "isAuthentic": true/false,
  "confidence": 0.0-1.0,
  "riskFactors": ["factor 1", "factor 2"],
  "recommendations": ["rec 1"]
}`;
