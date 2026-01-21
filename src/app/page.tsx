import Hero from '@/components/Hero'
import ExperienceTimeline from '@/components/ExperienceTimeline'
import ProjectShowcase from '@/components/ProjectShowcase'
import SkillsBentoGrid from '@/components/SkillsBentoGrid'

export default function Home() {
  return (
    <main>
      <Hero />
      <ExperienceTimeline />
      <ProjectShowcase />
      <SkillsBentoGrid />
    </main>
  )
}
