'use client';

import { useState } from 'react';
import { Navbar } from '@/components/ui-components';
import { MOCK_PRODUCTS, MOCK_TRANSFERS, MOCK_AI_ANALYSIS, ruleBasedRiskCheck } from '@/lib/mock-data';
import { AuthenticityBadge, RiskPanel, SupplyChainTimeline } from '@/components/trace-components';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function ScanPage() {
  const [productId, setProductId] = useState('');
  const [result, setResult] = useState<typeof MOCK_PRODUCTS[0] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [scanned, setScanned] = useState(false);

  const handleScan = async (id?: string) => {
    const target = id ?? productId.trim();
    if (!target) return;
    setLoading(true);
    setError('');
    setScanned(true);

    // Simulate scan delay
    await new Promise(r => setTimeout(r, 800));

    const product = MOCK_PRODUCTS.find(p => p.id.toLowerCase() === target.toLowerCase());
    if (!product) {
      setError('Product not found. Please check the ID and try again.');
      setResult(null);
    } else {
      setResult(product);
    }
    setLoading(false);
  };

  const handleClear = () => {
    setProductId('');
    setResult(null);
    setError('');
    setScanned(false);
  };

  const transfers = result ? (MOCK_TRANSFERS[result.id] ?? []) : [];
  const aiAnalysis = result ? (MOCK_AI_ANALYSIS[result.id] ?? ruleBasedRiskCheck(result, transfers)) : null;

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <div className="pt-32 pb-16 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Scan & Verify</h1>
            <p className="text-gray-400">Enter a product ID or scan a QR code to verify authenticity</p>
          </div>

          {/* Search */}
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleScan()}
              placeholder="Enter Product ID (e.g., TF-M3X7K2-QW9ERT)"
              className="flex-1 bg-surface-100/50 border border-gray-800/50 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-500/50"
            />
            <button
              onClick={() => handleScan()}
              disabled={loading}
              className={cn(
                'px-6 py-3 rounded-xl text-sm font-medium transition-all',
                loading
                  ? 'bg-gray-700 text-gray-400'
                  : 'bg-brand-600 hover:bg-brand-500 text-white'
              )}
            >
              {loading ? 'Scanning...' : 'Verify'}
            </button>
            {scanned && (
              <button
                onClick={handleClear}
                className="px-4 py-3 rounded-xl text-sm text-gray-400 bg-gray-800 hover:bg-gray-700 transition-all"
              >
                Clear
              </button>
            )}
          </div>

          {/* Quick test buttons */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {MOCK_PRODUCTS.map(p => (
              <button
                key={p.id}
                onClick={() => { setProductId(p.id); handleScan(p.id); }}
                className="text-xs px-3 py-1.5 rounded-lg bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white transition-all"
              >
                {p.name.slice(0, 25)}...
              </button>
            ))}
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-6 text-sm text-red-400">
              {error}
            </div>
          )}

          {/* Result */}
          {result && aiAnalysis && (
            <div className="space-y-6 animate-fade-in">
              {/* Product Info */}
              <div className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-6">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h2 className="text-lg font-medium text-white">{result.name}</h2>
                    <p className="text-xs text-gray-500">{result.brand} · {result.category}</p>
                  </div>
                  <AuthenticityBadge score={result.authenticityScore} size="sm" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 font-mono">{result.id}</span>
                  {result.nftTokenId && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
                      NFT #{result.nftTokenId}
                    </span>
                  )}
                </div>
              </div>

              {/* Risk Analysis */}
              <RiskPanel analysis={aiAnalysis} />

              {/* Timeline */}
              <div className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-6">
                <h3 className="text-sm font-medium text-white mb-4">Supply Chain Journey</h3>
                <SupplyChainTimeline transfers={transfers} />
              </div>

              <Link
                href={`/products/${result.id}`}
                className="block text-center text-sm text-brand-400 hover:text-brand-300"
              >
                View full product details →
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
