'use client'

import { FadeUp } from '@/components/shared/FadeUp'
import { softSkills } from '@/data'

export function SoftSkills() {
  return (
    <FadeUp className="mt-20 md:mt-28">
      <h3 className="font-display text-xl md:text-2xl font-semibold text-text-primary mb-6 md:mb-8">
        Soft Skills
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {softSkills.map((skill, i) => (
          <FadeUp key={skill} delay={i * 0.05}>
            <div className="flex items-center gap-3 rounded-xl border border-light-border bg-white p-4 transition-all duration-300 hover:border-text-primary/10">
              <div className="h-2 w-2 rounded-full bg-text-primary/20" />
              <span className="text-sm font-medium text-text-secondary">{skill}</span>
            </div>
          </FadeUp>
        ))}
      </div>
    </FadeUp>
  )
}
