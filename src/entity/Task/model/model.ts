enum Tasktype {
  INBOX = 'inpox',
  INFORMATION = 'information',
  IDEAS = 'ideas',
  WAITING = 'waiting',
  CALENDAR = 'calendar',
  ONE_DAY = 'one_day',
  BACKLOG = 'backlog',
  PROJECT = 'project',
}

interface Task<T extends Tasktype> {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  type: T;
}

interface InboxTask extends Task<Tasktype.INBOX> {}

interface InformationTask extends Task<Tasktype.INFORMATION> {}

interface IdeasTask extends Task<Tasktype.IDEAS> {}

interface WaitingTask extends Task<Tasktype.WAITING> {
  owner: string;
}

interface CalendarTask extends Task<Tasktype.CALENDAR> {
  dueDate: Date;
  location?: string;
}

interface OneDayTask extends Task<Tasktype.ONE_DAY> {}

interface BacklogTask extends Task<Tasktype.BACKLOG> {}

interface ProjectTask extends Task<Tasktype.PROJECT> {}

type AnyTask =
  | InboxTask
  | InformationTask
  | IdeasTask
  | WaitingTask
  | CalendarTask
  | OneDayTask
  | BacklogTask
  | ProjectTask;
  
export {
    Tasktype,
    type Task,
    type InboxTask,
    type InformationTask,
    type IdeasTask,
    type WaitingTask,
    type CalendarTask,
    type OneDayTask,
    type BacklogTask,
    type ProjectTask,
    type AnyTask
};