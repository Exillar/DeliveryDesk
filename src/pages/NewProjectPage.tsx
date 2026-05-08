import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { Navbar } from '../components/shared/Navbar'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Textarea } from '../components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select'
import { useAuth } from '../context/AuthContext'
import { mockUsers, addProject } from '../lib/mockData'
import type { Project } from '../lib/types'

export default function NewProjectPage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  if (!user || user.role !== 'sales') return <Navigate to="/dashboard" replace />

  const developers = mockUsers.filter((u) => u.role === 'developer')

  const [name, setName] = useState('')
  const [clientName, setClientName] = useState('')
  const [description, setDescription] = useState('')
  const [startDate, setStartDate] = useState('')
  const [expectedEndDate, setExpectedEndDate] = useState('')
  const [assignedDeveloper, setAssignedDeveloper] = useState('')

  const isValid = name && clientName && startDate && expectedEndDate && assignedDeveloper

  function handleSubmit() {
    if (!isValid) return
    const newProject: Project = {
      id: `p${Date.now()}`,
      name,
      clientName,
      description,
      status: 'active',
      startDate,
      expectedEndDate,
      createdBy: user!.id,
      assignedDeveloper,
    }
    addProject(newProject)
    navigate(`/projects/${newProject.id}`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-2xl px-4 sm:px-6 py-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">New Project</h2>
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-sm">Project Details</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1 block">Project Name</label>
              <Input
                placeholder="e.g. Zenco Retail Platform"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1 block">Client Name</label>
              <Input
                placeholder="e.g. Zenco Retail"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1 block">Description</label>
              <Textarea
                placeholder="Brief overview of the project scope and goals..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Start Date</label>
                <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Expected End Date</label>
                <Input type="date" value={expectedEndDate} onChange={(e) => setExpectedEndDate(e.target.value)} />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1 block">Assign Developer</label>
              <Select onValueChange={setAssignedDeveloper}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a developer" />
                </SelectTrigger>
                <SelectContent>
                  {developers.map((d) => (
                    <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-3 pt-2">
              <Button onClick={handleSubmit} disabled={!isValid} className="flex-1">
                Create Project
              </Button>
              <Button variant="outline" onClick={() => navigate('/dashboard')}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

