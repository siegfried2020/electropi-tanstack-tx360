import SystemIntegration from '@/modules/SystemIntegration/SystemIntegration'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/SystemIntegration/')({
  component: SystemIntegration,
})

