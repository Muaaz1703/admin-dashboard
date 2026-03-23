/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Bell, 
  Search, 
  Plus, 
  Filter, 
  Download, 
  DollarSign, 
  Users as UsersIcon, 
  ShoppingCart, 
  TrendingUp,
  MoreVertical,
  Palette
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Sidebar } from './components/Sidebar';
import { Card } from './components/Card';
import { RevenueChart, TrafficChart } from './components/Charts';
import { ThemePicker } from './components/ThemePicker';
import { ThemeProvider } from './context/ThemeContext';
import { cn } from './lib/utils';
import { Order, User, StatCardProps } from './types';

const stats: StatCardProps[] = [
  { title: 'Total Revenue', value: '$45,231', change: '+12.5%', trend: 'up', icon: <DollarSign size={20} />, color: 'bg-blue-500' },
  { title: 'Active Users', value: '2,847', change: '+8.2%', trend: 'up', icon: <UsersIcon size={20} />, color: 'bg-accent' },
  { title: 'New Orders', value: '1,394', change: '-2.4%', trend: 'down', icon: <ShoppingCart size={20} />, color: 'bg-amber-500' },
  { title: 'Conversion Rate', value: '24.8%', change: '+4.7%', trend: 'up', icon: <TrendingUp size={20} />, color: 'bg-pink-500' },
];

const recentOrders: Order[] = [
  { id: '#4821', customer: 'Sarah Mitchell', amount: '$240', status: 'Completed', date: '2 mins ago' },
  { id: '#4820', customer: 'Michael Chen', amount: '$580', status: 'Pending', date: '15 mins ago' },
  { id: '#4819', customer: 'Emma Williams', amount: '$120', status: 'Completed', date: '1 hour ago' },
  { id: '#4818', customer: 'James Rodriguez', amount: '$890', status: 'Cancelled', date: '3 hours ago' },
];

const users: User[] = [
  { id: '1', name: 'Sarah Mitchell', email: 'sarah@example.com', role: 'Admin', status: 'Active', joined: 'Jan 2024' },
  { id: '2', name: 'Michael Chen', email: 'michael@example.com', role: 'User', status: 'Active', joined: 'Feb 2024' },
  { id: '3', name: 'Emma Williams', email: 'emma@example.com', role: 'Manager', status: 'Active', joined: 'Mar 2024' },
  { id: '4', name: 'James Rodriguez', email: 'james@example.com', role: 'User', status: 'Inactive', joined: 'Dec 2023' },
  { id: '5', name: 'Lisa Anderson', email: 'lisa@example.com', role: 'User', status: 'Active', joined: 'Apr 2024' },
];

function DashboardContent() {
  const [activePage, setActivePage] = useState('dashboard');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isThemePickerOpen, setIsThemePickerOpen] = useState(false);

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden">
      <Sidebar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        isCollapsed={isCollapsed} 
        setIsCollapsed={setIsCollapsed} 
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 z-30">
          <div className="flex-1 max-w-xl">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-accent transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="w-full bg-slate-100 border-none rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-accent/20 transition-all outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-4 ml-4">
            <button className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <button 
              onClick={() => setIsThemePickerOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-600 rounded-xl text-sm font-medium hover:bg-slate-200 transition-colors"
            >
              <Palette size={18} />
              <span className="hidden sm:inline">Theme</span>
            </button>
            <div className="h-8 w-px bg-slate-200 mx-1"></div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold">Alex Morgan</p>
                <p className="text-xs text-slate-500">Admin</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent font-bold">
                AM
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            {activePage === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
                    <p className="text-slate-500 text-sm mt-1">Welcome back, Alex! Here's what's happening today.</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                      <Download size={18} />
                      Export
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-primary rounded-xl text-sm font-medium text-white hover:opacity-90 transition-all shadow-lg shadow-primary/20">
                      <Plus size={18} />
                      Add New
                    </button>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {stats.map((stat, i) => (
                    <Card key={stat.title} delay={i * 0.1} className="relative overflow-hidden group">
                      <div className="flex items-center justify-between mb-4">
                        <div className={cn("p-3 rounded-xl text-white", stat.color)}>
                          {stat.icon}
                        </div>
                        <span className={cn(
                          "text-xs font-bold px-2 py-1 rounded-lg",
                          stat.trend === 'up' ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                        )}>
                          {stat.change}
                        </span>
                      </div>
                      <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{stat.value}</h3>
                      <p className="text-slate-500 text-sm mt-1 font-medium">{stat.title}</p>
                      <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-slate-50 rounded-full group-hover:scale-110 transition-transform duration-500 -z-10"></div>
                    </Card>
                  ))}
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <Card className="lg:col-span-2" delay={0.4}>
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <h3 className="text-lg font-bold">Revenue Overview</h3>
                        <p className="text-sm text-slate-500">Monthly performance comparison</p>
                      </div>
                      <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-medium outline-none focus:ring-2 focus:ring-accent/20">
                        <option>Last 12 Months</option>
                        <option>Last 6 Months</option>
                        <option>Last 30 Days</option>
                      </select>
                    </div>
                    <RevenueChart />
                  </Card>

                  <Card delay={0.5}>
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <h3 className="text-lg font-bold">Recent Activity</h3>
                        <p className="text-sm text-slate-500">Latest actions from your team</p>
                      </div>
                      <button className="p-1.5 text-slate-400 hover:text-slate-600">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                    <div className="space-y-6">
                      {[
                        { title: 'New order #4821', time: '2 mins ago', color: 'bg-accent' },
                        { title: 'Payment received $2,400', time: '15 mins ago', color: 'bg-emerald-500' },
                        { title: 'User signup: Jamie L.', time: '1 hour ago', color: 'bg-amber-500' },
                        { title: 'Server update completed', time: '3 hours ago', color: 'bg-purple-500' },
                        { title: 'Campaign launched', time: '5 hours ago', color: 'bg-rose-500' },
                      ].map((activity, i) => (
                        <div key={i} className="flex gap-4">
                          <div className="relative">
                            <div className={cn("w-2.5 h-2.5 rounded-full mt-1.5", activity.color)}></div>
                            {i !== 4 && <div className="absolute top-4 left-1 w-0.5 h-10 bg-slate-100"></div>}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-800">{activity.title}</p>
                            <p className="text-xs text-slate-400 mt-0.5">{activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>

                {/* Bottom Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card delay={0.6}>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-bold">Recent Orders</h3>
                      <button className="text-sm font-semibold text-accent hover:opacity-80">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="text-left border-b border-slate-100">
                            <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Order</th>
                            <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Customer</th>
                            <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Amount</th>
                            <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {recentOrders.map((order) => (
                            <tr key={order.id} className="group hover:bg-slate-50/50 transition-colors">
                              <td className="py-4 text-sm font-bold text-slate-900">{order.id}</td>
                              <td className="py-4 text-sm text-slate-600">{order.customer}</td>
                              <td className="py-4 text-sm font-bold text-slate-900">{order.amount}</td>
                              <td className="py-4">
                                <span className={cn(
                                  "text-[11px] font-bold px-2.5 py-1 rounded-full",
                                  order.status === 'Completed' ? "bg-emerald-50 text-emerald-600" :
                                  order.status === 'Pending' ? "bg-amber-50 text-amber-600" :
                                  "bg-rose-50 text-rose-600"
                                )}>
                                  {order.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </Card>

                  <Card delay={0.7}>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-bold">Project Progress</h3>
                      <button className="text-sm font-semibold text-accent hover:opacity-80">Details</button>
                    </div>
                    <div className="space-y-6">
                      {[
                        { name: 'Website Redesign', progress: 78, color: 'bg-primary' },
                        { name: 'Mobile App', progress: 52, color: 'bg-purple-500' },
                        { name: 'Marketing Campaign', progress: 91, color: 'bg-emerald-500' },
                        { name: 'Database Migration', progress: 34, color: 'bg-amber-500' },
                      ].map((project) => (
                        <div key={project.name}>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-semibold text-slate-800">{project.name}</span>
                            <span className="text-xs font-bold text-slate-400">{project.progress}%</span>
                          </div>
                          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${project.progress}%` }}
                              transition={{ duration: 1, delay: 0.8 }}
                              className={cn("h-full rounded-full", project.color)}
                            ></motion.div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </motion.div>
            )}

            {activePage === 'users' && (
              <motion.div
                key="users"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-bold text-slate-900">Users</h1>
                    <p className="text-slate-500 text-sm mt-1">Manage your team members and their permissions.</p>
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2.5 bg-primary rounded-xl text-sm font-medium text-white hover:opacity-90 transition-all shadow-lg shadow-primary/20">
                    <Plus size={18} />
                    Add User
                  </button>
                </div>

                <Card>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div className="relative flex-1 max-w-sm">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <input 
                        type="text" 
                        placeholder="Search users..." 
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-accent/20"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50">
                        <Filter size={14} />
                        Filter
                      </button>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="text-left border-b border-slate-100">
                          <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-wider">User</th>
                          <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Role</th>
                          <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                          <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Joined</th>
                          <th className="pb-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {users.map((user) => (
                          <tr key={user.id} className="group hover:bg-slate-50/50 transition-colors">
                            <td className="py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-xs">
                                  {user.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                  <p className="text-sm font-bold text-slate-900">{user.name}</p>
                                  <p className="text-xs text-slate-400">{user.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="py-4">
                              <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                                {user.role}
                              </span>
                            </td>
                            <td className="py-4">
                              <span className={cn(
                                "text-[11px] font-bold px-2.5 py-1 rounded-full",
                                user.status === 'Active' ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                              )}>
                                {user.status}
                              </span>
                            </td>
                            <td className="py-4 text-sm text-slate-500">{user.joined}</td>
                            <td className="py-4 text-right">
                              <button className="p-1.5 text-slate-400 hover:text-slate-600">
                                <MoreVertical size={16} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </motion.div>
            )}

            {activePage === 'analytics' && (
              <motion.div
                key="analytics"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
                  <p className="text-slate-500 text-sm mt-1">Deep dive into your traffic and user behavior.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <Card className="lg:col-span-2">
                    <h3 className="text-lg font-bold mb-8">Traffic Overview</h3>
                    <TrafficChart />
                  </Card>
                  <Card>
                    <h3 className="text-lg font-bold mb-6">Top Sources</h3>
                    <div className="space-y-6">
                      {[
                        { name: 'Organic Search', value: '2,847', pct: 45, color: 'bg-accent' },
                        { name: 'Direct Traffic', value: '1,523', pct: 24, color: 'bg-emerald-500' },
                        { name: 'Referral', value: '1,128', pct: 18, color: 'bg-amber-500' },
                        { name: 'Social Media', value: '892', pct: 13, color: 'bg-rose-500' },
                      ].map((source) => (
                        <div key={source.name}>
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <p className="text-sm font-semibold text-slate-800">{source.name}</p>
                              <p className="text-xs text-slate-400">{source.value} visits</p>
                            </div>
                            <span className="text-xs font-bold text-slate-600">{source.pct}%</span>
                          </div>
                          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className={cn("h-full rounded-full", source.color)} style={{ width: `${source.pct}%` }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </motion.div>
            )}

            {/* Placeholder for other pages */}
            {!['dashboard', 'users', 'analytics'].includes(activePage) && (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center h-[60vh] text-center"
              >
                <div className="w-20 h-20 bg-accent/10 rounded-3xl flex items-center justify-center text-accent mb-6">
                  <Plus size={40} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Page Under Construction</h2>
                <p className="text-slate-500 mt-2 max-w-md">We're working hard to bring you the {activePage} page. Stay tuned for updates!</p>
                <button 
                  onClick={() => setActivePage('dashboard')}
                  className="mt-8 px-6 py-2.5 bg-accent text-white rounded-xl font-medium hover:opacity-90 transition-all"
                >
                  Back to Dashboard
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <ThemePicker isOpen={isThemePickerOpen} onClose={() => setIsThemePickerOpen(false)} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <DashboardContent />
    </ThemeProvider>
  );
}
