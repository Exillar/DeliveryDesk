import type { Role } from '../../lib/types'
import { useAuth } from '../../context/AuthContext'

interface RoleGuardProps {
  allowed: Role[]
  children: React.ReactNode
}

export function RoleGuard({ allowed, children }: RoleGuardProps) {
  const { user } = useAuth()
  if (!user || !allowed.includes(user.role)) return null
  return <>{children}</>
}
