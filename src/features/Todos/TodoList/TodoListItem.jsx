import { useState } from "react";
import TextInputWithLabel from "../../../shared/TextInputWithLabel";
import { isValidTodoTitle } from "../../../utils/todoValidation";
import { Pencil, Check, X } from "lucide-react";

function TodoListItem({ todo, onCompleteTodo, onUpdateTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [workingTitle, setWorkingTitle] = useState(todo.title);

  const handleCancel = () => {
    setWorkingTitle(todo.title);
    setIsEditing(false);
  };

  const handleEdit = (event) => {
    setWorkingTitle(event.target.value);
  };

  const handleUpdate = (event) => {
    if (!isEditing || !isValidTodoTitle(workingTitle)) return;
    event.preventDefault();
    onUpdateTodo({ ...todo, title: workingTitle });
    setIsEditing(false);
  };

  return (
    <li
      className="group bg-white px-4 py-4
                 transition-colors hover:bg-slate-50"
    >
      <form
        onSubmit={handleUpdate}
        className="flex flex-wrap items-center gap-3"
      >
        {isEditing ? (
          <>
            <div className="min-w-0 flex-1">
              <TextInputWithLabel
                elementId={`edit-${todo.id}`}
                labelText="Edit todo"
                value={workingTitle}
                onChange={handleEdit}
              />
            </div>
            <div className="flex items-end gap-2 self-end">
              <button
                type="button"
                onClick={handleCancel}
                className="btn-secondary"
              >
                <X size={16} />
                Cancel
              </button>
              <button
                type="button"
                onClick={handleUpdate}
                disabled={!isValidTodoTitle(workingTitle)}
                className="btn-primary"
              >
                <Check size={16} />
                Update
              </button>
            </div>
          </>
        ) : (
          <>
            {todo.isCompleted ? (
              <div
                role="img"
                aria-label="Completed"
                className="flex h-5 w-5 shrink-0 items-center
               justify-center rounded bg-cyan-600
               text-white"
              >
                <Check size={14} strokeWidth={3} />
              </div>
            ) : (
              <input
                type="checkbox"
                checked={false}
                onChange={() => onCompleteTodo(todo.id)}
                aria-label={`Complete ${todo.title}`}
                className="h-5 w-5 shrink-0 cursor-pointer
               accent-cyan-600"
              />
            )}

            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className={`min-w-0 flex-1 wrap-break-word
                        text-left text-sm font-medium
                        ${
                          todo.isCompleted
                            ? "text-slate-500 line-through"
                            : "text-slate-700"
                        }`}
            >
              {todo.title}
            </button>

            <button
              type="button"
              onClick={() => setIsEditing(true)}
              aria-label={`Edit ${todo.title}`}
              className="rounded-lg p-2 text-slate-500
                       hover:bg-cyan-50
                       hover:text-cyan-600"
            >
              <Pencil size={16} />
            </button>
          </>
        )}
      </form>
    </li>
  );
}

export default TodoListItem;
