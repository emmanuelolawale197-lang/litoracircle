import { createFileRoute } from '@tanstack/react-router'
import { ServicesPage } from '@/pages/Information'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/services')({
  head: () => pageHead("Author & Book Promotion Services", "Explore book promotion, author branding, reviews, editorial support, launch campaigns, and free editorial previews.", '/services'),
  component: ServicesPage,
})

