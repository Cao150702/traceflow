import { Navbar } from '@/components/ui-components';
import { MOCK_PRODUCTS } from '@/lib/mock-data';
import { StatusBadge, AuthenticityBadge } from '@/components/trace-components';
import { cn, formatDate } from '@/lib/utils';
import Link from 'next/link';

export default function VerifyPage() {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <div className="pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-white mb-2">Product Verification</h1>
            <p className="text-gray-400">Browse all traced products and their verification status</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4">
            {MOCK_PRODUCTS.map(product => {
              const transfers = product.id === 'TF-M3X7K2-QW9ERT' ? 4 : product.id === 'TF-P5K9M4-YU7OPL' ? 2 : 0;
              return (
                <Link key={product.id} href={`/products/${product.id}`}>
                  <div className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-6 hover:border-brand-500/30 transition-all group">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <StatusBadge status={product.status} />
                          <span className="text-xs text-gray-500">{product.category}</span>
                        </div>
                        <h3 className="text-lg font-medium text-white group-hover:text-brand-300 transition-colors">{product.name}</h3>
                        <p className="text-xs text-gray-500 mt-0.5">{product.brand}</p>
                      </div>
                      <AuthenticityBadge score={product.authenticityScore} size="sm" />
                    </div>

                    <p className="text-xs text-gray-400 line-clamp-2 mb-4">{product.description}</p>

                    <div className="grid grid-cols-3 gap-3 text-xs">
                      <div className="bg-gray-800/50 rounded-lg p-2 text-center">
                        <div className="text-gray-300 font-mono">{transfers}</div>
                        <div className="text-gray-600">Transfers</div>
                      </div>
                      <div className="bg-gray-800/50 rounded-lg p-2 text-center">
                        <div className={cn(
                          'font-mono',
                          product.nftTokenId ? 'text-purple-400' : 'text-gray-500'
                        )}>
                          {product.nftTokenId ? 'Yes' : 'No'}
                        </div>
                        <div className="text-gray-600">NFT</div>
                      </div>
                      <div className="bg-gray-800/50 rounded-lg p-2 text-center">
                        <div className="text-gray-300 font-mono">{formatDate(product.createdAt).split(',')[0]}</div>
                        <div className="text-gray-600">Created</div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
