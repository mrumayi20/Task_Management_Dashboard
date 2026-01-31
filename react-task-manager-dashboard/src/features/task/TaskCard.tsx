// src/features/task/TaskCard.tsx
import type { Task } from "../../types/task";

export function TaskCard({ task }: { task: Task }) {
  return (
    <div
      style={{
        background: "#e7ebf2",
        border: "1px solid #aecbf4",
        borderRadius: 12,
        padding: 12,
      }}
    >
      <div
        style={{ display: "flex", justifyContent: "space-between", gap: 12 }}
      >
        <strong style={{ fontSize: 14 }}>{task.title}</strong>
        <span style={{ fontSize: 12, opacity: 0.75 }}>{task.priority}</span>
      </div>

      {task.description ? (
        <p style={{ margin: "8px 0 0", fontSize: 13, opacity: 0.8 }}>
          {task.description}
        </p>
      ) : null}
    </div>
  );
}
