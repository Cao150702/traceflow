import { Navbar } from '@/components/ui-components';
import { MOCK_PRODUCTS, MOCK_TRANSFERS, MOCK_AI_ANALYSIS, ruleBasedRiskCheck } from '@/lib/mock-data';
import { AuthenticityBadge, RiskPanel, SupplyChainTimeline, StatusBadge } from '@/components/trace-components';
import { cn, formatDate } from '@/lib/utils';
import { notFound } from 'next/navigation';

interface ProductPageProps {
  params: { id: string };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = MOCK_PRODUCTS.find(p => p.id === params.id);
  if (!product) notFound();

  const transfers = MOCK_TRANSFERS[params.id] ?? [];
  const cachedAI = MOCK_AI_ANALYSIS[params.id];
  const aiAnalysis = cachedAI ?? ruleBasedRiskCheck(product, transfers);

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Product Header */}
          <div className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-8 mb-6">
            <div className="flex flex-col md:flex-row items-start justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <StatusBadge status={product.status} />
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">{product.category}</span>
                  <span className="text-xs text-gray-500">{product.brand}</span>
                </div>
                <h1 className="text-2xl font-bold text-white mb-2">{product.name}</h1>
                <p className="text-sm text-gray-400 mb-3">{product.description}</p>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span>Product ID: <span className="font-mono text-gray-300">{product.id}</span></span>
                  {product.nftTokenId && (
                    <span className="px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
                      NFT Passport #{product.nftTokenId}
                    </span>
                  )}
                </div>
              </div>
              <AuthenticityBadge score={product.authenticityScore} size="lg" />
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Timeline */}
            <div className="lg:col-span-2">
              <div className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-6">
                <h2 className="text-lg font-medium text-white mb-6">Supply Chain Timeline</h2>
                <SupplyChainTimeline transfers={transfers} />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <RiskPanel analysis={aiAnalysis} />

              {/* Product Details */}
              <div className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-5 space-y-3">
                <h3 className="text-sm font-medium text-white">Product Details</h3>
                {[
                  { label: 'Manufacturer', value: product.manufacturer },
                  { label: 'Manufactured', value: formatDate(product.manufacturedAt) },
                  { label: 'Registered', value: formatDate(product.createdAt) },
                  { label: 'Transfers', value: String(transfers.length) },
                  { label: 'On-chain', value: `${transfers.filter(t => t.txHash).length}/${transfers.length}` },
                ].map(item => (
                  <div key={item.label} className="flex justify-between text-xs">
                    <span className="text-gray-500">{item.label}</span>
                    <span className="text-gray-300">{item.value}</span>
                  </div>
                ))}
              </div>

              {/* QR Code placeholder */}
              <div className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-5 text-center">
                <div className="w-32 h-32 mx-auto bg-white rounded-xl flex items-center justify-center mb-3">
                  <div className="text-gray-800 text-xs font-mono">[QR Code]</div>
                </div>
                <p className="text-xs text-gray-500">Scan to verify authenticity</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
