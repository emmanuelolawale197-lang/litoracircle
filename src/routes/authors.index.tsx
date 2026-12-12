import { createFileRoute } from '@tanstack/react-router'
import { AuthorsPage } from '@/pages/Library'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/authors/')({
  head: () => pageHead("Meet the Authors", "Discover the writers behind the books on our shelves. Explore accurate biographies, supplied author photographs, and associated books.", '/authors'),
  component: AuthorsPage,
})

