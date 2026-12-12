import { createFileRoute } from '@tanstack/react-router'
import { VerifyUsPage } from '@/pages/AuthorServices'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/verify-us')({
 head: () => pageHead('Business information & verification', 'Verify LitoraCircle contact details, communications and service information.', '/verify-us'),
 component: VerifyUsPage,
})
