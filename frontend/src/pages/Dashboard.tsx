import { useQuery } from '@tanstack/react-query'
import { analyticsAPI, leadsAPI, campaignsAPI } from '../services/api'
import { 
  TrendingUp, Users, Mail, Target, ArrowUp, ArrowDown,
  Activity, Zap, Award, Clock
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'

export default function Dashboard() {
  const { data: analytics } = useQuery({
    queryKey: ['analytics'],
    queryFn: () => analyticsAPI.getDashboard().then(res => res.data),
  })

  const { data: leads } = useQuery({
    queryKey: ['leads'],
    queryFn: () => leadsAPI.getAll().then(res => res.data),
  })

  const { data: campaigns } = useQuery({
    queryKey: ['campaigns'],
    queryFn: () => campaignsAPI.getAll().then(res => res.data),
  })

  const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b']

  const leadsByStatus = leads ? [
    { name: 'New', value: leads.filter((l: any) => l.status === 'new').length },
    { name: 'Contacted', value: leads.filter((l: any) => l.status === 'contacted').length },
    { name: 'Qualified', value: leads.filter((l: any) => l.status === 'qualified').length },
    { name: 'Converted', value: leads.filter((l: any) => l.status === 'converted').length },
  ] : []

  const campaignData = campaigns?.slice(0, 5).map((c: any) => ({
    name: c.name.substring(0, 15),
    sent: c.sent_count || 0,
    opened: c.opened_count || 0,
    clicked: c.clicked_count || 0,
  })) || []

  const totalSent = campaigns?.reduce((sum: number, c: any) => sum + (c.sent_count || 0), 0) || 0
  const totalOpened = campaigns?.reduce((sum: number, c: any) => sum + (c.opened_count || 0), 0) || 0
  const openRate = totalSent > 0 ? ((totalOpened / totalSent) * 100).toFixed(1) : 0

  return (
    <div className="space-y-6 animate-slide-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold gradient-text mb-2">Dashboard</h1>
          <p className="text-gray-400">Welcome back! Here's your sales overview powered by AI</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-[#13131a] border border-[#2a2a38] rounded-lg">
          <Clock className="w-4 h-4 text-purple-400" />
          <span className="text-sm text-gray-400">Last updated: {new Date().toLocaleTimeString()}</span>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-500/20 hover:border-blue-500/40">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-3 rounded-xl shadow-lg shadow-blue-500/30">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div className="flex items-center gap-1 text-emerald-400 text-sm font-semibold">
              <ArrowUp className="w-4 h-4" />
              12%
            </div>
          </div>
          <p className="text-sm text-gray-400 font-medium">Total Leads</p>
          <p className="text-3xl font-bold text-gray-100 mt-1">{leads?.length || 0}</p>
          <p className="text-xs text-gray-500 mt-2">+{Math.floor((leads?.length || 0) * 0.12)} this month</p>
        </div>

        <div className="card p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20 hover:border-purple-500/40">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-3 rounded-xl shadow-lg shadow-purple-500/30">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <div className="flex items-center gap-1 text-emerald-400 text-sm font-semibold">
              <ArrowUp className="w-4 h-4" />
              8%
            </div>
          </div>
          <p className="text-sm text-gray-400 font-medium">Campaigns</p>
          <p className="text-3xl font-bold text-gray-100 mt-1">{campaigns?.length || 0}</p>
          <p className="text-xs text-gray-500 mt-2">{campaigns?.filter((c: any) => c.status === 'active').length || 0} active</p>
        </div>

        <div className="card p-6 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border-emerald-500/20 hover:border-emerald-500/40">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-gradient-to-br from-emerald-600 to-teal-600 p-3 rounded-xl shadow-lg shadow-emerald-500/30">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div className="flex items-center gap-1 text-emerald-400 text-sm font-semibold">
              <ArrowUp className="w-4 h-4" />
              15%
            </div>
          </div>
          <p className="text-sm text-gray-400 font-medium">Emails Sent</p>
          <p className="text-3xl font-bold text-gray-100 mt-1">{totalSent}</p>
          <p className="text-xs text-gray-500 mt-2">Across all campaigns</p>
        </div>

        <div className="card p-6 bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-amber-500/20 hover:border-amber-500/40">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-gradient-to-br from-amber-600 to-orange-600 p-3 rounded-xl shadow-lg shadow-amber-500/30">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div className="flex items-center gap-1 text-emerald-400 text-sm font-semibold">
              <ArrowUp className="w-4 h-4" />
              5%
            </div>
          </div>
          <p className="text-sm text-gray-400 font-medium">Open Rate</p>
          <p className="text-3xl font-bold text-gray-100 mt-1">{openRate}%</p>
          <p className="text-xs text-gray-500 mt-2">Industry avg: 21%</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Campaign Performance */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-100">Campaign Performance</h3>
              <p className="text-sm text-gray-400">Recent campaign metrics</p>
            </div>
            <Activity className="w-5 h-5 text-purple-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={campaignData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a38" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#a1a1aa' }} />
              <YAxis tick={{ fontSize: 12, fill: '#a1a1aa' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#13131a', 
                  border: '1px solid #2a2a38',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.3)',
                  color: '#e4e4e7'
                }}
              />
              <Bar dataKey="sent" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              <Bar dataKey="opened" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              <Bar dataKey="clicked" fill="#ec4899" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-400">Sent</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span className="text-sm text-gray-400">Opened</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
              <span className="text-sm text-gray-400">Clicked</span>
            </div>
          </div>
        </div>

        {/* Leads Distribution */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-100">Leads by Status</h3>
              <p className="text-sm text-gray-400">Current lead distribution</p>
            </div>
            <Zap className="w-5 h-5 text-amber-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={leadsByStatus}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {leadsByStatus.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ 
                backgroundColor: '#13131a', 
                border: '1px solid #2a2a38',
                borderRadius: '8px',
                color: '#e4e4e7'
              }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {leadsByStatus.map((status, index) => (
              <div key={status.name} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                ></div>
                <span className="text-sm text-gray-400">{status.name}: {status.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h3 className="text-lg font-bold text-gray-100 mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" />
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a href="/leads" className="p-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-xl hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/20 transition-all group">
            <Users className="w-8 h-8 text-blue-400 mb-3 group-hover:scale-110 transition-transform" />
            <h4 className="font-semibold text-gray-100 mb-1">Add New Lead</h4>
            <p className="text-sm text-gray-400">Expand your contact list</p>
          </a>
          <a href="/campaigns" className="p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl hover:border-purple-500/40 hover:shadow-lg hover:shadow-purple-500/20 transition-all group">
            <Mail className="w-8 h-8 text-purple-400 mb-3 group-hover:scale-110 transition-transform" />
            <h4 className="font-semibold text-gray-100 mb-1">Create Campaign</h4>
            <p className="text-sm text-gray-400">Launch new email campaign</p>
          </a>
          <a href="/analytics" className="p-6 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 rounded-xl hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-500/20 transition-all group">
            <TrendingUp className="w-8 h-8 text-emerald-400 mb-3 group-hover:scale-110 transition-transform" />
            <h4 className="font-semibold text-gray-100 mb-1">View Analytics</h4>
            <p className="text-sm text-gray-400">Track your performance</p>
          </a>
        </div>
      </div>
    </div>
  )
}
