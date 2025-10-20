'use client'

import { CalendarTask } from "@/entity/Task/model/model"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/shared/ui/Table/table"

/**
 * CalendarTaskTable — таблица для календарных задач, где важна дата события.
 */
export const CalendarTaskTable = ({ tasks }: { tasks: CalendarTask[] }) => {
  const formatDate = (date: Date) =>
    new Date(date).toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    })

  return (
    <Table className="min-w-[720px]">
      <TableCaption>Календарные задачи ({tasks.length})</TableCaption>

      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>Название</TableHead>
          <TableHead>Описание</TableHead>
          <TableHead>Место проведения</TableHead>
          <TableHead>Дата события</TableHead>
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
            <TableCell>{task.location || '—'}</TableCell>
            <TableCell>{formatDate(task.dueDate)}</TableCell>
            <TableCell>
              {task.completed ? '📅 Завершено' : '⏰ В ожидании'}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
