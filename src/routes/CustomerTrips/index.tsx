import CustomerTrips from '@/modules/CustomerTrips/CustomerTrips';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/CustomerTrips/')({
  component: CustomerTrips,
})
