"use client"

import { useState } from 'react'
import { FileUpload } from '@/components/ui/FileUpload'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

export function ImageAnalysis() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [result, setResult] = useState<any>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const processImage = async () => {
    if (!selectedFiles.length) return
    
    setIsProcessing(true)
    const formData = new FormData()
    formData.append('image', selectedFiles[0])
    
    try {
      const response = await fetch('/api/image-analysis', {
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
      <h2 className="text-2xl font-bold">Image Analysis</h2>
      
      <Card>
        <CardHeader>
          <CardTitle>Upload Image</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <FileUpload
            onFileSelect={setSelectedFiles}
            acceptedFileTypes={['image/jpeg', 'image/png', 'image/webp']}
          />
          {selectedFiles.length > 0 && (
            <Button onClick={processImage} disabled={isProcessing}>
              {isProcessing ? 'Analyzing...' : 'Analyze Image'}
            </Button>
          )}
        </CardContent>
      </Card>

      {result && (
        <Card>
          <CardHeader>
            <CardTitle>Analysis Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 p-4 rounded">
              <p>{result.description}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
