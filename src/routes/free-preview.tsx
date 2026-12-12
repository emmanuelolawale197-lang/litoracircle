import { createFileRoute } from '@tanstack/react-router'
import { FreePreviewPage } from '@/pages/AuthorServices'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/free-preview')({
 head: () => pageHead('Request a free author preview', 'Request interview prompts or a 15-minute voice session, a written feature and layout preview. No payment details required.', '/free-preview'),
 component: FreePreviewPage,
})
