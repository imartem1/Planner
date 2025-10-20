'use client'

import { WaitingTask } from "@/entity/Task/model/model"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/shared/ui/Table/table"

/**
 * WaitingTaskTable — таблица для задач, находящихся в ожидании (WAITING).
 */
export const WaitingTaskTable = ({ tasks }: { tasks: WaitingTask[] }) => {
  return (
    <Table className="min-w-[720px]">
      <TableCaption>Ожидаемые задачи ({tasks.length})</TableCaption>

      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>Название</TableHead>
          <TableHead>Описание</TableHead>
          <TableHead>Ответственный</TableHead>
          <TableHead>Дедлайн</TableHead>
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
            <TableCell>{task.owner}</TableCell>
            <TableCell>
              {task.completed ? '🟢 Завершено' : '🕓 В ожидании'}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
