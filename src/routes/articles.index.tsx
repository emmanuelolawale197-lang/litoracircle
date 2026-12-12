import { createFileRoute } from '@tanstack/react-router'
import { ArticlesPage } from '@/pages/Library'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/articles/')({
  head: () => pageHead("The Litoracircle Journal", "Essays on reading culture, thoughtful book reviews, writing perspectives, and ideas for a richer literary life.", '/articles'),
  component: ArticlesPage,
})

