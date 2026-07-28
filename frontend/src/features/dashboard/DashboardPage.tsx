import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '../../api/dashboardApi';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Package, List, Users, DollarSign, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

export const DashboardPage: React.FC = () => {
  const { data: dashboard, isLoading } = useQuery({
    queryKey: ['dashboard'],
    queryFn: dashboardApi.getSummary,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const chartData = [
    { name: 'Products', count: dashboard?.totalProducts || 0 },
    { name: 'Categories', count: dashboard?.totalCategories || 0 },
    { name: 'Suppliers', count: dashboard?.totalSuppliers || 0 },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.4,
        ease: "easeOut"
      }
    })
  };

  return (
    <div className="space-y-8">
      <motion.h1 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-4xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary"
      >
        Dashboard
      </motion.h1>
      
      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Total Products", icon: <Package className="h-5 w-5 text-indigo-500" />, value: dashboard?.totalProducts || 0, gradient: "from-indigo-500/10 to-transparent" },
          { title: "Categories", icon: <List className="h-5 w-5 text-fuchsia-500" />, value: dashboard?.totalCategories || 0, gradient: "from-fuchsia-500/10 to-transparent" },
          { title: "Suppliers", icon: <Users className="h-5 w-5 text-sky-500" />, value: dashboard?.totalSuppliers || 0, gradient: "from-sky-500/10 to-transparent" },
          { title: "Est. Stock Value", icon: <DollarSign className="h-5 w-5 text-emerald-500" />, value: `$${(dashboard?.totalStockValue || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, gradient: "from-emerald-500/10 to-transparent" },
        ].map((stat, i) => (
          <motion.div key={i} custom={i} initial="hidden" animate="visible" variants={cardVariants}>
            <Card className={`overflow-hidden border-none shadow-xl bg-gradient-to-br ${stat.gradient} relative group hover:-translate-y-1 transition-transform duration-300`}>
              <div className="absolute inset-0 bg-white/40 backdrop-blur-3xl -z-10" />
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-semibold text-slate-600">{stat.title}</CardTitle>
                <div className="p-2 rounded-lg bg-white shadow-sm">{stat.icon}</div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-black text-slate-800">{stat.value}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* Chart */}
        <motion.div custom={4} initial="hidden" animate="visible" variants={cardVariants} className="col-span-4">
          <Card className="h-full border-none shadow-xl bg-white/70 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-xl font-bold">System Overview</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <defs>
                      <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#a855f7" stopOpacity={0.8}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                    <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '0.75rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                    <Bar dataKey="count" fill="url(#colorCount)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Transactions */}
        <motion.div custom={5} initial="hidden" animate="visible" variants={cardVariants} className="col-span-3">
          <Card className="h-full border-none shadow-xl bg-white/70 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-xl font-bold">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {dashboard?.recentTransactions?.length === 0 ? (
                  <div className="text-sm text-slate-500 font-medium text-center py-8">No recent activity</div>
                ) : (
                  dashboard?.recentTransactions.slice(0, 5).map(tx => (
                    <div key={tx.id} className="flex items-center p-3 rounded-xl hover:bg-slate-50 transition-colors">
                      <div className={`p-3 rounded-full mr-4 ${tx.transactionType === 'IN' ? 'bg-green-100 text-green-600' : 'bg-rose-100 text-rose-600'}`}>
                        <Activity className="h-5 w-5" />
                      </div>
                      <div className="space-y-1 flex-1">
                        <p className="text-sm font-bold text-slate-800">
                          {tx.transactionType === 'IN' ? 'Stock Added' : 'Stock Removed'}
                        </p>
                        <p className="text-sm font-medium text-slate-500">
                          Product ID: {tx.productId} <span className="mx-1">•</span> Qty: {tx.quantity}
                        </p>
                      </div>
                      <div className="text-xs font-semibold text-slate-400 bg-slate-100 px-2 py-1 rounded-md">
                        {new Date(tx.transactionDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};
