'use client'

import { motion } from 'framer-motion'
import { Code2, Server, Database, Brain, Cloud, Wrench } from 'lucide-react'
import { StaggerContainer, StaggerItem } from '@/components/shared/FadeUp'
import { Tag } from '@/components/shared/Tag'
import { skillCategories } from '@/data'
import type { SkillCategory } from '@/types'

const iconMap: Record<string, React.ElementType> = {
  Code2,
  Server,
  Database,
  Brain,
  Cloud,
  Wrench,
}

function SkillCategoryCard({ category, index }: { category: SkillCategory; index: number }) {
  const Icon = iconMap[category.icon] || Wrench

  return (
    <StaggerItem delay={index * 0.12}>
      <div className="group rounded-2xl border border-light-border bg-white p-6 md:p-8 lg:p-10 transition-all duration-300 hover:-translate-y-1 hover:border-text-primary/10 hover:shadow-md">
        <div className="flex items-start gap-4 md:gap-5">
          <div className="flex h-10 w-10 md:h-11 md:w-11 items-center justify-center rounded-lg border border-light-border bg-secondary/50 text-text-secondary transition-colors duration-300 group-hover:border-text-primary/20 group-hover:text-text-primary">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-display text-base md:text-lg font-semibold text-text-primary mb-2">
              {category.title}
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              {category.description}
            </p>
            <div className="flex flex-wrap gap-1.5 md:gap-2">
              {category.technologies.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </div>
          </div>
        </div>
      </div>
    </StaggerItem>
  )
}

export function SkillsGrid() {
  return (
    <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
      {skillCategories.map((category, i) => (
        <SkillCategoryCard key={category.id} category={category} index={i} />
      ))}
    </StaggerContainer>
  )
}

export function SkillsHeader() {
  return (
    <div className="flex flex-col gap-4 mb-12 md:mb-16">
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className="text-xs font-medium uppercase tracking-[0.4em] text-text-muted"
      >
        Skills
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
        className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary"
      >
        Technologies I Build With
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
        className="max-w-2xl text-base md:text-lg text-text-secondary leading-relaxed"
      >
        Every technology is simply a tool. I choose the right one based on the problem, not because it&apos;s popular. The goal is always to deliver reliable, maintainable solutions.
      </motion.p>
    </div>
  )
}
