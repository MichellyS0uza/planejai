import { GoogleGenerativeAI } from '@google/generative-ai'

export interface InsightData {
  feasibility: {
    status: 'viable' | 'needs_adjustment' | 'unfeasible'
    content: string
  }
  diagnosis: {
    content: string
  }
  suggestions: {
    items: string[]
  }
  extraIncome: {
    items: string[]
  }
  investment: {
    items: string[]
  }
  motivation: {
    content: string
  }
}

export interface ChatMessage {
  id: string
  sender: 'user' | 'ai'
  text: string
  createdAt: string
}

const apiKey = import.meta.env.VITE_GEMINI_API_KEY
const genAI = new GoogleGenerativeAI(apiKey || '')

export const getInsight = async (prompt: string): Promise<InsightData> => {
  if (!apiKey) throw new Error('API Key do Gemini não configurada.')

  const model = genAI.getGenerativeModel({
    model: 'gemini-3.1-flash-lite',
    generationConfig: {
      responseMimeType: 'application/json',
    },
  })

  const result = await model.generateContent(prompt)
  const response = await result.response
  const rawText = response.text()

  if (!rawText) throw new Error('Sem resposta da IA.')

  const cleanedText = rawText.replace(/```json\s*|```/g, '').trim()
  return JSON.parse(cleanedText) as InsightData
}

export const askFinancialMentor = async (
  simulationContext: string,
  history: ChatMessage[],
  newQuestion: string,
): Promise<string> => {
  if (!apiKey) throw new Error('API Key do Gemini não configurada.')

  const model = genAI.getGenerativeModel({
    model: 'gemini-3.1-flash-lite',
  })

  const formattedHistory = history
    .map((msg) => `${msg.sender === 'user' ? 'Usuário' : 'Mentor'}: ${msg.text}`)
    .join('\n')

  const prompt = `
Você é um educador financeiro empático, prático e direto.
Contexto da simulação do usuário:
${simulationContext}

Histórico da conversa:
${formattedHistory}

Nova pergunta do usuário:
${newQuestion}

Responda de forma clara, motivadora e focada no objetivo financeiro dele, sem floreios desnecessários.
`

  const result = await model.generateContent(prompt)
  const response = await result.response
  return response.text().trim()
}