import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const audioFile = formData.get('audio') as File
    
    if (!audioFile) {
      return NextResponse.json({ error: 'No audio file' }, { status: 400 })
    }

    // Transcribe with Whisper
    const transcription = await openai.audio.transcriptions.create({
      file: audioFile,
      model: 'whisper-1',
    })

    // Simple diarization (alternating speakers)
    const sentences = transcription.text.split(/[.!?]+/).filter(s => s.trim())
    const diarization = sentences.map((sentence, index) => ({
      speaker: index % 2 === 0 ? 'Speaker A' : 'Speaker B',
      text: sentence.trim(),
      start: index * 3,
      end: (index + 1) * 3
    }))

    return NextResponse.json({
      transcript: transcription.text,
      diarization,
      summary: 'Conversation summary generated'
    })
  } catch (error) {
    return NextResponse.json({ error: 'Processing failed' }, { status: 500 })
  }
}
