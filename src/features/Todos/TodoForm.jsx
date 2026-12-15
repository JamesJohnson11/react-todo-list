import { useRef, useState } from "react";
import TextInputWithLabel from "../../shared/TextInputWithLabel";
import { isValidTodoTitle } from "../../utils/todoValidation";
import { Plus } from "lucide-react";

function TodoForm({ onAddTodo }) {
  const inputRef = useRef();
  const [workingTodoTitle, setWorkingTodoTitle] = useState("");

  const handleAddTodo = (event) => {
    event.preventDefault();

    if (workingTodoTitle) {
      onAddTodo(workingTodoTitle);
      setWorkingTodoTitle("");
      inputRef.current.focus();
    }
  };

  return (
    <form
      onSubmit={handleAddTodo}
      className="flex flex-col gap-3 sm:flex-row
               sm:items-end"
    >
      <div className="min-w-0 flex-1">
        <TextInputWithLabel
          elementId="todoTitle"
          labelText="Todo name"
          ref={inputRef}
          onChange={(event) => setWorkingTodoTitle(event.target.value)}
          value={workingTodoTitle}
          placeholder="What would you like to add to your list of tasks to do?"
        />
      </div>

      <div className="shrink-0">
        <button
          type="submit"
          disabled={!isValidTodoTitle(workingTodoTitle)}
          className="btn-primary h-11 w-full sm:w-auto"
        >
          <Plus size={18} />
          Add Todo
        </button>
      </div>
    </form>
  );
}

export default TodoForm;
