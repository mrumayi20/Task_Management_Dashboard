# React + TypeScript + Vite

## What we’re building (the product)

A Task Management Dashboard (Kanban style) like Trello/Jira: <br>

<b>Core UI</b><br>

<ul>
<li>A board with columns like:
<ul>
<li>Todo</li>
<li>In Progress</li>
<li>Done</li>
</ul>
</li>

<li>Each column shows task cards</li>

<li>You can:
<ul>
<li>Create a task (title, description, priority, due date, tags)</li>
<li>Edit / delete a task</li>
<li>Move tasks between columns (buttons first; drag & drop later)</li>
<li>Optionally reorder tasks within a column</li>
</ul>
</li>

</ul>

## What goes where?

components/ -> UI/Atomic components: Reusable, "dumb" components like Button.tsx, Input.tsx, or Modal.tsx. </br>
features/ -> Domain logic: Complex components specific to the app, like TaskBoard.tsx or TaskCard.tsx. </br>
context/ -> Global State: The "Single Source of Truth" using the Context API and Reducers.</br>
hooks/ -> Custom Hooks: Encapsulated logic (e.g., useLocalStorage, useTaskFilters).</br>
types/ -> TypeScript Definitions: Centralized interfaces and types to avoid repetition.</br>
services/ -> API/External logic: Functions for fetching data or interacting with Firebase/LocalStorage.</br>
utils/ -> Helpers: Pure utility functions like date formatters or ID generators.</br>
