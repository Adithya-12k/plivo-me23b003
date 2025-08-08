"use client"

import { useState } from 'react'
import { FileUpload } from '@/components/ui/FileUpload'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

export function ConversationAnalysis() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [result, setResult] = useState<any>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const processAudio = async () => {
    if (!selectedFiles.length) return
    
    setIsProcessing(true)
    const formData = new FormData()
    formData.append('audio', selectedFiles[0])
    
    try {
      const response = await fetch('/api/transcription', {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()
      setResult(data)
    } catch (error) {
      console.error('Error:', error)
    }
    setIsProcessing(false)
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Conversation Analysis</h2>
      
      <Card>
        <CardHeader>
          <CardTitle>Upload Audio</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <FileUpload
            onFileSelect={setSelectedFiles}
            acceptedFileTypes={['audio/wav', 'audio/mp3', 'audio/m4a']}
          />
          {selectedFiles.length > 0 && (
            <Button onClick={processAudio} disabled={isProcessing}>
              {isProcessing ? 'Processing...' : 'Process Audio'}
            </Button>
          )}
        </CardContent>
      </Card>

      {result && (
        <Card>
          <CardHeader>
            <CardTitle>Results</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold">Transcript</h3>
              <p className="bg-gray-50 p-4 rounded">{result.transcript}</p>
            </div>
            {result.diarization && (
              <div>
                <h3 className="font-semibold">Speaker Diarization</h3>
                {result.diarization.map((segment: any, index: number) => (
                  <div key={index} className="bg-gray-50 p-3 rounded mb-2">
                    <strong>{segment.speaker}:</strong> {segment.text}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
