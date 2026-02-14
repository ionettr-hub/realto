import React from 'react';
import { HotMarket } from '../types';
import { Card, CardContent, CardHeader, CardTitle, Badge } from './ui/UIComponents';

interface HotMarketsProps {
  markets: HotMarket[];
  loading: boolean;
}

export const HotMarkets: React.FC<HotMarketsProps> = ({ markets, loading }) => {
  if (loading) return <Card className="h-96 animate-pulse" />;

  // Sort by velocity score descending
  const sortedMarkets = [...markets].sort((a, b) => b.velocityScore - a.velocityScore);

  const getHeatColor = (score: number) => {
    if (score >= 90) return 'bg-red-500 text-white';
    if (score >= 70) return 'bg-orange-500 text-white';
    if (score >= 50) return 'bg-yellow-500 text-white';
    return 'bg-blue-500 text-white';
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Hot Markets (Absorption Velocity)</CardTitle>
        <p className="text-xs text-slate-500">Ranked by Pending-to-Active Ratio</p>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
              <tr>
                <th className="px-4 py-3">Zip / Area</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3 text-center">Absorption</th>
                <th className="px-4 py-3 text-right">Velocity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sortedMarkets.map((market) => (
                <tr key={market.zipCode} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900">{market.neighborhood}</div>
                    <div className="text-xs text-slate-500">{market.zipCode}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    ${(market.medianPrice / 1000).toFixed(0)}k
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="inline-block px-2 py-1 rounded bg-slate-100 text-slate-700 text-xs font-medium">
                      {market.absorptionRate.toFixed(1)}%
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                        <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                                className={`h-full ${getHeatColor(market.velocityScore).split(' ')[0]}`} 
                                style={{ width: `${market.velocityScore}%` }}
                            />
                        </div>
                        <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${getHeatColor(market.velocityScore)}`}>
                            {market.velocityScore}
                        </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};