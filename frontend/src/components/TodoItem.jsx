export default function TodoItem({ todo, onDelete, onToggle }) {
  return (
    <div className="flex items-center justify-between p-3 border rounded-xl">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo._id, todo.completed)}
        />
        <span className={todo.completed ? "line-through text-gray-400" : ""}>
          {todo.text}
        </span>
      </div>

      <button onClick={() => onDelete(todo._id)}>❌</button>
    </div>
  );
}
