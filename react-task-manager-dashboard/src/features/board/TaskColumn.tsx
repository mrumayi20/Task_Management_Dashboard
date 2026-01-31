// src/features/board/TaskColumn.tsx
import type { ColumnId, Task } from "../../types/task";
import { TaskCard } from "../task/TaskCard";

type Column = { id: ColumnId; title: string };

export function TaskColumn({
  column,
  tasks,
}: {
  column: Column;
  tasks: Task[];
}) {
  const tasksInColumn = tasks.filter((t) => t.status === column.id);

  return (
    <div
      style={{
        width: 320,
        background: "#d7e2fb",
        border: "1px solid #1f2937",
        borderRadius: 12,
        padding: 12,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 12,
        }}
      >
        <h2 style={{ margin: 0, fontSize: 16 }}>{column.title}</h2>
        <span style={{ opacity: 0.7 }}>{tasksInColumn.length}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {tasksInColumn.length === 0 ? (
          <div style={{ opacity: 0.6, fontSize: 14 }}>No tasks</div>
        ) : (
          tasksInColumn.map((task) => <TaskCard key={task.id} task={task} />)
        )}
      </div>
    </div>
  );
}
