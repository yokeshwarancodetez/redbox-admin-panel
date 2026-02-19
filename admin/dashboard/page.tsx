'use client'

import { AdminLayout } from '@/components/admin/admin-layout'
import { BarChart3, TrendingUp, Users, Store, ShoppingCart, DollarSign } from 'lucide-react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const revenueData = [
  { month: 'Jan', revenue: 25000, orders: 120 },
  { month: 'Feb', revenue: 32000, orders: 145 },
  { month: 'Mar', revenue: 28500, orders: 135 },
  { month: 'Apr', revenue: 38000, orders: 160 },
  { month: 'May', revenue: 42000, orders: 175 },
  { month: 'Jun', revenue: 45200, orders: 185 },
]

export default function DashboardPage() {
  return (
    <AdminLayout>
      <div className="space-y-4 md:space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 to-red-500 rounded-lg p-4 md:p-8 text-white shadow-lg">
          <h1 className="text-2xl md:text-4xl font-bold mb-1 md:mb-2">Welcome to Admin Dashboard</h1>
          <p className="text-xs md:text-base text-red-100">Overview of your restaurant management system</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          <StatCard
            title="Total Branches"
            value="12"
            icon={<Store size={24} />}
            trend="+2 this month"
            trendUp={true}
          />
          <StatCard
            title="Active Franchises"
            value="8"
            icon={<Users size={24} />}
            trend="+1 this month"
            trendUp={true}
          />
          <StatCard
            title="Menu Items"
            value="256"
            icon={<ShoppingCart size={24} />}
            trend="+12 this month"
            trendUp={true}
          />
          <StatCard
            title="Total Revenue"
            value="₹45.2L"
            icon={<DollarSign size={24} />}
            trend="+8% vs last month"
            trendUp={true}
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-6">
          {/* Revenue Chart */}
          <div className="lg:col-span-2 bg-white border-2 border-red-200 rounded-lg p-3 md:p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-3 md:mb-6">
              <div>
                <h3 className="text-base md:text-lg font-bold text-gray-900">Revenue Trend</h3>
                <p className="text-xs md:text-sm text-gray-600">Last 6 months</p>
              </div>
              <BarChart3 className="text-red-600" size={20} className="md:block hidden" />
            </div>
            <div className="w-full h-48 md:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#666666" />
                  <YAxis stroke="#666666" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb' }}
                    labelStyle={{ color: '#000000' }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#dc2626" 
                    strokeWidth={2}
                    dot={{ fill: '#dc2626', r: 5 }}
                    activeDot={{ r: 7 }}
                    name="Revenue (₹)"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="orders" 
                    stroke="#2563eb" 
                    strokeWidth={2}
                    dot={{ fill: '#2563eb', r: 5 }}
                    activeDot={{ r: 7 }}
                    name="Orders"
                    yAxisId="right"
                  />
                  <YAxis yAxisId="right" orientation="right" stroke="#666666" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-gradient-to-br from-white to-red-50 border-2 border-red-200 rounded-lg p-3 md:p-6 shadow-md">
            <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3 md:mb-6">Recent Activity</h3>
            <div className="space-y-2 md:space-y-4">
              {[
                { title: 'New Branch Added', time: '2 hours ago' },
                { title: 'Menu Updated', time: '4 hours ago' },
                { title: 'Franchise Approved', time: '1 day ago' },
                { title: 'Staff Added', time: '2 days ago' },
              ].map((activity, idx) => (
                <div key={idx} className="pb-2 md:pb-4 border-b border-red-200 last:border-0">
                  <p className="text-gray-900 font-semibold text-xs md:text-sm">{activity.title}</p>
                  <p className="text-xs text-gray-600">{activity.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-gradient-to-r from-red-600 to-red-500 rounded-lg p-4 md:p-6 shadow-lg">
          <h3 className="text-base md:text-lg font-bold text-white mb-3 md:mb-6">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
            <QuickActionButton title="Add New Branch" description="Create a new restaurant branch" />
            <QuickActionButton title="Manage Menu" description="Update menu items and categories" />
            <QuickActionButton title="View Franchises" description="Check franchise enquiries" />
            <QuickActionButton title="Manage Users" description="Add and manage staff roles" />
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

function StatCard({ title, value, icon, trend, trendUp }: any) {
  return (
    <div className="bg-gradient-to-br from-white to-red-50 border-2 border-red-200 rounded-lg p-6 hover:border-red-400 hover:shadow-lg transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 bg-red-100 rounded-lg text-red-600">{icon}</div>
      </div>
      <p className="text-gray-600 text-sm mb-1 font-medium">{title}</p>
      <h3 className="text-3xl font-bold text-gray-900 mb-2">{value}</h3>
      <p className={`text-xs font-semibold ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
        {trendUp ? '↑' : '↓'} {trend}
      </p>
    </div>
  )
}

function QuickActionButton({ title, description }: any) {
  return (
    <button className="p-4 bg-white/95 border-2 border-red-200 rounded-lg text-left hover:border-white hover:bg-white hover:shadow-lg transition-all group">
      <p className="text-gray-900 font-bold text-sm group-hover:text-red-600 transition-colors">{title}</p>
      <p className="text-xs text-gray-600 mt-1">{description}</p>
    </button>
  )
}
