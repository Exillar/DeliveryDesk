import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { useAuth } from '../context/AuthContext'
import { mockUsers } from '../lib/mockData'
import type { User } from '../lib/types'

const roleColors: Record<string, string> = {
  sales: 'bg-purple-100 text-purple-700 border-purple-200',
  developer: 'bg-blue-100 text-blue-700 border-blue-200',
  management: 'bg-green-100 text-green-700 border-green-200',
}

const roleDescriptions: Record<string, string> = {
  sales: 'Create projects and log client requirements.',
  developer: 'Track weekly progress and report blockers.',
  management: 'View full project health across all work.',
}

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()

  function handleLogin(user: User) {
    login(user)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">DeliverDesk</h1>
        <p className="mt-1 text-sm text-gray-500">Select a user to continue</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 w-full max-w-3xl">
        {mockUsers.map((user) => (
          <Card key={user.id} className="bg-white">
            <CardHeader>
              <CardTitle className="text-base">{user.name}</CardTitle>
              <Badge
                variant="outline"
                className={`w-fit capitalize font-medium ${roleColors[user.role]}`}
              >
                {user.role}
              </Badge>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <p className="text-xs text-gray-500">{roleDescriptions[user.role]}</p>
              <Button onClick={() => handleLogin(user)} className="w-full">
                Login as {user.name.split(' ')[0]}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
