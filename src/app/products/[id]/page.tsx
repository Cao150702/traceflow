import { Navbar } from '@/components/ui-components';
import { MOCK_PRODUCTS, MOCK_TRANSFERS, MOCK_AI_ANALYSIS, ruleBasedRiskCheck } from '@/lib/mock-data';
import { AuthenticityBadge, RiskPanel, SupplyChainTimeline, StatusBadge } from '@/components/trace-components';
import { cn, formatDate, getRoleColor } from '@/lib/utils';
import { notFound } from 'next/navigation';
import Link from 'next/link';

interface ProductPageProps {
  params: { id: string };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = MOCK_PRODUCTS.find(p => p.id === params.id);
  if (!product) notFound();

  const transfers = MOCK_TRANSFERS[params.id] ?? [];
  const cachedAI = MOCK_AI_ANALYSIS[params.id];
  const aiAnalysis = cachedAI ?? ruleBasedRiskCheck(product, transfers);

  const onchainCount = transfers.filter(t => t.txHash).length;
  const totalLocations = new Set(transfers.map(t => t.location)).size;

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/verify" className="hover:text-white transition-colors">Products</Link>
            <span>/</span>
            <span className="text-gray-300">{product.name}</span>
          </div>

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
                <div className="flex items-center gap-4 text-xs text-gray-500 flex-wrap">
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

          {/* Quick Stats */}
          <div className="grid grid-cols-4 gap-3 mb-6">
            {[
              { label: 'Transfers', value: transfers.length, color: 'text-white' },
              { label: 'On-chain', value: `${onchainCount}/${transfers.length}`, color: onchainCount === transfers.length ? 'text-emerald-400' : 'text-yellow-400' },
              { label: 'Locations', value: totalLocations, color: 'text-brand-400' },
              { label: 'Risk Level', value: aiAnalysis.riskLevel.toUpperCase(), color: aiAnalysis.riskLevel === 'low' ? 'text-emerald-400' : aiAnalysis.riskLevel === 'medium' ? 'text-yellow-400' : 'text-red-400' },
            ].map(s => (
              <div key={s.label} className="bg-surface-100/50 rounded-xl border border-gray-800/50 p-3 text-center">
                <div className={cn('text-lg font-bold font-mono', s.color)}>{s.value}</div>
                <div className="text-xs text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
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
                  { label: 'On-chain Ratio', value: `${onchainCount}/${transfers.length}` },
                  { label: 'Chain Completion', value: transfers.length > 0 && transfers[transfers.length - 1].toRole === 'consumer' ? 'Complete' : 'In Progress' },
                ].map(item => (
                  <div key={item.label} className="flex justify-between text-xs">
                    <span className="text-gray-500">{item.label}</span>
                    <span className="text-gray-300">{item.value}</span>
                  </div>
                ))}
              </div>

              {/* Transfer Roles */}
              {transfers.length > 0 && (
                <div className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-5">
                  <h3 className="text-sm font-medium text-white mb-3">Chain Participants</h3>
                  <div className="space-y-2">
                    {Array.from(new Set(transfers.flatMap(t => [t.from, t.to]))).map((name, i) => {
                      const transfer = transfers.find(t => t.from === name || t.to === name);
                      const role = transfer?.from === name ? transfer.fromRole : transfer?.toRole;
                      return (
                        <div key={name} className="flex items-center justify-between text-xs">
                          <span className="text-gray-300">{name}</span>
                          <span className={cn('px-1.5 py-0.5 rounded border', getRoleColor(role ?? 'manufacturer'))}>
                            {role}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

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
