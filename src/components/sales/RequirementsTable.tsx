import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { PriorityBadge, RequirementStatusBadge } from '../shared/StatusBadge'
import type { Requirement } from '../../lib/types'

export function RequirementsTable({ requirements }: { requirements: Requirement[] }) {
  if (requirements.length === 0) {
    return <p className="text-sm text-gray-400 italic py-4">No requirements added yet.</p>
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead className="hidden sm:table-cell">Description</TableHead>
          <TableHead>Priority</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {requirements.map((req) => (
          <TableRow key={req.id}>
            <TableCell className="font-medium text-gray-800 max-w-[140px] truncate">{req.title}</TableCell>
            <TableCell className="hidden sm:table-cell text-gray-500 max-w-[200px]">
              <span className="line-clamp-2 whitespace-normal">{req.description}</span>
            </TableCell>
            <TableCell><PriorityBadge priority={req.priority} /></TableCell>
            <TableCell><RequirementStatusBadge status={req.status} /></TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
