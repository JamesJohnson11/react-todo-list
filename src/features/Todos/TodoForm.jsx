import { useRef, useState } from "react";
import TextInputWithLabel from "../../shared/TextInputWithLabel";
import {
  parseTodoTitle,
  MAX_TODO_TITLE_LENGTH,
} from "../../utils/todoValidation";
import { Plus } from "lucide-react";

function TodoForm({ onAddTodo }) {
  const inputRef = useRef();
  const [workingTodoTitle, setWorkingTodoTitle] = useState("");
  const [validationError, setValidationError] = useState("");

  const handleChange = (event) => {
    setWorkingTodoTitle(event.target.value);
    setValidationError("");
  };

  const handleAddTodo = (event) => {
    event.preventDefault();

    const result = parseTodoTitle(workingTodoTitle);

    if (!result.success) {
      setValidationError(result.error.issues[0].message);

      inputRef.current?.focus();
      return;
    }

    // Only submit sanitized and validated data.
    onAddTodo(result.data);

    setWorkingTodoTitle("");
    setValidationError("");

    inputRef.current?.focus();
  };

  return (
    <form onSubmit={handleAddTodo} className="w-full space-y-2">
      <div
        className="flex w-full flex-col gap-3
                 sm:flex-row sm:items-end"
      >
        <div className="min-w-0 flex-1">
          <TextInputWithLabel
            elementId="todoTitle"
            labelText="Todo name"
            ref={inputRef}
            onChange={handleChange}
            value={workingTodoTitle}
            placeholder="What would you like to add to your list of todos?"
            maxLength={MAX_TODO_TITLE_LENGTH}
            error={validationError}
            showError={false}
          />
        </div>

        <div className="shrink-0">
          <button type="submit" className="btn-primary h-11 w-full sm:w-auto">
            <Plus size={18} aria-hidden="true" />
            Add Todo
          </button>
        </div>
      </div>
      {validationError && (
        <p
          id="todoTitle-error"
          role="alert"
          className="text-sm font-medium text-red-700"
        >
          {validationError}
        </p>
      )}
    </form>
  );
}

export default TodoForm;
