import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { campaignsAPI } from '../services/api'
import CampaignModal from '../components/CampaignModal'
import SendEmailModal from '../components/SendEmailModal'
import { Plus, Send, Edit, Trash2, Mail, TrendingUp, Users, Calendar, BarChart3 } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Campaigns() {
  const [showModal, setShowModal] = useState(false)
  const [showSendModal, setShowSendModal] = useState(false)
  const [selectedCampaign, setSelectedCampaign] = useState<any>(null)
  const queryClient = useQueryClient()

  const { data: campaigns, isLoading } = useQuery({
    queryKey: ['campaigns'],
    queryFn: () => campaignsAPI.getAll().then(res => res.data),
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => campaignsAPI.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaigns'] })
      toast.success('Campaign deleted successfully')
    },
  })

  const handleEdit = (campaign: any) => {
    setSelectedCampaign(campaign)
    setShowModal(true)
  }

  const handleSend = (campaign: any) => {
    setSelectedCampaign(campaign)
    setShowSendModal(true)
  }

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this campaign?')) {
      deleteMutation.mutate(id)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'badge-success'
      case 'draft': return 'badge-warning'
      case 'completed': return 'badge-info'
      default: return 'badge-info'
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Email Campaigns</h1>
          <p className="text-gray-600 mt-1">Create and manage your email marketing campaigns</p>
        </div>
        <button
          onClick={() => {
            setSelectedCampaign(null)
            setShowModal(true)
          }}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Create Campaign
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Campaigns</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{campaigns?.length || 0}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Mail className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Emails Sent</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {campaigns?.reduce((sum: number, c: any) => sum + (c.sent_count || 0), 0) || 0}
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Active Campaigns</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {campaigns?.filter((c: any) => c.status === 'active').length || 0}
              </p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <BarChart3 className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Avg. Open Rate</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {campaigns?.length > 0 
                  ? Math.round((campaigns.reduce((sum: number, c: any) => sum + (c.opened_count || 0), 0) / 
                      campaigns.reduce((sum: number, c: any) => sum + (c.sent_count || 1), 0)) * 100) 
                  : 0}%
              </p>
            </div>
            <div className="bg-orange-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Campaigns Grid */}
      {campaigns && campaigns.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {campaigns.map((campaign: any) => (
            <div key={campaign.id} className="card p-6 hover:shadow-lg transition-all">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{campaign.name}</h3>
                    <span className={`badge ${getStatusColor(campaign.status)}`}>
                      {campaign.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 font-medium mb-1">
                    📧 {campaign.subject}
                  </p>
                  <p className="text-xs text-gray-500 line-clamp-2">
                    {campaign.content.substring(0, 120)}...
                  </p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-4 py-4 border-t border-b">
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">{campaign.sent_count || 0}</p>
                  <p className="text-xs text-gray-600">Sent</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">{campaign.opened_count || 0}</p>
                  <p className="text-xs text-gray-600">Opened</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-purple-600">{campaign.clicked_count || 0}</p>
                  <p className="text-xs text-gray-600">Clicked</p>
                </div>
              </div>

              {/* Date */}
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                <Calendar className="w-4 h-4" />
                Created {new Date(campaign.created_at).toLocaleDateString()}
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleSend(campaign)}
                  className="btn-success flex-1 flex items-center justify-center gap-2 text-sm"
                >
                  <Send className="w-4 h-4" />
                  Send
                </button>
                <button
                  onClick={() => handleEdit(campaign)}
                  className="btn-secondary flex items-center justify-center px-4"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(campaign.id)}
                  className="bg-red-50 text-red-600 hover:bg-red-100 px-4 py-2 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card p-12 text-center">
          <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="w-10 h-10 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No campaigns yet</h3>
          <p className="text-gray-600 mb-6">Create your first email campaign to get started</p>
          <button
            onClick={() => {
              setSelectedCampaign(null)
              setShowModal(true)
            }}
            className="btn-primary inline-flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Create Your First Campaign
          </button>
        </div>
      )}

      {/* Modals */}
      {showModal && (
        <CampaignModal
          campaign={selectedCampaign}
          onClose={() => {
            setShowModal(false)
            setSelectedCampaign(null)
          }}
        />
      )}

      {showSendModal && selectedCampaign && (
        <SendEmailModal
          campaign={selectedCampaign}
          onClose={() => {
            setShowSendModal(false)
            setSelectedCampaign(null)
          }}
        />
      )}
    </div>
  )
}
