import { createFileRoute } from '@tanstack/react-router'
import { LegalPage } from '@/pages/Legal'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/terms')({
  head: () => pageHead("Terms & Conditions", "Read the terms for using Litoracircle, sharing author and book material, enquiring about services, and participating in literary conversations.", '/terms'),
  component: () => <LegalPage kind="terms" />,
})

