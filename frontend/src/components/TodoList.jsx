import TodoItem from "./TodoItem";

export default function TodoList({ todos, onDelete, onToggle }) {
  if (todos.length === 0) {
    return <p className="text-center text-slate-400">No tasks yet</p>;
  }

  return (
    <div className="space-y-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}
