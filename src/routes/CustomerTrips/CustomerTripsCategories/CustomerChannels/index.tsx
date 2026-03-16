import CustomerChannels from '@/modules/CustomerTrips/CustomerTripsCategories/CustomerChannels'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/CustomerTrips/CustomerTripsCategories/CustomerChannels/',
)({
  component: CustomerChannels,
})

