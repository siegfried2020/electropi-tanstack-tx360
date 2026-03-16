import CustomerIdeas from '@/modules/CustomerTrips/CustomerTripsCategories/CustomerIdeas'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/CustomerTrips/CustomerTripsCategories/CustomerIdeas/',
)({
  component: CustomerIdeas,
})

