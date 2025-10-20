'use client'

import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/shared/ui/Table/table"

interface ProjectTask {
  id: string
  title: string
  description?: string
  completed: boolean
  type: 'PROJECT'
  progress?: number
  assignees?: string[]
  startDate?: Date
  endDate?: Date
}

/**
 * ProjectTaskTable — таблица задач проекта с информацией о прогрессе и участниках.
 */
export const ProjectTaskTable = ({ tasks }: { tasks: ProjectTask[] }) => {
  const formatDate = (date?: Date) =>
    date
      ? new Date(date).toLocaleDateString('ru-RU', {
          day: '2-digit',
          month: 'long',
          year: 'numeric',
        })
      : '—'

  return (
    <Table className="min-w-[800px]">
      <TableCaption>Проектные задачи ({tasks.length})</TableCaption>

      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>Название</TableHead>
          <TableHead>Описание</TableHead>
          <TableHead>Участники</TableHead>
          <TableHead>Прогресс</TableHead>
          <TableHead>Дата начала</TableHead>
          <TableHead>Дата завершения</TableHead>
          <TableHead>Статус</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {tasks.map((task) => (
          <TableRow
            key={task.id}
            data-state={task.completed ? 'selected' : undefined}
          >
            <TableCell>{task.id}</TableCell>
            <TableCell className="font-medium">{task.title}</TableCell>
            <TableCell className="text-muted-foreground">
              {task.description || '—'}
            </TableCell>
            <TableCell>
              {task.assignees?.length
                ? task.assignees.join(', ')
                : '—'}
            </TableCell>
            <TableCell>
              {typeof task.progress === 'number'
                ? `${task.progress}%`
                : '—'}
            </TableCell>
            <TableCell>{formatDate(task.startDate)}</TableCell>
            <TableCell>{formatDate(task.endDate)}</TableCell>
            <TableCell>
              {task.completed ? '🟩 Завершено' : '🟨 В работе'}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
