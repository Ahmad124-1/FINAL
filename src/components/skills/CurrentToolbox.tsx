'use client'

import { FadeUp, Tag } from '@/components/shared'
import { currentToolbox } from '@/data'

export function CurrentToolbox() {
  return (
    <FadeUp className="mt-12 md:mt-16">
      <h3 className="text-xs font-medium uppercase tracking-[0.4em] text-text-muted mb-4">
        Current Toolbox
      </h3>
      <div className="flex flex-wrap gap-2">
        {currentToolbox.map((tool) => (
          <Tag key={tool}>{tool}</Tag>
        ))}
      </div>
    </FadeUp>
  )
}
