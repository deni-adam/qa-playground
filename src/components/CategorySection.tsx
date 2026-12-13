import { Box, Heading, SimpleGrid, Flex } from '@chakra-ui/react'
import CategoryCard from './CategoryCard'
import { categories } from '../data/categories'
import { Link } from '@tanstack/react-router'
import { IoArrowForwardOutline } from 'react-icons/io5'

export default function CategorySection() {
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
            Explore Categories
          </Heading>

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
            <Link to="/categories">
              View all categories
              <IoArrowForwardOutline aria-hidden="true" />
            </Link>
          </Box>
        </Flex>

        <SimpleGrid columns={{ base: 2, lg: 4 }} gap={4}>
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  )
}
