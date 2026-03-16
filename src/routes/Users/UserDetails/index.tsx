import UserDetails from '@/modules/Users/UserDetails'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/Users/UserDetails/')({
  component: UserDetails,
})

