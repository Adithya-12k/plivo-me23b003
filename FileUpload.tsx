"use client"

import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'

interface FileUploadProps {
  onFileSelect: (files: File[]) => void
  acceptedFileTypes?: string[]
  maxFiles?: number
}

export function FileUpload({ onFileSelect, acceptedFileTypes, maxFiles = 1 }: FileUploadProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    onFileSelect(acceptedFiles)
  }, [onFileSelect])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles,
    accept: acceptedFileTypes ? 
      Object.fromEntries(acceptedFileTypes.map(type => [type, []])) : 
      undefined,
  })

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
        isDragActive ? 'border-blue-400 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
      }`}
    >
      <input {...getInputProps()} />
      <p className="text-sm text-gray-600">
        {isDragActive ? (
          'Drop the files here...'
        ) : (
          'Drag & drop files here, or click to select'
        )}
      </p>
    </div>
  )
}
