import { Box, Heading, Flex } from '@chakra-ui/react'
import { Link } from '@tanstack/react-router'
import { IoArrowForwardOutline } from 'react-icons/io5'
import type { Book } from '../../data/books'
import BookGrid from './BookGrid'

type BookSectionProps = {
  title: string
  books: Book[]
  showViewAll?: boolean
  onAddToCart?: (bookId: string) => void
}

export default function BookSection({
  title,
  books,
  showViewAll = false,
  onAddToCart,
}: BookSectionProps) {
  return (
    <Box as="section" width="100%">
      <Box
        maxW="1200px"
        mx="auto"
        px={{ base: 4, md: 8 }}
        py={{ base: 6, md: 10 }}
      >
        <Flex
          justifyContent="space-between"
          alignItems="center"
          wrap="wrap"
          gap={3}
          mb={6}
        >
          <Heading as="h2" fontSize="2xl" color="text.primary">
            {title}
          </Heading>

          {showViewAll && (
            <Box
              asChild
              color="brand.secondary"
              fontSize="sm"
              fontWeight="medium"
              display="inline-flex"
              alignItems="center"
              gap={2}
              _hover={{ textDecoration: 'underline' }}
            >
              <Link to="/books">
                View all
                <IoArrowForwardOutline aria-hidden="true" />
              </Link>
            </Box>
          )}
        </Flex>

        <BookGrid books={books} onAddToCart={onAddToCart} />
      </Box>
    </Box>
  )
}
