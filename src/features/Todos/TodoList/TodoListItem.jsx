import { useState } from "react";
import TextInputWithLabel from "../../../shared/TextInputWithLabel";
import {
  parseTodoTitle,
  validateTodoTitle,
  MAX_TODO_TITLE_LENGTH,
} from "../../../utils/todoValidation";
import { Pencil, Check, X, Trash2 } from "lucide-react";

function TodoListItem({ todo, onCompleteTodo, onUpdateTodo, onDeleteTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [workingTitle, setWorkingTitle] = useState(todo.title);
  const [validationError, setValidationError] = useState("");

  const handleCancel = () => {
    setWorkingTitle(todo.title);
    setValidationError("");
    setIsEditing(false);
  };

  const handleEdit = (event) => {
    setWorkingTitle(event.target.value);
    setValidationError("");
  };

  const handleUpdate = (event) => {
    event.preventDefault();

    if (!isEditing) return;

    // If title has not changed, text will not be sanitized again
    const result =
      workingTitle === todo.title
        ? validateTodoTitle(workingTitle)
        : parseTodoTitle(workingTitle);

    if (!result.success) {
      setValidationError(result.error.issues[0].message);

      return;
    }
    onUpdateTodo({ ...todo, title: result.data });

    setWorkingTitle(result.data);
    setValidationError("");
    setIsEditing(false);
  };

  const handleDelete = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${todo.title}"? ` +
        "This action cannot be undone.",
    );

    if (!confirmed) return;

    onDeleteTodo(todo.id);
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
          <div className="w-full space-y-2">
            <div
              className="flex w-full flex-col gap-3
                 sm:flex-row sm:items-end"
            >
              <div className="min-w-0 flex-1">
                <TextInputWithLabel
                  elementId={`edit-${todo.id}`}
                  labelText="Edit todo"
                  value={workingTitle}
                  onChange={handleEdit}
                  autoFocus
                  maxLength={MAX_TODO_TITLE_LENGTH}
                  error={validationError}
                  showError={false}
                />
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="btn-secondary h-11 flex-1 sm:flex-none"
                >
                  <X size={16} aria-hidden="true" />
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn-primary h-11 flex-1 sm:flex-none"
                >
                  <Check size={16} aria-hidden="true" />
                  Save
                </button>
              </div>
            </div>

            {validationError && (
              <p
                id={`edit-${todo.id}-error`}
                role="alert"
                className="text-sm font-medium text-red-700"
              >
                {validationError}
              </p>
            )}
          </div>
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
            <button
              type="button"
              onClick={handleDelete}
              aria-label={`Delete ${todo.title}`}
              title="Delete todo"
              className="btn-icon-danger"
            >
              <Trash2 size={17} aria-hidden="true" />
            </button>
          </>
        )}
      </form>
    </li>
  );
}

export default TodoListItem;
