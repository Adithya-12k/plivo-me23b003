"use client"

import { useState } from 'react'
import { Select } from '@/components/ui/Select'
import { ConversationAnalysis } from '@/components/skills/ConversationAnalysis'
import { ImageAnalysis } from '@/components/skills/ImageAnalysis'
import { DocumentSummarization } from '@/components/skills/DocumentSummarization'

const skills = [
  { value: '', label: 'Select an AI Skill' },
  { value: 'conversation', label: 'Conversation Analysis' },
  { value: 'image', label: 'Image Analysis' },
  { value: 'document', label: 'Document Summarization' },
]

export function SkillSelector() {
  const [selectedSkill, setSelectedSkill] = useState('')

  const renderSkillComponent = () => {
    switch (selectedSkill) {
      case 'conversation':
        return <ConversationAnalysis />
      case 'image':
        return <ImageAnalysis />
      case 'document':
        return <DocumentSummarization />
      default:
        return (
          <div className="text-center py-12">
            <h3 className="text-lg font-semibold mb-2">Choose Your AI Adventure</h3>
            <p className="text-gray-600">Select an AI skill from the dropdown above.</p>
          </div>
        )
    }
  }

  return (
    <div className="space-y-6">
      <Select
        options={skills}
        value={selectedSkill}
        onChange={(e) => setSelectedSkill(e.target.value)}
      />
      <div className="bg-white rounded-xl border p-6 min-h-[400px]">
        {renderSkillComponent()}
      </div>
    </div>
  )
}
