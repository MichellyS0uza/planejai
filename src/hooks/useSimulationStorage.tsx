import {
  type SimulationFormData,
  type SimulationRecord,
} from '../data/simulation'
import type { ChatMessage, InsightData } from '../services/aiService'

const LOCAL_STORAGE_KEY = 'simulation-data'

export type ExtendedSimulationRecord = SimulationRecord & {
  createdAt?: string
  chatHistory?: ChatMessage[]
  insight?: InsightData
}

export const useSimulationStorage = () => {
  const saveFormData = (formData: SimulationFormData) => {
    const id = crypto.randomUUID()
    const record = {
      ...(formData as unknown as SimulationRecord),
      id,
      createdAt: new Date().toLocaleDateString('pt-BR'),
      chatHistory: [],
    } as unknown as ExtendedSimulationRecord

    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)
    const savedData = storage ? (JSON.parse(storage) as ExtendedSimulationRecord[]) : []

    localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify([...savedData, record]),
    )

    return id
  }

  const getAllSimulations = (): ExtendedSimulationRecord[] => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (!storage) return []
    try {
      const parsed = JSON.parse(storage) as ExtendedSimulationRecord[]
      return [...parsed].reverse()
    } catch {
      return []
    }
  }

  const getFormData = (id: string): ExtendedSimulationRecord | null => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (!storage) return null

    try {
      const savedData = JSON.parse(storage) as ExtendedSimulationRecord[]
      return savedData.find((record) => record.id === id) || null
    } catch {
      return null
    }
  }

  const deleteSimulation = (id: string) => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (!storage) return

    const savedData = JSON.parse(storage) as ExtendedSimulationRecord[]
    const updated = savedData.filter((record) => record.id !== id)
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated))
  }

  const addChatMessage = (id: string, message: ChatMessage) => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (!storage) return

    const savedData = JSON.parse(storage) as ExtendedSimulationRecord[]
    const updated = savedData.map((record) => {
      if (record.id === id) {
        return {
          ...record,
          chatHistory: [...(record.chatHistory || []), message],
        }
      }
      return record
    })

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated))
  }

  const updateSimulation = (id: string, data: ExtendedSimulationRecord) => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)
    const savedData = storage ? (JSON.parse(storage) as ExtendedSimulationRecord[]) : []

    const updated = savedData.map((record) =>
      record.id === id ? { ...data } : record,
    )

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated))
  }

  return {
    saveFormData,
    getAllSimulations,
    getFormData,
    deleteSimulation,
    addChatMessage,
    updateSimulation,
  }
}