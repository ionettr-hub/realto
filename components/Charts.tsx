import React, { useState } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Area,
  AreaChart,
  ComposedChart
} from 'recharts';
import { RealEstateMetric, MacroData } from '../types';
import { Card, CardContent, CardHeader, CardTitle, Select } from './ui/UIComponents';

interface MarketChartsProps {
  reData: RealEstateMetric[];
  macroData: MacroData[];
  loading: boolean;
}

export const PriceTrendChart: React.FC<Pick<MarketChartsProps, 'reData' | 'loading'>> = ({ reData, loading }) => {
  const [range, setRange] = useState('6m');

  if (loading) {
    return (
      <Card className="h-96 animate-pulse">
        <CardHeader>
           <div className="h-6 w-32 bg-slate-200 rounded"></div>
        </CardHeader>
        <CardContent className="flex items-center justify-center h-full">
            <div className="text-slate-400">Loading market data...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Median Sale Price Trend</CardTitle>
        <div className="w-32">
            <Select 
                options={[
                    {value: '6m', label: 'Last 6 Months'},
                    {value: '1y', label: 'Last Year'},
                ]} 
                value={range}
                onChange={(e) => setRange(e.target.value)}
            />
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={reData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis 
                dataKey="month" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 12 }} 
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 12 }}
                tickFormatter={(value) => `$${value/1000}k`}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, 'Median Price']}
              />
              <Area 
                type="monotone" 
                dataKey="medianPrice" 
                stroke="#10b981" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorPrice)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export const InventoryChart: React.FC<Pick<MarketChartsProps, 'reData' | 'loading'>> = ({ reData, loading }) => {
  if (loading) return <Card className="h-96 animate-pulse" />;

  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle>Inventory & DOM</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={reData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
              <YAxis yAxisId="left" orientation="left" stroke="#3b82f6" axisLine={false} tickLine={false} />
              <YAxis yAxisId="right" orientation="right" stroke="#f59e0b" axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Legend />
              <Bar yAxisId="left" dataKey="daysOnMarket" name="Days on Market" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={20} />
              <Line yAxisId="right" type="monotone" dataKey="inventoryLevel" name="Months Supply" stroke="#f59e0b" strokeWidth={2} dot={{r: 4}} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export const MacroTrendsChart: React.FC<Pick<MarketChartsProps, 'macroData' | 'loading'>> = ({ macroData, loading }) => {
    if (loading) return <Card className="h-80 animate-pulse" />;
  
    return (
      <Card className="col-span-1 lg:col-span-3">
        <CardHeader>
          <CardTitle>Macroeconomic Indicators (FRED Data)</CardTitle>
          <p className="text-xs text-slate-500">Correlation between 30Y Fixed Rate and CPI</p>
        </CardHeader>
        <CardContent>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={macroData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                <YAxis yAxisId="left" domain={['auto', 'auto']} axisLine={false} tickLine={false} />
                <YAxis yAxisId="right" orientation="right" domain={['auto', 'auto']} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="mortgageRate" name="30Y Fixed Rate %" stroke="#ef4444" strokeWidth={2} dot={false} />
                <Line yAxisId="right" type="monotone" dataKey="cpi" name="CPI %" stroke="#6366f1" strokeWidth={2} dot={false} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    );
  };