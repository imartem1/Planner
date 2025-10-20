'use client'

import { OneDayTask } from "@/entity/Task/model/model"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/shared/ui/Table/table"

/**
 * OneDayTaskTable — таблица для задач одного дня (One-Day Tasks)
 */
export const OneDayTaskTable = ({ tasks }: { tasks: OneDayTask[] }) => {
  const formatDate = (date?: Date) =>
    date
      ? new Date(date).toLocaleDateString('ru-RU', {
          day: '2-digit',
          month: 'long',
          year: 'numeric',
        })
      : '—'

  return (
    <Table className="min-w-[680px]">
      <TableCaption>Задач ({tasks.length})</TableCaption>

      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>Название</TableHead>
          <TableHead>Описание</TableHead>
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
              {task.completed ? '✅ Выполнено' : '⏳ В процессе'}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
