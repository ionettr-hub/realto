import React from 'react';
import { NewsItem } from '../types';
import { Card, CardContent, CardHeader, CardTitle, Badge } from './ui/UIComponents';

interface NewsFeedProps {
  news: NewsItem[];
}

export const NewsFeed: React.FC<NewsFeedProps> = ({ news }) => {
  const getBadgeVariant = (category: NewsItem['category']) => {
    switch (category) {
      case 'Regulatory': return 'error'; // Red/Urgent
      case 'Interest Rates': return 'warning'; // Orange
      case 'Local Policy': return 'default'; // Grey
      default: return 'success'; // Green/Info
    }
  };

  return (
    <Card className="h-full border-l-4 border-l-primary-500">
      <CardHeader>
        <CardTitle>Regulatory & Market Feed</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-4 mt-2">
          {news.map((item) => (
            <div key={item.id} className="border-b border-slate-100 last:border-0 pb-4 last:pb-0 group cursor-pointer">
              <div className="flex justify-between items-start mb-1">
                <Badge variant={getBadgeVariant(item.category)}>{item.category}</Badge>
                <span className="text-xs text-slate-400">{item.date}</span>
              </div>
              <h4 className="text-sm font-semibold text-slate-800 group-hover:text-primary-600 transition-colors mt-2">{item.title}</h4>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">{item.summary}</p>
              <div className="mt-2 flex items-center gap-1 text-xs text-slate-400">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
                {item.source}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};