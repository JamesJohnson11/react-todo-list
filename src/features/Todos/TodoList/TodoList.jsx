import { useMemo } from "react";
import TodoListItem from "./TodoListItem.jsx";
import { ClipboardList } from "lucide-react";

function TodoList({
  todoList,
  onCompleteTodo,
  onUpdateTodo,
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
      className="flex flex-col items-center
                  rounded-xl border border-dashed
                  border-slate-200 bg-slate-50
                  px-6 py-12 text-center"
    >
      <div
        className="mb-4 rounded-2xl bg-indigo-50
                    p-4 text-indigo-600"
      >
        <ClipboardList size={30} />
      </div>

      <h3 className="font-semibold text-slate-900">No tasks to display</h3>

      <p className="mt-2 max-w-sm text-sm text-slate-500">
        {getEmptyMessage()}
      </p>
    </div>
  ) : (
    <ul
      className="divide-y divide-slate-100
                 overflow-hidden rounded-xl
                 border border-slate-200"
    >
      {filteredTodoList.todos.map((todo) => (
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
