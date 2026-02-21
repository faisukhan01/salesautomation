import { useState, useEffect } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { campaignsAPI, emailsAPI } from '../services/api'
import { X, Sparkles, Wand2, Mail, Target, Zap } from 'lucide-react'
import toast from 'react-hot-toast'

interface CampaignModalProps {
  campaign?: any
  onClose: () => void
}

export default function CampaignModal({ campaign, onClose }: CampaignModalProps) {
  const queryClient = useQueryClient()
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    content: '',
  })
  const [isGenerating, setIsGenerating] = useState(false)
  const [isGeneratingSubject, setIsGeneratingSubject] = useState(false)
  const [tone, setTone] = useState('professional')
  const [purpose, setPurpose] = useState('')

  useEffect(() => {
    if (campaign) {
      setFormData(campaign)
    }
  }, [campaign])

  const mutation = useMutation({
    mutationFn: (data: any) =>
      campaign ? campaignsAPI.update(campaign.id, data) : campaignsAPI.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaigns'] })
      toast.success(campaign ? 'Campaign updated successfully! 🎉' : 'Campaign created successfully! 🎉')
      onClose()
    },
    onError: () => {
      toast.error('Failed to save campaign')
    }
  })

  const handleGenerateContent = async () => {
    if (!purpose) {
      toast.error('Please enter a purpose/goal for the email')
      return
    }
    
    setIsGenerating(true)
    try {
      const response = await emailsAPI.generate({
        lead_name: 'Valued Prospect',
        company: 'Target Company',
        purpose: purpose,
        tone: tone
      })
      setFormData({ ...formData, content: response.data.content })
      toast.success('✨ AI generated comprehensive email content!')
    } catch (error) {
      toast.error('Failed to generate content. Check your OpenAI API key.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleGenerateSubject = async () => {
    if (!purpose) {
      toast.error('Please enter a purpose/goal first')
      return
    }
    
    setIsGeneratingSubject(true)
    try {
      const response = await emailsAPI.generateSubject({
        purpose: purpose,
        company: formData.name
      })
      setFormData({ ...formData, subject: response.data.subject })
      toast.success('✨ Subject line generated!')
    } catch (error) {
      toast.error('Failed to generate subject')
    } finally {
      setIsGeneratingSubject(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    mutation.mutate(formData)
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden animate-slide-in">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6 text-white">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-bold flex items-center gap-3">
                <Mail className="w-8 h-8" />
                {campaign ? 'Edit Campaign' : 'Create New Campaign'}
              </h2>
              <p className="text-blue-100 mt-1">Design your email campaign with AI assistance</p>
            </div>
            <button 
              onClick={onClose} 
              className="text-white/80 hover:text-white hover:bg-white/20 rounded-lg p-2 transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto max-h-[calc(90vh-140px)]">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Campaign Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Campaign Name
              </label>
              <input
                type="text"
                placeholder="e.g., Q1 Product Launch, Holiday Sale 2024"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="input-field"
                required
              />
            </div>

            {/* AI Assistant Section */}
            <div className="card p-6 bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <h3 className="font-semibold text-gray-800">AI Email Assistant</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Purpose/Goal
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Introduce new product, Schedule demo, Follow-up meeting"
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tone & Style
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {['professional', 'friendly', 'urgent', 'casual'].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTone(t)}
                        className={`px-4 py-2 rounded-lg font-medium capitalize transition-all ${
                          tone === t
                            ? 'bg-purple-600 text-white shadow-lg'
                            : 'bg-white text-gray-700 border border-gray-300 hover:border-purple-400'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handleGenerateSubject}
                    disabled={isGeneratingSubject || !purpose}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-3 rounded-lg font-medium hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <Zap className="w-4 h-4" />
                    {isGeneratingSubject ? 'Generating...' : 'Generate Subject'}
                  </button>
                  <button
                    type="button"
                    onClick={handleGenerateContent}
                    disabled={isGenerating || !purpose}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-3 rounded-lg font-medium hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <Wand2 className="w-4 h-4" />
                    {isGenerating ? 'Generating...' : 'Generate Email'}
                  </button>
                </div>
              </div>
            </div>

            {/* Email Subject */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Subject Line
              </label>
              <input
                type="text"
                placeholder="Enter a compelling subject line"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="input-field"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                Keep it under 60 characters for best results
              </p>
            </div>

            {/* Email Content */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Content
              </label>
              <textarea
                placeholder="Write your email content here or use AI to generate it..."
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="input-field font-mono text-sm"
                rows={16}
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                {formData.content.length} characters • {Math.ceil(formData.content.split(' ').length)} words
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4 border-t">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={mutation.isPending}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                <Target className="w-4 h-4" />
                {mutation.isPending ? 'Saving...' : campaign ? 'Update Campaign' : 'Create Campaign'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
