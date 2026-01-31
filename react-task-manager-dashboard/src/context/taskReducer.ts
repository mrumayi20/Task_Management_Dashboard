import type { Task, TaskState, ColumnId } from "../types/task";

export type TaskAction =
  | { type: "TASK_ADD"; payload: Task }
  | { type: "TASK_UPDATE"; payload: Task }
  | { type: "TASK_DELETE"; payload: { id: string } }
  | { type: "TASK_MOVE"; payload: { id: string; status: ColumnId } }
  | { type: "TASK_SET_ALL"; payload: { tasks: Task[] } };

export function taskReducer(state: TaskState, action: TaskAction): TaskState{
    switch(action.type){
        case "TASK_ADD":
      return {
        ...state,
        //[action.payload, ...state.tasks] creates a new array where the new task is at index 0, followed by all existing tasks.
        tasks: [action.payload, ...state.tasks],
      };

      case "TASK_UPDATE":
      return {
        ...state,
        tasks: state.tasks.map((t) => (t.id === action.payload.id ? action.payload : t)),
      };

      case "TASK_DELETE":
      return {
        ...state,
        //.filter(). It creates a new array containing only the tasks whose id does not match the ID we sent in the payload.
        tasks: state.tasks.filter((t) => t.id !== action.payload.id),
      };

      case "TASK_MOVE":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? { ...t, status: action.payload.status } : t
        ),
      };

      case "TASK_SET_ALL":
      return {
        ...state,
        tasks: action.payload.tasks,
      };

      default: {
      // TS safety: if we forget an action case, this helps catch it.
      const _exhaustive: never = action;
      return state;
    }
    }
}