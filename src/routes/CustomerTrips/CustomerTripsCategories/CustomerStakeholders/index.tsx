import CustomerStakeholder from '@/modules/CustomerTrips/CustomerTripsCategories/CustomerStakeholder'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/CustomerTrips/CustomerTripsCategories/CustomerStakeholders/',
)({
  component: CustomerStakeholder,
})

