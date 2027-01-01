import { SimpleGrid } from '@chakra-ui/react'
import type { Book } from '../../data/books'
import BookCard from './BookCard'

type BookGridProps = {
  books: Book[]
  onAddToCart?: (bookId: string) => void
}

export default function BookGrid({ books, onAddToCart }: BookGridProps) {
  return (
    <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} gap={4}>
      {books.map((book) => (
        <BookCard key={book.id} book={book} onAddToCart={onAddToCart} />
      ))}
    </SimpleGrid>
  )
}
