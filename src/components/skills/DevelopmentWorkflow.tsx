'use client'

import { Search, FileText, Layers, Code2, CheckCircle, Rocket, TrendingUp } from 'lucide-react'
import { FadeUp } from '@/components/shared/FadeUp'
import { workflowSteps } from '@/data'

const iconMap: Record<string, React.ElementType> = {
  Search,
  FileText,
  Layers,
  Code2,
  CheckCircle,
  Rocket,
  TrendingUp,
}

export function DevelopmentWorkflow() {
  return (
    <FadeUp className="mt-20 md:mt-28">
      <h3 className="font-display text-xl md:text-2xl font-semibold text-text-primary mb-6 md:mb-8">
        Development Workflow
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-3 md:gap-4">
        {workflowSteps.map((step, i) => {
          const Icon = iconMap[step.icon]
          if (!Icon) return null

          return (
            <FadeUp key={step.step} delay={i * 0.05}>
              <div className="group flex flex-col items-center text-center p-4 md:p-5 rounded-xl border border-light-border bg-white transition-all duration-300 hover:border-text-primary/10 hover:shadow-md">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-light-border bg-secondary/50 mb-3 transition-colors duration-300 group-hover:border-text-primary/20 group-hover:text-text-primary">
                  <Icon className="h-5 w-5 text-text-secondary" aria-hidden="true" />
                </div>
                <span className="text-xs font-display font-semibold text-text-primary mb-1">{step.step}</span>
                <span className="text-[11px] text-text-muted leading-relaxed">{step.description}</span>
              </div>
            </FadeUp>
          )
        })}
      </div>
    </FadeUp>
  )
}
