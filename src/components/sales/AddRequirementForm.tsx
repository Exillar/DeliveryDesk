import { useState } from 'react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '../ui/dialog'
import type { Requirement } from '../../lib/types'
import { useAuth } from '../../context/AuthContext'
import { Plus } from 'lucide-react'

interface AddRequirementFormProps {
  projectId: string
  onAdd: (req: Requirement) => void
}

export function AddRequirementForm({ projectId, onAdd }: AddRequirementFormProps) {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<Requirement['priority'] | ''>('')

  function handleSubmit() {
    if (!title || !description || !priority) return
    const req: Requirement = {
      id: `r${Date.now()}`,
      projectId,
      title,
      description,
      priority,
      status: 'gathered',
      addedBy: user!.id,
    }
    onAdd(req)
    setOpen(false)
    setTitle(''); setDescription(''); setPriority('')
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">
          <Plus className="size-3.5" />
          Add Requirement
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Requirement</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-3">
          <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
          <Select onValueChange={(v) => setPriority(v as Requirement['priority'])}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit} disabled={!title || !description || !priority}>
            Add Requirement
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
