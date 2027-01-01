import {
  Box,
  Image,
  Text,
  Button,
  Badge,
  Flex,
  HStack,
  VStack,
} from '@chakra-ui/react'
import type { Book } from '../../data/books'

type BookCardProps = {
  book: Book
  onAddToCart?: (bookId: string) => void
}

const priceFormatter = new Intl.NumberFormat('en-IE', {
  style: 'currency',
  currency: 'EUR',
})

export default function BookCard({ book, onAddToCart }: BookCardProps) {
  const isInStock = book.stockQuantity > 0
  const isOnSale = book.discountPercent > 0

  const finalPrice = book.price * (1 - book.discountPercent / 100)

  return (
    <Box
      as="article"
      bg="background.surface"
      borderWidth="1px"
      borderColor="border.default"
      borderRadius="lg"
      p={4}
      height="100%"
      display="flex"
      flexDirection="column"
      gap={3}
    >
      <Box
        position="relative"
        bg="background.subtle"
        borderRadius="md"
        h={{ base: '160px', md: '200px' }}
        p={3}
      >
        <Image
          src={book.coverUrl}
          alt={`Cover of ${book.title}`}
          width="100%"
          height="100%"
          objectFit="contain"
          loading="lazy"
        />

        {book.isBestseller && (
          <Badge
            position="absolute"
            top={2}
            left={2}
            bg="brand.primary"
            color="text.onBrand"
            borderRadius="full"
            fontSize="xs"
            fontWeight="medium"
          >
            Bestseller
          </Badge>
        )}
      </Box>

      <VStack align="stretch" gap={1} flex={1}>
        <Text
          as="h3"
          fontFamily="heading"
          fontSize="md"
          fontWeight="semibold"
          color="text.primary"
          lineClamp={2}
        >
          {book.title}
        </Text>

        <Text fontSize="sm" color="text.secondary">
          {book.authors.join(', ')}
        </Text>
      </VStack>

      <Flex direction="column" gap={2}>
        <HStack gap={2} flexWrap="wrap">
          <Text fontSize="lg" fontWeight="semibold" color="text.primary">
            {priceFormatter.format(finalPrice)}
          </Text>

          {isOnSale && (
            <Text
              fontSize="sm"
              color="text.secondary"
              textDecoration="line-through"
              aria-label={`Original price ${priceFormatter.format(book.price)}`}
            >
              {priceFormatter.format(book.price)}
            </Text>
          )}
        </HStack>

        <Text fontSize="sm" color="text.secondary">
          {isInStock ? 'In stock' : 'Out of stock'}
        </Text>

        <Button
          width="100%"
          minH="44px"
          bg="brand.primary"
          color="text.onBrand"
          borderRadius="md"
          fontWeight="medium"
          _hover={{ bg: 'action.primaryHover' }}
          _focusVisible={{
            outline: '2px solid',
            outlineColor: 'focus.ring',
            outlineOffset: '2px',
          }}
          disabled={!isInStock || !onAddToCart}
          onClick={() => onAddToCart?.(book.id)}
          aria-label={`Add ${book.title} to cart`}
        >
          Add to cart
        </Button>
      </Flex>
    </Box>
  )
}
