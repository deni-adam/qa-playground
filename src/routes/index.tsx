import { createFileRoute } from '@tanstack/react-router'
import HeroSection from '../components/HeroSection'
import CategorySection from '#/components/CategorySection'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <main>
      <HeroSection />
      <CategorySection />
    </main>
  )
}
