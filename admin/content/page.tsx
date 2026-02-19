'use client'

import { useState, useEffect } from 'react'
import { AdminLayout } from '@/components/admin/admin-layout'
import { Edit2, Save, X } from 'lucide-react'

export default function ContentPage() {
  const [content, setContent] = useState<any>({})
  const [editingKey, setEditingKey] = useState<string | null>(null)
  const [editValue, setEditValue] = useState('')

  useEffect(() => {
    const mockContent = {
      bannerTitle: 'Welcome to Redbox Restaurant',
      bannerSubtitle: 'Authentic flavors, exceptional taste',
      bannerImage: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&h=400&fit=crop',
      aboutTitle: 'About Redbox',
      aboutDescription: 'We serve the finest Indian cuisine with authentic recipes passed down through generations. Our chefs use only the freshest ingredients to ensure quality and taste.',
      contactEmail: 'hello@redbox.com',
      contactPhone: '+91-9876543210',
      socialFacebook: 'https://facebook.com/redbox',
      socialInstagram: 'https://instagram.com/redbox',
      socialTwitter: 'https://twitter.com/redbox',
      footerText: '© 2024 Redbox Restaurants. All rights reserved.',
    }
    setContent(mockContent)
  }, [])

  const handleEdit = (key: string, value: string) => {
    setEditingKey(key)
    setEditValue(value)
  }

  const handleSave = (key: string) => {
    setContent({ ...content, [key]: editValue })
    setEditingKey(null)
  }

  const handleCancel = () => {
    setEditingKey(null)
    setEditValue('')
  }

  const contentSections = [
    {
      title: 'Banner',
      items: [
        { key: 'bannerTitle', label: 'Banner Title', type: 'text' },
        { key: 'bannerSubtitle', label: 'Banner Subtitle', type: 'text' },
        { key: 'bannerImage', label: 'Banner Image URL', type: 'text' },
      ],
    },
    {
      title: 'About Us',
      items: [
        { key: 'aboutTitle', label: 'About Title', type: 'text' },
        { key: 'aboutDescription', label: 'About Description', type: 'textarea' },
      ],
    },
    {
      title: 'Contact Information',
      items: [
        { key: 'contactEmail', label: 'Contact Email', type: 'text' },
        { key: 'contactPhone', label: 'Contact Phone', type: 'text' },
      ],
    },
    {
      title: 'Social Media',
      items: [
        { key: 'socialFacebook', label: 'Facebook URL', type: 'text' },
        { key: 'socialInstagram', label: 'Instagram URL', type: 'text' },
        { key: 'socialTwitter', label: 'Twitter URL', type: 'text' },
      ],
    },
    {
      title: 'Footer',
      items: [
        { key: 'footerText', label: 'Footer Text', type: 'textarea' },
      ],
    },
  ]

  return (
    <AdminLayout>
      <div className="space-y-4 md:space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 to-red-500 rounded-lg p-4 md:p-6 shadow-lg text-white">
          <h1 className="text-2xl md:text-4xl font-bold whitespace-nowrap">Content Management</h1>
          <p className="text-xs md:text-base text-red-100 mt-1">Manage website banners, text, and links</p>
        </div>

        {/* Content Sections */}
        {contentSections.map((section) => (
          <div key={section.title} className="bg-white border-2 border-red-200 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
            {/* Section Header */}
            <div className="bg-gradient-to-r from-red-100 to-red-50 px-6 py-4 border-b-2 border-red-200">
              <h3 className="text-lg font-bold text-red-700">{section.title}</h3>
            </div>

            {/* Section Content */}
            <div className="divide-y divide-red-100">
              {section.items.map((item) => (
                <div key={item.key} className="p-6 hover:bg-red-50 transition-colors">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <label className="block text-sm font-semibold text-black whitespace-nowrap">{item.label}</label>
                    {editingKey === item.key ? (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleSave(item.key)}
                          className="p-2 bg-green-500/20 hover:bg-green-500/30 text-green-500 rounded transition-colors"
                          title="Save"
                        >
                          <Save size={18} />
                        </button>
                        <button
                          onClick={handleCancel}
                          className="p-2 bg-destructive/20 hover:bg-destructive/30 text-destructive rounded transition-colors"
                          title="Cancel"
                        >
                          <X size={18} />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleEdit(item.key, content[item.key])}
                        className="p-2 bg-primary/20 hover:bg-primary/30 text-primary rounded transition-colors"
                        title="Edit"
                      >
                        <Edit2 size={18} />
                      </button>
                    )}
                  </div>

                      {editingKey === item.key ? (
                    <div className="space-y-2">
                      {item.type === 'textarea' ? (
                        <textarea
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                          rows={4}
                        />
                      ) : (
                        <input
                          type={item.type}
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        />
                      )}
                    </div>
                  ) : (
                    <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                      {item.type === 'textarea' ? (
                        <p className="text-black text-sm whitespace-normal break-words line-clamp-3">{content[item.key]}</p>
                      ) : item.key.includes('Image') || item.key.includes('URL') ? (
                        <a
                          href={content[item.key]}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-red-600 hover:text-red-700 text-sm truncate block font-medium"
                          title={content[item.key]}
                        >
                          {content[item.key]}
                        </a>
                      ) : (
                        <p className="text-black text-sm whitespace-nowrap overflow-hidden text-ellipsis" title={content[item.key]}>{content[item.key]}</p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Preview Section */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">Preview</h3>
          <div className="space-y-4">
            {/* Banner Preview */}
            <div className="rounded-lg overflow-hidden">
              <img
                src={content.bannerImage}
                alt="Banner"
                className="w-full h-48 object-cover"
              />
              <div className="p-4 bg-secondary">
                <h4 className="text-xl font-bold text-foreground">{content.bannerTitle}</h4>
                <p className="text-muted-foreground mt-1">{content.bannerSubtitle}</p>
              </div>
            </div>

            {/* Contact Preview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-border">
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="text-foreground font-semibold">{content.contactEmail}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="text-foreground font-semibold">{content.contactPhone}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
