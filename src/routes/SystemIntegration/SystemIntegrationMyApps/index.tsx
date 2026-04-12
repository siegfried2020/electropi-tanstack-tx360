import SystemIntegrationMyApps from '@/modules/SystemIntegration/SystemIntegrationMyApps/SystemIntegrationMyApps'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/SystemIntegration/SystemIntegrationMyApps/',
)({
  component: SystemIntegrationMyApps,
})

