import CustomerPains from '@/modules/CustomerTrips/CustomerTripsCategories/CustomerPains'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/CustomerTrips/CustomerTripsCategories/CustomerPains/',
)({
  component: CustomerPains,
})


