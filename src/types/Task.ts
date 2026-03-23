export enum Status {
  TODO = "To Do",
  IN_PROGRESS = "In Progress",
  DONE = "Done",
}

export interface Task {
  id: string;
  title: string;
  status: Status;
}
