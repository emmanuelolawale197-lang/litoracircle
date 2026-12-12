import { createFileRoute } from '@tanstack/react-router'
import { PricingPage } from '@/pages/AuthorServices'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/pricing')({
 head: () => pageHead('Pricing & service packages', 'Compare Basic $100 USD, Standard $200 USD and Premium $350 USD author features. Free preview, with payment only after written approval.', '/pricing'),
 component: PricingPage,
})
