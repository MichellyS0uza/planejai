import { useInsight } from '../../../hooks/useInsight'
import { useSimulationStorage } from '../../../hooks/useSimulationStorage'
import { Content } from '../Insights/Content'
import { Error } from '../Insights/Error'

interface AIInsightCardProps {
  simulationId: string
}

export function AIInsightsCard({ simulationId }: AIInsightCardProps) {
  const { insight, isLoading, error, fetchInsight } = useInsight(simulationId)
  const { getFormData } = useSimulationStorage()

  const simulationData = getFormData(simulationId)

  return (
    <div className="bg-card order-2 rounded-2xl p-6 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)] lg:order-1 lg:col-span-2">
      <div className="mb-3 flex items-center gap-1.5">
        <span>✨</span>
        <span className="text-primary text-xs font-semibold tracking-widest uppercase">
          Insight Financeiro Personalizado
        </span>
      </div>

      {isLoading && (
        <div className="flex flex-col gap-2" aria-label="Carregando insight">
          {Array.from({ length: 11 }, (_, index) => (
            <div
              key={index}
              className="h-4 w-full animate-pulse rounded-lg bg-skeleton-base last:w-3/4"
            />
          ))}
        </div>
      )}

      {!isLoading && error && (
        <Error
          simulationId={simulationId}
          message={error}
          onRetry={() => {
            fetchInsight(simulationId)
          }}
        />
      )}

      {!isLoading && insight && !error && (
        <Content
          simulationId={simulationId}
          goalTitle={simulationData?.goalName}
          insight={insight}
        />
      )}
    </div>
  )
}