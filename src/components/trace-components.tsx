'use client';

import type { TransferRecord, AIProvenanceAnalysis } from '@/types';
import { cn, formatDate, getRiskColor, getRiskBg, getStatusColor, getRoleColor } from '@/lib/utils';

// --- Supply Chain Timeline ---

interface TimelineProps {
  transfers: TransferRecord[];
  compact?: boolean;
}

export function SupplyChainTimeline({ transfers, compact = false }: TimelineProps) {
  if (transfers.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 text-sm">
        No transfer records available
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gray-700" />

      <div className="space-y-0">
        {transfers.map((transfer, index) => (
          <div key={transfer.id} className="relative flex gap-4 pb-6 last:pb-0">
            {/* Node */}
            <div className="relative z-10 flex-shrink-0">
              <div className={cn(
                'w-10 h-10 rounded-full border-2 flex items-center justify-center text-xs font-mono font-bold',
                index === 0
                  ? 'bg-purple-500/20 border-purple-400 text-purple-300'
                  : index === transfers.length - 1
                    ? 'bg-brand-500/20 border-brand-400 text-brand-300'
                    : 'bg-gray-800 border-gray-600 text-gray-400'
              )}>
                {index + 1}
              </div>
            </div>

            {/* Content */}
            <div className={cn('flex-1', compact ? 'pt-2' : 'pt-1')}>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-medium text-white">{transfer.from}</span>
                <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
                <span className="text-sm font-medium text-white">{transfer.to}</span>
              </div>

              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className={cn('text-xs px-2 py-0.5 rounded-full border', getRoleColor(transfer.toRole))}>
                  {transfer.toRole}
                </span>
                <span className="text-xs text-gray-500">{transfer.location}</span>
              </div>

              {!compact && (
                <>
                  <p className="text-xs text-gray-400 mt-1">{transfer.notes}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-gray-600">{formatDate(transfer.timestamp)}</span>
                    {transfer.txHash && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-300 border border-brand-500/20 font-mono">
                        {transfer.txHash}
                      </span>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- Authenticity Badge ---

interface AuthenticityBadgeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
}

export function AuthenticityBadge({ score, size = 'md' }: AuthenticityBadgeProps) {
  const sizeClasses = { sm: 'w-14 h-14 text-xs', md: 'w-20 h-20 text-sm', lg: 'w-28 h-28 text-lg' };
  const percentage = Math.round(score * 100);

  const color = percentage >= 90 ? 'from-emerald-500 to-green-600'
    : percentage >= 70 ? 'from-green-500 to-teal-600'
    : percentage >= 50 ? 'from-yellow-500 to-amber-600'
    : 'from-red-500 to-red-700';

  return (
    <div className="flex flex-col items-center gap-2">
      <div className={cn(
        'rounded-full bg-gradient-to-br flex items-center justify-center font-mono font-bold text-white',
        color,
        sizeClasses[size]
      )}>
        {percentage}%
      </div>
      <span className="text-xs text-gray-500">
        {percentage >= 90 ? 'Verified Authentic' : percentage >= 70 ? 'Likely Authentic' : 'Needs Verification'}
      </span>
    </div>
  );
}

// --- Risk Analysis Panel ---

interface RiskPanelProps {
  analysis: AIProvenanceAnalysis;
}

export function RiskPanel({ analysis }: RiskPanelProps) {
  return (
    <div className="bg-surface-100/50 rounded-2xl border border-gray-800/50 p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-medium text-white flex items-center gap-2">
          <span className={cn('w-2 h-2 rounded-full', getRiskBg(analysis.riskLevel))} />
          AI Risk Analysis
        </h4>
        <span className={cn('text-xs font-mono font-bold', getRiskColor(analysis.riskLevel))}>
          {analysis.riskLevel.toUpperCase()} · {analysis.riskScore}/100
        </span>
      </div>

      {/* Risk bar */}
      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all duration-700', getRiskBg(analysis.riskLevel))}
          style={{ width: `${analysis.riskScore}%` }}
        />
      </div>

      {/* Anomalies */}
      {analysis.anomalies.length > 0 && (
        <div className="space-y-2">
          <span className="text-xs text-gray-400">Anomalies Detected</span>
          {analysis.anomalies.map((anomaly, i) => (
            <div key={i} className="flex items-start gap-2 p-2 rounded-lg bg-gray-800/50">
              <span className={cn(
                'text-xs px-1.5 py-0.5 rounded shrink-0 mt-0.5 border',
                anomaly.severity === 'high' ? 'text-red-400 bg-red-400/10 border-red-400/20' :
                anomaly.severity === 'medium' ? 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20' :
                'text-gray-400 bg-gray-400/10 border-gray-400/20'
              )}>
                {anomaly.type}
              </span>
              <span className="text-xs text-gray-400">{anomaly.description}</span>
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-gray-400 leading-relaxed">{analysis.summary}</p>

      {analysis.recommendations.length > 0 && (
        <div className="space-y-1">
          <span className="text-xs text-gray-500">Recommendations</span>
          {analysis.recommendations.map((rec, i) => (
            <div key={i} className="text-xs text-gray-400 flex items-start gap-1.5">
              <span className="text-brand-400 mt-0.5">→</span>
              {rec}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// --- Status Badge ---

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={cn('text-xs px-2.5 py-1 rounded-full border font-medium', getStatusColor(status))}>
      {status.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase())}
    </span>
  );
}
