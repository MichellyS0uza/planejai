/* eslint-disable simple-import-sort/imports */
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Trash2, ExternalLink, PieChart } from 'lucide-react'
import { useSimulationStorage, type ExtendedSimulationRecord } from '../hooks/useSimulationStorage'
import { calcMonthlySavings } from '../utils/simulation'

export function HistoryPage() {
  const navigate = useNavigate()
  const { getAllSimulations, deleteSimulation } = useSimulationStorage()
  
  // Inicialização direta do estado sem useEffect
  const [list, setList] = useState<ExtendedSimulationRecord[]>(() => getAllSimulations())

  const handleDelete = (id: string) => {
    deleteSimulation(id)
    setList((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Histórico de simulações
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Acompanhe o histórico de seus planos financeiros.
        </p>
      </header>

      {list.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border py-16 text-center">
          <p className="text-sm text-muted-foreground">
            Nenhuma simulação registrada no histórico.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {list.map((item) => {
            const monthlySavings = calcMonthlySavings(item)
            const formattedMonthly = monthlySavings.toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL',
            })

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm transition-all sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3.5 sm:w-1/4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400">
                    <PieChart size={22} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">
                      {item.goalName}
                    </h3>
                    <span className="text-xs text-muted-foreground">
                      {item.createdAt || 'Recentemente'}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 border-y border-border/50 py-3 sm:w-2/4 sm:border-y-0 sm:py-0">
                  <div>
                    <span className="block text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                      Custo da Meta
                    </span>
                    <strong className="text-xs font-bold text-foreground sm:text-sm">
                      {item.goalAmount}
                    </strong>
                  </div>

                  <div>
                    <span className="block text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                      Prazo
                    </span>
                    <strong className="text-xs font-bold text-foreground sm:text-sm">
                      {item.goalDeadline} meses
                    </strong>
                  </div>

                  <div>
                    <span className="block text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                      Economia Mensal
                    </span>
                    <strong className="text-xs font-bold text-foreground sm:text-sm">
                      {formattedMonthly}
                    </strong>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 sm:w-1/4">
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    title="Excluir simulação"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-red-500 transition-colors hover:bg-red-500/10 cursor-pointer"
                  >
                    <Trash2 size={18} />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate(`/resultado/${item.id}`)}
                    className="flex items-center gap-1.5 rounded-full border border-border bg-secondary-button px-4 py-2 text-xs font-semibold text-foreground transition-opacity hover:opacity-80 cursor-pointer"
                  >
                    <ExternalLink size={14} />
                    <span>Ver detalhes</span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </main>
  )
}