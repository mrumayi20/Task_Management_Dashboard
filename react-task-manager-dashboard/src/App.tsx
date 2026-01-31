import { TaskBoard } from "./features/board/TaskBoard";

export default function App() {
  return (
    <div style={{ padding: 16 }}>
      <h1 style={{ marginTop: 0 }}>Task Dashboard</h1>
      <TaskBoard />
    </div>
  );
}
