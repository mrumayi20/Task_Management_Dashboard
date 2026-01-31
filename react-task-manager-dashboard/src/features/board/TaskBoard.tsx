// src/features/board/TaskBoard.tsx
import { COLUMNS } from "../../types/task";
import { useTaskContext } from "../../context/TaskContext";
import { TaskColumn } from "./TaskColumn";

export function TaskBoard() {
  const { state } = useTaskContext();

  return (
    <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
      {COLUMNS.map((col) => (
        <TaskColumn key={col.id} column={col} tasks={state.tasks} />
      ))}
    </div>
  );
}
