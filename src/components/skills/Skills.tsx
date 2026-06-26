'use client'

import { Container } from '@/components/layout/Container'
import { SkillsHeader, SkillsGrid } from './SkillsGrid'
import { ExpertiseMatrix } from './ExpertiseMatrix'
import { DeveloperPhilosophy } from './DeveloperPhilosophy'
import { CurrentToolbox } from './CurrentToolbox'
import { DevelopmentWorkflow } from './DevelopmentWorkflow'
import { FeaturedSpecializations } from './FeaturedSpecializations'
import { SoftSkills } from './SoftSkills'

export default function Skills() {
  return (
    <section id="skills" className="bg-secondary py-24 md:py-32">
      <Container>
        <SkillsHeader />
        <SkillsGrid />
        <ExpertiseMatrix />
        <DeveloperPhilosophy />
        <CurrentToolbox />
        <DevelopmentWorkflow />
        <FeaturedSpecializations />
        <SoftSkills />
      </Container>
    </section>
  )
}
