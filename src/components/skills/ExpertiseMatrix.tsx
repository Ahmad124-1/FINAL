'use client'

import { FadeUp } from '@/components/shared/FadeUp'
import { expertiseMatrix } from '@/data'

const levelColors: Record<string, string> = {
  Comfortable: 'text-emerald-600 border-emerald-200 bg-emerald-50',
  Advanced: 'text-indigo-600 border-indigo-200 bg-indigo-50',
  Learning: 'text-amber-600 border-amber-200 bg-amber-50',
  Exploring: 'text-purple-600 border-purple-200 bg-purple-50',
}

export function ExpertiseMatrix() {
  return (
    <FadeUp className="mt-20 md:mt-28">
      <div className="rounded-2xl border border-light-border bg-white p-6 md:p-8 lg:p-10">
        <h3 className="font-display text-xl md:text-2xl font-semibold text-text-primary mb-6 md:mb-8">
          Engineering Capability
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {expertiseMatrix.map((item) => (
            <div key={item.title}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-text-secondary">{item.title}</span>
                <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${levelColors[item.level]}`}>
                  {item.level}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {item.skills.map((skill) => (
                  <span key={skill} className="rounded-full border border-light-border bg-secondary/30 px-2 py-1 text-[11px] font-medium text-text-secondary">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </FadeUp>
  )
}
