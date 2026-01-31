import { createContext, useContext, useReducer } from "react";
import type { TaskState } from "../types/task";
import { taskReducer, type TaskAction } from "./taskReducer";
import { initialTasks } from "../data/initialTasks";

//Type of your value that you're gonna provide in the context
type TaskContextValue = {
  state: TaskState;
  dispatch: React.Dispatch<TaskAction>;
};

// Initial value for the context
const initialState: TaskState = {
  tasks: initialTasks,
};

//Creating a context with undefined as default value
const TaskContext = createContext<TaskContextValue | undefined>(undefined);

//Creating a provider component
export function TaskProvider({ children }: { children: React.ReactNode }) {
  //useReducer connects your taskReducer logic to your initialState
  //state: The current list of tasks.
  //dispatch: The "send" button used to trigger actions like TASK_ADD.
  const [state, dispatch] = useReducer(taskReducer, initialState);

  return (
    <TaskContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskContext() {
  const ctx = useContext(TaskContext);
  if (!ctx) {
    throw new Error("useTaskContext must be used inside <TaskProvider>");
  }
  return ctx;
}
