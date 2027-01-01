import { createFileRoute } from '@tanstack/react-router'
import HeroSection from '../components/HeroSection'
import BenefitsBar from '../components/BenefitsBar'
import CategorySection from '#/components/CategorySection'
import BookSection from '../components/books/BookSection'
import { books } from '../data/books'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <main>
      <HeroSection />
      <BenefitsBar />
      <CategorySection />
      <BookSection title="Our Picks" books={books} showViewAll />
    </main>
  )
}
