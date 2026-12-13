import TodoListItem from "./TodoListItem.jsx";

function TodoList({
  todoList,
  onCompleteTodo,
  onUpdateTodo,
  // dataVersion,
  statusFilter,
}) {
  const getEmptyMessage = () => {
    switch (statusFilter) {
      case "completed":
        return "No completed todos yet. Complete some tasks to see them here.";
      case "active":
        return "No active todos. Add a todo above to get started.";
      case "all":
      default:
        return "Add todo above to get started.";
    }
  };

  return todoList.length === 0 ? (
    <p>{getEmptyMessage()}</p>
  ) : (
    <ul>
      {todoList.map((todo) => (
        <TodoListItem
          key={todo.id}
          todo={todo}
          onCompleteTodo={onCompleteTodo}
          onUpdateTodo={onUpdateTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;
