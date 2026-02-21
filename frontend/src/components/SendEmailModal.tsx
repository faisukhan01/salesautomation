import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { leadsAPI, emailsAPI } from '../services/api'
import { X, Send, CheckCircle2, Mail, Users, Zap } from 'lucide-react'
import toast from 'react-hot-toast'

interface SendEmailModalProps {
  campaign: any
  onClose: () => void
}

export default function SendEmailModal({ campaign, onClose }: SendEmailModalProps) {
  const [selectedLeads, setSelectedLeads] = useState<number[]>([])
  const [selectAll, setSelectAll] = useState(false)
  const queryClient = useQueryClient()

  const { data: leads } = useQuery({
    queryKey: ['leads'],
    queryFn: () => leadsAPI.getAll().then(res => res.data),
  })

  const sendMutation = useMutation({
    mutationFn: (data: any) => {
      toast.loading('Sending emails now...', { id: 'sending-emails' })
      return emailsAPI.send(data)
    },
    onSuccess: (response) => {
      toast.dismiss('sending-emails')
      queryClient.invalidateQueries({ queryKey: ['campaigns'] })
      
      const { sent, failed, total } = response.data
      if (failed > 0) {
        toast.success(`Sent ${sent}/${total} emails. ${failed} failed.`, { duration: 5000 })
      } else {
        toast.success(`All ${sent} emails sent successfully! ✓`, { duration: 4000 })
      }
      onClose()
    },
    onError: (error: any) => {
      toast.dismiss('sending-emails')
      const errorMsg = error?.response?.data?.detail || 'Failed to send emails'
      toast.error(errorMsg, { duration: 5000 })
    },
  })

  const handleToggleLead = (leadId: number) => {
    setSelectedLeads(prev =>
      prev.includes(leadId)
        ? prev.filter(id => id !== leadId)
        : [...prev, leadId]
    )
  }

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedLeads([])
    } else {
      setSelectedLeads(leads?.map((lead: any) => lead.id) || [])
    }
    setSelectAll(!selectAll)
  }

  const handleSend = () => {
    if (selectedLeads.length === 0) {
      toast.error('Please select at least one lead')
      return
    }

    // Send emails immediately
    sendMutation.mutate({
      campaign_id: campaign.id,
      lead_ids: selectedLeads,
    })
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-2xl font-bold">Send Campaign</h2>
            <p className="text-gray-600 text-sm mt-1">{campaign.name}</p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="mb-4 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Subject:</strong> {campaign.subject}
          </p>
        </div>

        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Select Recipients ({selectedLeads.length} selected)</h3>
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={selectAll}
              onChange={handleSelectAll}
              className="mr-2 w-4 h-4"
            />
            <span className="text-sm">Select All</span>
          </label>
        </div>

        <div className="flex-1 overflow-auto border rounded-lg mb-4">
          {leads && leads.length > 0 ? (
            <div className="divide-y">
              {leads.map((lead: any) => (
                <label
                  key={lead.id}
                  className="flex items-center p-3 hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedLeads.includes(lead.id)}
                    onChange={() => handleToggleLead(lead.id)}
                    className="mr-3 w-4 h-4"
                  />
                  <div className="flex-1">
                    <p className="font-medium">
                      {lead.first_name} {lead.last_name}
                    </p>
                    <p className="text-sm text-gray-600">{lead.email}</p>
                    {lead.company && (
                      <p className="text-xs text-gray-500">{lead.company}</p>
                    )}
                  </div>
                  <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">
                    {lead.status}
                  </span>
                </label>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-gray-500">
              <p>No leads available</p>
              <p className="text-sm mt-2">Add some leads first to send emails</p>
            </div>
          )}
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSend}
            disabled={selectedLeads.length === 0 || sendMutation.isPending}
            className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <Send className="w-4 h-4 mr-2" />
            {sendMutation.isPending ? 'Sending...' : `Send to ${selectedLeads.length} Lead${selectedLeads.length !== 1 ? 's' : ''}`}
          </button>
        </div>
      </div>
    </div>
  )
}
