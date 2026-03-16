import CustomerPersonalities from '@/modules/CustomerTrips/CustomerTripsCategories/CustomerPersonalities'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/CustomerTrips/CustomerTripsCategories/CustomerPersonalities/',
)({
  component: CustomerPersonalities
})

