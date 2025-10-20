'use client'

import { InformationTask } from "@/entity/Task/model/model"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/shared/ui/Table/table"

/**
 * InformationTaskTable — таблица для отображения задач типа INFORMATION.
 */
export const InformationTaskTable = ({
  tasks,
}: {
  tasks: InformationTask[]
}) => {
  return (
    <Table className="min-w-[700px]">
      <TableCaption>Количество пометок ({tasks.length})</TableCaption>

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
              {task.completed ? '✅ Прочитано' : '📄 К прочтению'}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
