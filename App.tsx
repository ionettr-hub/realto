import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { INITIAL_USERS, MOCK_NEWS } from './constants';
import { MarketInsightsAPI } from './services/MarketInsightsAPI'; // New API Layer
import { PriceTrendChart, InventoryChart, MacroTrendsChart } from './components/Charts';
import { UserManagement } from './components/UserManagement';
import { HotMarkets } from './components/HotMarkets';
import { NewsFeed } from './components/NewsFeed';
import { PriceDropsWidget } from './components/PriceDropsWidget'; // New Component
import { User, RealEstateMetric, MacroData, HotMarket, NewsItem, PriceDropAlert } from './types';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/UIComponents';

// --- Layout Components ---

const Sidebar = ({ isOpen, toggleSidebar }: { isOpen: boolean; toggleSidebar: () => void }) => {
  const links = [
    { name: 'Market Overview', path: '/', icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg> },
    { name: 'Agents', path: '/users', icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg> },
    { name: 'Settings', path: '/settings', icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg> },
  ];

  return (
    <>
      <div 
        className={`fixed inset-0 bg-slate-900/50 z-20 lg:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
        onClick={toggleSidebar}
      />
      
      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-slate-900 text-slate-300 z-30 transform transition-transform duration-300 ease-in-out flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <div className="flex items-center gap-2 text-white font-bold text-xl">
             <div className="w-8 h-8 rounded bg-primary-600 flex items-center justify-center">N</div>
             Nexus RE
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => window.innerWidth < 1024 && toggleSidebar()}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors
                ${isActive ? 'bg-primary-600 text-white' : 'hover:bg-slate-800 hover:text-white'}
              `}
            >
              {link.icon}
              <span className="font-medium">{link.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
           <div className="bg-slate-800 rounded-lg p-3">
              <p className="text-xs font-semibold text-slate-400 uppercase mb-2">Subscription</p>
              <div className="flex justify-between items-end mb-1">
                  <span className="text-white text-sm font-medium">Market Pro</span>
                  <span className="text-primary-400 text-xs">Manage</span>
              </div>
           </div>
        </div>
      </aside>
    </>
  );
};

const Header = ({ toggleSidebar }: { toggleSidebar: () => void }) => (
  <header className="sticky top-0 z-10 bg-white border-b border-slate-200 h-16 px-4 sm:px-8 flex items-center justify-between shadow-sm">
    <button onClick={toggleSidebar} className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
    </button>
    <div className="flex-1 flex justify-end items-center gap-4">
      <div className="hidden md:flex items-center bg-slate-100 rounded-lg px-3 py-1.5 w-64 border border-transparent focus-within:border-primary-500 focus-within:bg-white transition-colors">
         <svg className="w-5 h-5 text-slate-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
         </svg>
         <input type="text" placeholder="Search zip code, city..." className="bg-transparent border-none text-sm w-full focus:outline-none" />
      </div>
      <button className="p-2 text-slate-400 hover:text-slate-600 relative">
        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
      </button>
      <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-medium text-slate-900">Alex Morgan</p>
          <p className="text-xs text-slate-500">Senior Broker</p>
        </div>
        <img src="https://picsum.photos/40/40?grayscale" alt="Avatar" className="w-10 h-10 rounded-full border border-slate-200" />
      </div>
    </div>
  </header>
);

// --- Pages ---

const DashboardPage = () => {
  const [loading, setLoading] = useState(true);
  const [reMetrics, setReMetrics] = useState<RealEstateMetric[]>([]);
  const [macroData, setMacroData] = useState<MacroData[]>([]);
  const [hotMarkets, setHotMarkets] = useState<HotMarket[]>([]);
  const [priceDrops, setPriceDrops] = useState<PriceDropAlert[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);

  useEffect(() => {
    const fetchData = async () => {
        try {
            // Parallel data fetching from our new API layer
            const [metrics, macro, markets, drops] = await Promise.all([
                MarketInsightsAPI.getGeneralMetrics(),
                MarketInsightsAPI.getMacroTrends(),
                MarketInsightsAPI.getHotMarkets(),
                MarketInsightsAPI.getActionablePriceDrops()
            ]);

            setReMetrics(metrics);
            setMacroData(macro);
            setHotMarkets(markets);
            setPriceDrops(drops);
            setNews(MOCK_NEWS); // Keep news mock for now as it wasn't specified for DB
            setLoading(false);
        } catch (error) {
            console.error("Failed to load dashboard data", error);
            setLoading(false);
        }
    };

    fetchData();
  }, []);

  // Stat Card Component
  const StatCard = ({ title, value, subtext, trend, loading }: any) => (
    <Card>
      <CardContent className="p-6">
        {loading ? (
            <div className="space-y-2 animate-pulse">
                <div className="h-4 w-20 bg-slate-200 rounded"></div>
                <div className="h-8 w-32 bg-slate-200 rounded"></div>
            </div>
        ) : (
            <>
                <p className="text-sm font-medium text-slate-500">{title}</p>
                <div className="mt-2 flex items-baseline justify-between">
                    <span className="text-3xl font-bold text-slate-900">{value}</span>
                    {trend && (
                        <span className={`text-sm font-medium ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
                        </span>
                    )}
                </div>
                {subtext && <p className="text-xs text-slate-400 mt-1">{subtext}</p>}
            </>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
            <h1 className="text-2xl font-bold text-slate-900">Market Overview</h1>
            <p className="text-slate-500 text-sm">Tracking volatility, inventory, and macro trends.</p>
        </div>
        <div className="flex gap-2">
             <button className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium hover:bg-slate-50 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
                Filter Area
             </button>
             <button className="px-3 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">Download Report</button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Median Sale Price" value="$455,000" trend={1.5} subtext="vs last month" loading={loading} />
        <StatCard title="Months of Supply" value="1.4" trend={-0.2} subtext="Seller's Market (< 3.0)" loading={loading} />
        <StatCard title="Avg Days on Market" value="21 Days" trend={-12.5} subtext="Velocity increasing" loading={loading} />
        <StatCard title="Active Listings" value="1,240" trend={3.2} subtext="Slight inventory bump" loading={loading} />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Charts */}
        <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <PriceTrendChart reData={reMetrics} loading={loading} />
                <InventoryChart reData={reMetrics} loading={loading} />
            </div>
            <MacroTrendsChart macroData={macroData} loading={loading} />
            {/* New Actionable Widget */}
            <PriceDropsWidget alerts={priceDrops} loading={loading} />
        </div>

        {/* Right Column: Feeds & Heatmap */}
        <div className="space-y-6">
             <HotMarkets markets={hotMarkets} loading={loading} />
             <NewsFeed news={news} />
        </div>
      </div>
    </div>
  );
};

const UsersPage = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setUsers(INITIAL_USERS);
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const addUser = (newUser: any) => {
    setUsers([...users, { ...newUser, id: Date.now().toString(), lastActive: 'Just now' }]);
  };

  const deleteUser = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Broker & Agent Management</h1>
      <UserManagement 
        users={users} 
        loading={loading}
        onAddUser={addUser} 
        onEditUser={() => {}} 
        onDeleteUser={deleteUser} 
      />
    </div>
  );
};

const SettingsPage = () => (
    <div className="max-w-4xl space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Platform Settings</h1>
        <Card>
            <CardHeader><CardTitle>Data Sources & API</CardTitle></CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                        <p className="font-medium text-slate-900">MLS Integration</p>
                        <p className="text-sm text-slate-500">Connected to BrightMLS, CRMLS</p>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Active</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                        <p className="font-medium text-slate-900">Macro Data (FRED)</p>
                        <p className="text-sm text-slate-500">Syncs daily at 09:00 AM EST</p>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Active</span>
                </div>
                <div className="flex items-center justify-between">
                    <div>
                        <p className="font-medium text-slate-900">Regulatory News Feed</p>
                        <p className="text-sm text-slate-500">Filter tags: Interest Rates, Zoning</p>
                    </div>
                    <button className="text-sm text-primary-600 font-medium hover:text-primary-700">Configure</button>
                </div>
            </CardContent>
        </Card>
    </div>
);

// --- Main Layout & Router ---

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex-1 flex flex-col min-w-0 lg:ml-64 transition-all duration-300">
        <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
           <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/users" element={<UsersPage />} />
              <Route path="/settings" element={<SettingsPage />} />
           </Routes>
        </main>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <HashRouter>
      <Layout />
    </HashRouter>
  );
};

export default App;