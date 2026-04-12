import SystemIntegraionMyApps from '@/modules/SystemIntegration/SystemIntegrationMyApps/SystemIntegrationMyApps'
import SystemIntegrationMyappsDetails from '@/modules/SystemIntegration/SystemIntegrationMyApps/SystemIntegrationMyappsDetails/SystemIntegrationMyappsDetails'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/SystemIntegration/SystemIntegrationMyApps/SystemIntegrationMyAppsDetails/',
)({
  component: SystemIntegrationMyappsDetails,
})

function RouteComponent() {
  return (
    <div>
      Hello
      "/SystemIntegration/SystemIntegrationMyApps/SystemIntegrationMyAppsDetails/"!
    </div>
  )
}
