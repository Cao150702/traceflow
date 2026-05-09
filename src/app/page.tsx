import { Navbar, ProductCard } from '@/components/ui-components';
import { MOCK_PRODUCTS } from '@/lib/mock-data';
import { AuthenticityBadge, SupplyChainTimeline } from '@/components/trace-components';
import { MOCK_TRANSFERS } from '@/lib/mock-data';
import Link from 'next/link';

export default function HomePage() {
  const featured = MOCK_PRODUCTS[0];
  const featuredTransfers = MOCK_TRANSFERS[featured.id] ?? [];

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-xs mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
            Blockchain Verified · QR Tracked · AI Protected
          </div>
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-4">
            <span className="text-white">Every Product.</span>
            <br />
            <span className="gradient-text">Traced.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            Give every physical product a digital passport. Track its journey from
            manufacturer to consumer with blockchain-verified provenance.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/scan"
              className="px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-medium transition-all hover:shadow-lg hover:shadow-brand-500/20"
            >
              Scan QR Code
            </Link>
            <Link
              href="/verify"
              className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl font-medium transition-all border border-gray-700"
            >
              Verify Product
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 px-4 border-y border-gray-800/50">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Products Registered', value: '4,291' },
            { label: 'Transfers Tracked', value: '18,732' },
            { label: 'Fakes Detected', value: '847' },
            { label: 'Avg Verification', value: '94%' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-white font-mono">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl font-semibold text-white text-center mb-10">How It Works</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { step: '01', title: 'Register', desc: 'Product gets a unique ID after invoice, receipt, or order proof reaches the AI confidence threshold.' },
              { step: '02', title: 'Track', desc: 'Every transfer — manufacturing, shipping, retail — is recorded on the immutable ledger.' },
              { step: '03', title: 'Verify', desc: 'Scan the QR code to see the full journey, AI risk analysis, and authenticity score.' },
            ].map(item => (
              <div key={item.step} className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-6">
                <div className="text-3xl font-bold text-brand-500/30 font-mono mb-3">{item.step}</div>
                <h3 className="text-lg font-medium text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Product */}
      <section className="py-16 px-4 bg-surface-100/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl font-semibold text-white mb-8">Featured Trace</h2>
          <div className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-6">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">{featured.category}</span>
                  <span className="text-xs text-gray-500 font-mono">{featured.id}</span>
                </div>
                <h3 className="text-xl font-medium text-white mb-1">{featured.name}</h3>
                <p className="text-sm text-gray-400 mb-4">{featured.description}</p>
                <div className="flex items-center gap-4">
                  <AuthenticityBadge score={featured.authenticityScore} size="sm" />
                  <Link href={`/products/${featured.id}`} className="text-sm text-brand-400 hover:text-brand-300">
                    View full trace →
                  </Link>
                </div>
              </div>
              <div className="flex-1 w-full">
                <SupplyChainTimeline transfers={featuredTransfers} compact />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Products */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl font-semibold text-white mb-8">Traced Products</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4">
            {MOCK_PRODUCTS.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
              <span className="text-white font-bold text-xs">T</span>
            </div>
            <span className="text-sm text-gray-400">TraceFlow</span>
          </div>
          <p className="text-xs text-gray-600">Decentralized Product Traceability · Polygon · Open Source</p>
        </div>
      </footer>
    </div>
  );
}
