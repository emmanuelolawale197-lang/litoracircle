import { createFileRoute } from '@tanstack/react-router'
import { AuthorAgreementPage } from '@/pages/AuthorServices'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/author-agreement')({
 head: () => pageHead('Draft author agreement & approval policy', 'Review the draft framework for scope, rights, payment, revisions and written approval.', '/author-agreement'),
 component: AuthorAgreementPage,
})
