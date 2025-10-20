'use client'

import { IdeasTask } from "@/entity/Task/model/model"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/shared/ui/Table/table"

/**
 * IdeasTaskTable — таблица для задач типа IDEAS.
 */
export const IdeasTaskTable = ({ tasks }: { tasks: IdeasTask[] }) => {
  return (
    <Table className="min-w-[720px]">
      <TableCaption>Идеи и предложения ({tasks.length})</TableCaption>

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
              {task.completed ? '💡 Реализовано' : '✨ В процессе'}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
