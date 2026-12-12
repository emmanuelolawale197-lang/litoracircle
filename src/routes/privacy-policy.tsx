import { createFileRoute } from '@tanstack/react-router'
import { LegalPage } from '@/pages/Legal'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/privacy-policy')({
  head: () => pageHead("Privacy Policy", "Understand how Litoracircle handles form enquiries, email preferences, technical information, third-party services, and privacy requests.", '/privacy-policy'),
  component: () => <LegalPage kind="privacy" />,
})

