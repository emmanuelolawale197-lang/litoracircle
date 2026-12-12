import { createFileRoute } from '@tanstack/react-router'
import { FAQPage } from '@/pages/Information'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/faq')({
  head: () => pageHead("Frequently Asked Questions", "Clear answers about joining Litoracircle, submitting books, author promotion, literary events, and free editorial previews.", '/faq'),
  component: FAQPage,
})

