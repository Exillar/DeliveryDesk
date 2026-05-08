import { useState } from 'react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '../ui/dialog'
import type { WeeklyLog } from '../../lib/types'
import { useAuth } from '../../context/AuthContext'
import { Plus } from 'lucide-react'

interface WeeklyLogFormProps {
  projectId: string
  onAdd: (log: WeeklyLog) => void
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-gray-600">{label}</label>
      {children}
    </div>
  )
}

export function WeeklyLogForm({ projectId, onAdd }: WeeklyLogFormProps) {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const [week, setWeek] = useState('')
  const [done, setDone] = useState('')
  const [inProgress, setInProgress] = useState('')
  const [blockers, setBlockers] = useState('')
  const [percent, setPercent] = useState('')

  function reset() {
    setWeek(''); setDone(''); setInProgress(''); setBlockers(''); setPercent('')
  }

  function handleSubmit() {
    if (!week || !done || !inProgress || !percent) return
    onAdd({
      id: `wl${Date.now()}`,
      projectId,
      developerId: user!.id,
      weekNumber: parseInt(week, 10),
      weekStartDate: new Date().toISOString().slice(0, 10),
      workDone: done,
      workInProgress: inProgress,
      blockers,
      completionPercent: Math.min(100, Math.max(0, parseInt(percent, 10))),
    })
    setOpen(false)
    reset()
  }

  const isValid = week && done.trim() && inProgress.trim() && percent

  return (
    <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) reset() }}>
      <DialogTrigger asChild>
        <Button size="sm">
          <Plus className="size-3.5" />
          Add Weekly Log
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add Weekly Log</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4 py-1">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Week Number">
              <Select onValueChange={setWeek} value={week}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select week" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                    <SelectItem key={n} value={String(n)}>Week {n}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field label="Completion %">
              <Input
                type="number"
                placeholder="e.g. 65"
                value={percent}
                onChange={(e) => setPercent(e.target.value)}
                min={0}
                max={100}
              />
            </Field>
          </div>

          <Field label="Work Done This Week">
            <Textarea
              placeholder="Summarise what was completed…"
              value={done}
              onChange={(e) => setDone(e.target.value)}
              className="min-h-[80px] resize-none"
            />
          </Field>

          <Field label="Work In Progress">
            <Textarea
              placeholder="What is currently being worked on…"
              value={inProgress}
              onChange={(e) => setInProgress(e.target.value)}
              className="min-h-[80px] resize-none"
            />
          </Field>

          <Field label="Blockers (optional)">
            <Textarea
              placeholder="Any blockers or dependencies holding up progress…"
              value={blockers}
              onChange={(e) => setBlockers(e.target.value)}
              className="min-h-[60px] resize-none"
            />
          </Field>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => { setOpen(false); reset() }}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={!isValid}>
            Submit Log
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
