'use client'


import { BacklogTask } from "@/entity/Task/model/model"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/shared/ui/Table/table"


/**
 * BacklogTaskTable — таблица для задач, находящихся в бэклоге.
 */
export const BacklogTaskTable = ({ tasks }: { tasks: BacklogTask[] }) => {
  return (
    <Table className="min-w-[720px]">
      <TableCaption>Задачи в бэклоге ({tasks.length})</TableCaption>

      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>Название</TableHead>
          <TableHead>Описание</TableHead>
          <TableHead>Тип</TableHead>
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
            <TableCell>{task.type}</TableCell>
            <TableCell>
              {task.completed ? '🟢 Готово' : '🕓 В ожидании'}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
