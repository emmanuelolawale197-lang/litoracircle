import { createFileRoute } from '@tanstack/react-router'
import { ContactPage } from '@/pages/Information'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/contact')({
  head: () => pageHead("Contact Litoracircle", "Contact Litoracircle about books, author promotion, events, or collaboration. Email hello@litoracircle.live or call +44 7412933636.", '/contact'),
  component: ContactPage,
})
