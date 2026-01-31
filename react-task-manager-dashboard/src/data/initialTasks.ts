import type {Task} from '../types/task';

//testing data for initial state
export const initialTasks: Task[] = [
  {
    id: "t1",
    title: "Setup project structure",
    description: "Create folders: components, hooks, context, features, utils",
    status: "todo",
    priority: "high",
    createdAt: Date.now(),
  },
  {
    id: "t2",
    title: "Build basic board UI",
    description: "Show 3 columns with tasks grouped by status",
    status: "inProgress",
    priority: "medium",
    createdAt: Date.now(),
  },
  {
    id: "t3",
    title: "Persist tasks in localStorage",
    description: "Use a custom hook to save/load tasks",
    status: "done",
    priority: "low",
    createdAt: Date.now(),
  },
];