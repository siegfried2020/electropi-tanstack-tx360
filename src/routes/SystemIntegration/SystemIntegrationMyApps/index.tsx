import SystemIntegraionMyApps from '@/modules/SystemIntegration/SystemIntegrationMyApps/SystemIntegraionMyApps'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/SystemIntegration/SystemIntegrationMyApps/',
)({
  component: SystemIntegraionMyApps,
})

