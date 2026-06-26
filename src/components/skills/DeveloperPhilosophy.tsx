'use client'

import { FadeUp } from '@/components/shared/FadeUp'
import { developerPhilosophy } from '@/data'

export function DeveloperPhilosophy() {
  return (
    <FadeUp className="mt-20 md:mt-28">
      <div className="rounded-2xl border border-light-border bg-white p-6 md:p-8 lg:p-10">
        <h3 className="font-display text-xl md:text-2xl font-semibold text-text-primary mb-6 md:mb-8">
          My Approach to Software Engineering
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {developerPhilosophy.map((principle, i) => (
            <div key={i} className="flex gap-3">
              <span className="text-text-muted font-mono text-xs mt-1.5">{String(i + 1).padStart(2, '0')}</span>
              <p className="text-sm md:text-base text-text-secondary leading-relaxed">
                {principle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </FadeUp>
  )
}
