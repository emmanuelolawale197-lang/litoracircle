import { createFileRoute } from '@tanstack/react-router'
import { AuthorApprovalPage } from '@/pages/AuthorServices'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/author-approval')({
 head: () => pageHead('Author approval process', 'Understand factual checks, revisions, written author approval and independent editorial decisions.', '/author-approval'),
 component: AuthorApprovalPage,
})
