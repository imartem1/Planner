import { FC } from "react";
import { Tasktype } from "@/entity/Task/model/model";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/Tabs/tabs";
import { InboxTaskTable } from "./Lists/InboxTaskTable";
import { InformationTaskTable } from "./Lists/InformationTaskTable";
import { IdeasTaskTable } from "./Lists/IdeasTaskTable";
import { WaitingTaskTable } from "./Lists/WaitingTaskTable";
import { CalendarTaskTable } from "./Lists/CalendarTaskTable";
import { OneDayTaskTable } from "./Lists/OneDayTaskTable";
import { ProjectTaskTable } from "./Lists/ProjectTaskTable";
import { BacklogTaskTable } from "./Lists/BacklogTaskTable";

export const TaskTabs: FC = () => {
  return <Tabs defaultValue={Tasktype.INBOX} className="fit-content">
  <TabsList>
    <TabsTrigger value={Tasktype.INBOX}>Инбокс</TabsTrigger>
    <TabsTrigger value={Tasktype.INFORMATION}>Справочные</TabsTrigger>
    <TabsTrigger value={Tasktype.IDEAS}>Идеи</TabsTrigger>
    <TabsTrigger value={Tasktype.WAITING}>Ожидание</TabsTrigger>
    <TabsTrigger value={Tasktype.CALENDAR}>Календарь</TabsTrigger>
    <TabsTrigger value={Tasktype.ONE_DAY}>Когда нибудь потом</TabsTrigger>
    <TabsTrigger value={Tasktype.PROJECT}>Проект</TabsTrigger>
    <TabsTrigger value={Tasktype.BACKLOG}>Бэклог</TabsTrigger>
  </TabsList>
  <TabsContent value={Tasktype.INBOX}><InboxTaskTable tasks={[]} /></TabsContent>
  <TabsContent value={Tasktype.INFORMATION}><InformationTaskTable tasks={[]} /></TabsContent>
  <TabsContent value={Tasktype.IDEAS}><IdeasTaskTable tasks={[]} /></TabsContent>
  <TabsContent value={Tasktype.WAITING}><WaitingTaskTable tasks={[]} /></TabsContent>
  <TabsContent value={Tasktype.CALENDAR}><CalendarTaskTable tasks={[]} /></TabsContent>
  <TabsContent value={Tasktype.ONE_DAY}><OneDayTaskTable tasks={[]} /></TabsContent>
  <TabsContent value={Tasktype.PROJECT}><ProjectTaskTable tasks={[]} /></TabsContent>
  <TabsContent value={Tasktype.BACKLOG}><BacklogTaskTable tasks={[]} /></TabsContent>

</Tabs>;
};
