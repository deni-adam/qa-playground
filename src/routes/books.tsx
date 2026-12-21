import { createFileRoute } from '@tanstack/react-router'
import { getBooks } from '../features/books/books.functions'

export const Route = createFileRoute('/books')({
  loader: () => getBooks(),
  component: BooksPage,
})

function BooksPage() {
  const books = Route.useLoaderData()

  return (
    <section>
      <h1>Books</h1>
      <ul>
        {books.map((book) => (
          <li key={book.id}>{book.title}</li>
        ))}
      </ul>
    </section>
  )
}
