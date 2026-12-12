import { createFileRoute } from '@tanstack/react-router'
import { BooksPage } from '@/pages/Library'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/books/')({
  head: () => pageHead("Discover Books", "Explore the complete Litoracircle book collection with original covers, connected author profiles, genres, and considered reading perspectives.", '/books'),
  component: BooksPage,
})

