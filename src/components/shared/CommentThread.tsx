import { useState } from 'react'
import { Button } from '../ui/button'
import { Textarea } from '../ui/textarea'
import { Badge } from '../ui/badge'
import { useAuth } from '../../context/AuthContext'
import { mockUsers, addComment } from '../../lib/mockData'
import type { Comment } from '../../lib/types'
import { getUserById, formatTimeAgo } from '../../lib/utils'
import { Send } from 'lucide-react'

const roleColors: Record<string, string> = {
  sales:      'bg-purple-100 text-purple-700 border-purple-200',
  developer:  'bg-blue-100 text-blue-700 border-blue-200',
  management: 'bg-green-100 text-green-700 border-green-200',
}

const avatarColors: Record<string, string> = {
  sales:      'bg-purple-100 text-purple-700',
  developer:  'bg-blue-100 text-blue-700',
  management: 'bg-green-100 text-green-700',
}

interface CommentThreadProps {
  projectId: string
  initialComments: Comment[]
}

export function CommentThread({ projectId, initialComments }: CommentThreadProps) {
  const { user } = useAuth()
  const [comments, setComments] = useState<Comment[]>(initialComments)
  const [text, setText] = useState('')

  function handlePost() {
    if (!text.trim() || !user) return
    const newComment: Comment = {
      id: `c${Date.now()}`,
      projectId,
      userId: user.id,
      text: text.trim(),
      createdAt: new Date().toISOString(),
    }
    addComment(newComment)
    setComments((prev) => [...prev, newComment])
    setText('')
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-100">
        <h3 className="text-sm font-semibold text-gray-800">
          Discussion
          {comments.length > 0 && (
            <span className="ml-2 text-xs font-normal text-gray-400">{comments.length}</span>
          )}
        </h3>
      </div>

      <div className="divide-y divide-gray-50">
        {comments.length === 0 && (
          <p className="px-4 py-5 text-sm text-gray-400 italic">No comments yet. Start the discussion.</p>
        )}
        {comments.map((comment) => {
          const author = getUserById(mockUsers, comment.userId)
          if (!author) return null
          const initials = author.name.split(' ').map((n) => n[0]).join('').slice(0, 2)
          return (
            <div key={comment.id} className="flex gap-3 px-4 py-3.5">
              <div className={`size-7 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 mt-0.5 ${avatarColors[author.role]}`}>
                {initials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-gray-800">{author.name}</span>
                  <Badge variant="outline" className={`text-xs capitalize font-medium ${roleColors[author.role]}`}>
                    {author.role}
                  </Badge>
                  <span className="text-xs text-gray-400 ml-auto">{formatTimeAgo(comment.createdAt)}</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{comment.text}</p>
              </div>
            </div>
          )
        })}
      </div>

      {user && (
        <div className="px-4 py-3 border-t border-gray-100 bg-gray-50/50">
          <div className="flex gap-2">
            <Textarea
              placeholder="Add a comment…"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="min-h-[36px] resize-none bg-white text-sm"
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handlePost() } }}
            />
            <Button size="icon" onClick={handlePost} disabled={!text.trim()} className="shrink-0 self-end">
              <Send className="size-3.5" />
            </Button>
          </div>
          <p className="text-xs text-gray-400 mt-1.5">Enter to post · Shift+Enter for new line</p>
        </div>
      )}
    </div>
  )
}
