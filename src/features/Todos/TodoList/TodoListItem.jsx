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
      className="group bg-white px-4 py-3
               first:rounded-t-xl last:rounded-b-xl
               transition-colors hover:bg-slate-50"
    >
      <form
        onSubmit={handleUpdate}
        className="flex flex-wrap items-center gap-3"
      >
        {isEditing ? (
          <>
            <div className="w-full min-w-0 flex-1">
              <TextInputWithLabel
                elementId={`edit-${todo.id}`}
                labelText="Edit todo"
                value={workingTitle}
                onChange={handleEdit}
                autoFocus
              />
            </div>
            <div
              className="flex w-full items-center
                       justify-end gap-2 self-end
                       sm:w-auto"
            >
              <button
                type="button"
                onClick={handleCancel}
                className="btn-secondary"
              >
                <X size={16} aria-hidden="true" />
                Cancel
              </button>
              <button
                type="submit"
                onClick={handleUpdate}
                disabled={!isValidTodoTitle(workingTitle)}
                className="btn-primary"
              >
                <Check size={16} aria-hidden="true" />
                Update
              </button>
            </div>
          </>
        ) : (
          <>
            {todo.isCompleted ? (
              <div
                className="flex h-11 w-11 shrink-0
                         items-center justify-center"
              >
                <div
                  role="img"
                  aria-label="Todo completed"
                  className="flex h-5 w-5 items-center
                           justify-center rounded
                           bg-primary-700 text-white"
                >
                  <Check size={15} strokeWidth={3} aria-hidden="true" />
                </div>
              </div>
            ) : (
              <label
                className="relative flex h-11 w-11
                         shrink-0 cursor-pointer
                         items-center justify-center"
              >
                <input
                  type="checkbox"
                  checked={false}
                  onChange={() => onCompleteTodo(todo.id)}
                  aria-label={`Complete ${todo.title}`}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className="h-5 w-5 rounded
                           border border-slate-500
                           bg-white
                           peer-hover:border-primary-700
                           peer-focus-visible:outline-2
                           peer-focus-visible:outline-offset-4
                           peer-focus-visible:outline-primary-700"
                />
              </label>
            )}

            <button
              type="button"
              onClick={() => setIsEditing(true)}
              aria-label={`Edit todo: ${todo.title}`}
              className={`min-h-11 min-w-0 flex-1
                        rounded-sm text-left
                        text-sm font-medium
                        wrap-break-word
                        ${
                          todo.isCompleted
                            ? "text-slate-600 line-through"
                            : "text-slate-700"
                        }`}
            >
              {todo.title}
            </button>

            <button
              type="button"
              onClick={() => setIsEditing(true)}
              aria-label={`Edit ${todo.title}`}
              className="btn-icon"
            >
              <Pencil size={17} aria-hidden="true" />
            </button>
          </>
        )}
      </form>
    </li>
  );
}

export default TodoListItem;
