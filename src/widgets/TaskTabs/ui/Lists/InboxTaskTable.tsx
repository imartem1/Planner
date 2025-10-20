'use client'

import { InboxTask } from "@/entity/Task/model/model"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/shared/ui/Table/table"


interface InboxTaskTableProps {
  tasks: InboxTask[]
}

export const InboxTaskTable = ({ tasks }: InboxTaskTableProps) => {
  return (
    <Table className="min-w-[600px]">
      <TableCaption>Задачи во входящих ({tasks.length})</TableCaption>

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
              {task.completed ? '✅ Выполнено' : '🕓 В работе'}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
