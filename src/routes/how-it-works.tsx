import { createFileRoute } from '@tanstack/react-router'
import { HowItWorksPage } from '@/pages/AuthorServices'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/how-it-works')({
 head: () => pageHead('How it works', 'Follow the seven steps from your author enquiry to review, written approval and delivery.', '/how-it-works'),
 component: HowItWorksPage,
})
