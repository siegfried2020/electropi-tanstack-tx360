import { createFileRoute } from '@tanstack/react-router'
import Strategy from '@/modules/Strategy/Strategy'

export const Route = createFileRoute('/')({
  component: Strategy,
})