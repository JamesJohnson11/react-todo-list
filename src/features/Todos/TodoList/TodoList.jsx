import { useMemo } from "react";
import TodoListItem from "./TodoListItem.jsx";
import { ClipboardList } from "lucide-react";

function TodoList({
  todoList,
  onCompleteTodo,
  onUpdateTodo,
  onDeleteTodo,
  dataVersion,
  statusFilter,
}) {
  const filteredTodoList = useMemo(() => {
    let filteredTodos;
    switch (statusFilter) {
      case "completed":
        filteredTodos = todoList.filter((todo) => todo.isCompleted);
        break;
      case "active":
        filteredTodos = todoList.filter((todo) => !todo.isCompleted);
        break;
      case "all":
      default:
        filteredTodos = todoList;
        break;
    }

    return {
      version: dataVersion,
      todos: filteredTodos,
    };
  }, [todoList, dataVersion, statusFilter]);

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

  return filteredTodoList.todos.length === 0 ? (
    <div
      role="status"
      className="flex flex-col items-center
               rounded-xl border border-dashed
               border-slate-300 bg-slate-50
               px-6 py-12 text-center"
    >
      <div
        className="mb-4 rounded-2xl bg-primary-50
                 p-4 text-primary-700"
      >
        <ClipboardList size={30} aria-hidden="true" />
      </div>

      <h3 className="font-semibold text-slate-900">No todos to display</h3>

      <p
        className="mt-2 max-w-sm text-sm
                 leading-relaxed text-slate-600"
      >
        {getEmptyMessage()}
      </p>
    </div>
  ) : (
    <ul
      aria-label="Tasks"
      className="divide-y divide-slate-200
               rounded-xl border border-slate-200"
    >
      {filteredTodoList.todos.map((todo) => (
        <TodoListItem
          key={todo.id}
          todo={todo}
          onCompleteTodo={onCompleteTodo}
          onUpdateTodo={onUpdateTodo}
          onDeleteTodo={onDeleteTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;
