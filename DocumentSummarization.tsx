"use client"

import { useState } from 'react'
import { FileUpload } from '@/components/ui/FileUpload'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'

export function DocumentSummarization() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [url, setUrl] = useState('')
  const [result, setResult] = useState<any>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const processDocument = async (type: 'file' | 'url') => {
    setIsProcessing(true)
    const formData = new FormData()
    
    if (type === 'file' && selectedFiles.length > 0) {
      formData.append('document', selectedFiles[0])
    } else if (type === 'url' && url) {
      formData.append('url', url)
    }
    
    try {
      const response = await fetch('/api/document-summary', {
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
      <h2 className="text-2xl font-bold">Document Summarization</h2>
      
      <Card>
        <CardHeader>
          <CardTitle>Upload Document</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <FileUpload
            onFileSelect={setSelectedFiles}
            acceptedFileTypes={['application/pdf', 'text/plain']}
          />
          {selectedFiles.length > 0 && (
            <Button onClick={() => processDocument('file')} disabled={isProcessing}>
              {isProcessing ? 'Processing...' : 'Summarize Document'}
            </Button>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Or Enter URL</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          {url && (
            <Button onClick={() => processDocument('url')} disabled={isProcessing}>
              {isProcessing ? 'Processing...' : 'Summarize URL'}
            </Button>
          )}
        </CardContent>
      </Card>

      {result && (
        <Card>
          <CardHeader>
            <CardTitle>Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 p-4 rounded">
              <p>{result.summary}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
