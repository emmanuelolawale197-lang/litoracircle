import { createFileRoute } from '@tanstack/react-router'
import { PublicationDisclosurePage } from '@/pages/AuthorServices'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/publication-disclosure')({
 head: () => pageHead('Publication & promotion disclosure', 'Understand paid promotion, editorial independence, media distribution and placement limitations.', '/publication-disclosure'),
 component: PublicationDisclosurePage,
})
