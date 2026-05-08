import { useNavigate } from 'react-router-dom'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { useAuth } from '../../context/AuthContext'

const roleColors: Record<string, string> = {
  sales: 'bg-purple-100 text-purple-700 border-purple-200',
  developer: 'bg-blue-100 text-blue-700 border-blue-200',
  management: 'bg-green-100 text-green-700 border-green-200',
}

export function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  if (!user) return null

  return (
    <nav className="sticky top-0 z-40 border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">
          <button
            onClick={() => navigate('/dashboard')}
            className="text-base font-semibold text-gray-900 hover:text-gray-600 transition-colors"
          >
            DeliverDesk
          </button>
          <div className="flex items-center gap-3">
            <span className="hidden sm:block text-sm text-gray-600">{user.name}</span>
            <Badge
              variant="outline"
              className={`capitalize font-medium ${roleColors[user.role]}`}
            >
              {user.role}
            </Badge>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
