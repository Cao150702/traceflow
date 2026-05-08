import { NextResponse } from 'next/server';
import { MOCK_PRODUCTS, MOCK_TRANSFERS, MOCK_AI_ANALYSIS, ruleBasedRiskCheck } from '@/lib/mock-data';
import { VerifyProductSchema } from '@/lib/openai';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = VerifyProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input', details: parsed.error.flatten() }, { status: 400 });
    }

    const { productId } = parsed.data;
    const product = MOCK_PRODUCTS.find(p => p.id === productId);

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const transfers = MOCK_TRANSFERS[productId] ?? [];
    const cachedAI = MOCK_AI_ANALYSIS[productId];
    const ruleBased = ruleBasedRiskCheck(product, transfers);

    // Use cached AI analysis if available, otherwise use rule-based
    const aiAnalysis = cachedAI ?? ruleBased;

    return NextResponse.json({
      isAuthentic: aiAnalysis.riskScore < 50,
      confidence: 1 - aiAnalysis.riskScore / 100,
      riskFactors: aiAnalysis.anomalies.map(a => a.description),
      timeline: transfers,
      product,
      aiAnalysis,
    });
  } catch (error) {
    console.error('Verification error:', error);
    return NextResponse.json({ error: 'Verification failed' }, { status: 500 });
  }
}
