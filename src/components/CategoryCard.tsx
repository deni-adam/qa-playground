import { Box, Text, Icon, VStack } from '@chakra-ui/react'
import type { Category, CategorySlug } from '../data/categories'
import {
  IoLeafOutline,
  IoFlowerOutline,
  IoTimeOutline,
  IoHeartOutline,
} from 'react-icons/io5'
import type { IconType } from 'react-icons'

type CategoryCardProps = {
  category: Category
}

type CategoryStyle = {
  icon: IconType
  bg: string
  iconColor: string
}

const categoryStyles: Record<CategorySlug, CategoryStyle> = {
  'personal-growth': {
    icon: IoLeafOutline,
    bg: 'pastel.mint',
    iconColor: 'pastel.mintDark',
  },
  mindfulness: {
    icon: IoFlowerOutline,
    bg: 'pastel.lavender',
    iconColor: 'pastel.lavenderDark',
  },
  productivity: {
    icon: IoTimeOutline,
    bg: 'pastel.blue',
    iconColor: 'brand.secondary',
  },
  relationships: {
    icon: IoHeartOutline,
    bg: 'pastel.peach',
    iconColor: 'pastel.peachDark',
  },
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const style = categoryStyles[category.slug]

  return (
    <Box
      bg={style.bg}
      borderRadius="xl"
      p={6}
      minH="140px"
      height="100%"
      display="flex"
      alignItems="center"
      justifyContent="center"
      textAlign="center"
    >
      <VStack gap={3}>
        <Icon
          as={style.icon}
          boxSize="36px"
          color={style.iconColor}
          aria-hidden="true"
        />

        <Text fontWeight="semibold" color="text.primary">
          {category.name}
        </Text>
      </VStack>
    </Box>
  )
}
