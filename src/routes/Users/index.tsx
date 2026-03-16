import Users from '@/modules/Users/Users'
import { createFileRoute } from '@tanstack/react-router'


export const Route = createFileRoute('/Users/')({
  component: Users,
})