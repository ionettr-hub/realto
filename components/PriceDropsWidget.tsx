import React from 'react';
import { PriceDropAlert } from '../types';
import { Card, CardContent, CardHeader, CardTitle, Badge } from './ui/UIComponents';

interface PriceDropsWidgetProps {
  alerts: PriceDropAlert[];
  loading: boolean;
}

export const PriceDropsWidget: React.FC<PriceDropsWidgetProps> = ({ alerts, loading }) => {
  if (loading) return <Card className="h-full animate-pulse"><CardHeader><div className="h-6 w-32 bg-slate-200 rounded"></div></CardHeader><CardContent><div className="h-40 bg-slate-100 rounded"></div></CardContent></Card>;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Significant Price Drops</CardTitle>
        <p className="text-xs text-slate-500">Properties with >5% reduction in last 7 days</p>
      </CardHeader>
      <CardContent className="p-0 overflow-y-auto max-h-96">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100 sticky top-0">
            <tr>
              <th className="px-6 py-3">Property</th>
              <th className="px-6 py-3">Old Price</th>
              <th className="px-6 py-3">New Price</th>
              <th className="px-6 py-3 text-right">Drop</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {alerts.length === 0 ? (
                <tr><td colSpan={4} className="px-6 py-4 text-center text-slate-400">No significant drops recently.</td></tr>
            ) : (
                alerts.map((alert) => (
                <tr key={alert.listingId} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                    <div className="font-medium text-slate-900">{alert.address}</div>
                    <div className="text-xs text-slate-500">{alert.neighborhood}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-400 line-through">
                    ${(alert.originalPrice / 1000).toFixed(0)}k
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-900">
                    ${(alert.currentPrice / 1000).toFixed(0)}k
                    </td>
                    <td className="px-6 py-4 text-right">
                    <Badge variant="error">-{alert.dropPercentage}%</Badge>
                    <div className="text-[10px] text-slate-400 mt-1">{alert.daysSinceDrop} days ago</div>
                    </td>
                </tr>
                ))
            )}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
};