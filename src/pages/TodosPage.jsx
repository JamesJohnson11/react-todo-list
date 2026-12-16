import { useSearchParams } from "react-router";
import StatusFilter from "../shared/StatusFilter";
import TodoList from "../features/Todos/TodoList/TodoList.jsx";
import TodoForm from "../features/Todos/TodoForm.jsx";
import SortBy from "../shared/SortBy.jsx";
import FilterInput from "../shared/FilterInput.jsx";
import useDebounce from "../utils/useDebounce.js";
import {
  todoReducer,
  initialTodoState,
  TODO_ACTIONS,
} from "../reducers/todoReducer.js";
import { useReducer, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";
import { ChevronLeft, ChevronRight, LoaderCircle } from "lucide-react";
import { validateTodoTitle, validateTodoId } from "../utils/todoValidation.js";
import {
  queryParamsSchema,
  todoFiltersSchema,
} from "../utils/filterValidation.js";

function TodosPage() {
  const [state, dispatch] = useReducer(todoReducer, initialTodoState);
  const [searchParams, setSearchParams] = useSearchParams();
  const { token } = useAuth();

  const {
    todoList,
    error,
    filterError,
    isTodoListLoading,
    sortBy,
    sortDirection,
    filterTerm,
    dataVersion,
  } = state;

  const debouncedFilterTerm = useDebounce(filterTerm, 300);

  const handleFilterChange = (newTerm) => {
    dispatch({
      type: TODO_ACTIONS.SET_FILTER,
      payload: { filterTerm: newTerm },
    });
  };

  const {
    status: statusFilter,
    page: rawPage,
    limit,
  } = queryParamsSchema.parse({
    status: searchParams.get("status") ?? "all",
    page: searchParams.get("page") ?? "1",
    limit: searchParams.get("limit") ?? "10",
  });

  // Filter the todoList prior to pagination based on the statusFilter
  const filteredTodos = todoList.filter((todo) => {
    if (statusFilter === "active") return !todo.isCompleted;
    if (statusFilter === "completed") return todo.isCompleted;
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(filteredTodos.length / limit));
  const currentPage = Math.min(rawPage, totalPages);
  const startIndex = (currentPage - 1) * limit;
  const paginatedTodos = filteredTodos.slice(startIndex, startIndex + limit);

  useEffect(() => {
    async function fetchTodos() {
      dispatch({ type: TODO_ACTIONS.FETCH_START });

      try {
        const validation = todoFiltersSchema.safeParse({
          sortBy,
          sortDirection,
          filterTerm: debouncedFilterTerm,
        });

        if (!validation.success) {
          dispatch({
            type: TODO_ACTIONS.FETCH_ERROR,
            payload: {
              message: validation.error.issues[0].message,
              isFilterError: true,
            },
          });

          return;
        }

        const paramsObject = {
          sortBy: validation.data.sortBy,
          sortDirection: validation.data.sortDirection,
          page: "0",
          limit: "99",
        };

        if (validation.data.filterTerm) {
          paramsObject.find = validation.data.filterTerm;
        }

        const params = new URLSearchParams(paramsObject);

        const response = await fetch(`/api/tasks?${params.toString()}`, {
          method: "GET",
          headers: { "X-CSRF-TOKEN": token },
          credentials: "include",
        });

        if (response.status === 401) {
          throw new Error("Unauthorized: Invalid or expired token.");
        }

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        dispatch({
          type: TODO_ACTIONS.FETCH_SUCCESS,
          payload: { todoList: data.tasks || [] },
        });
      } catch (error) {
        const isFilterError =
          Boolean(debouncedFilterTerm) ||
          sortBy !== "createdAt" ||
          sortDirection !== "asc";

        if (isFilterError) {
          dispatch({
            type: TODO_ACTIONS.FETCH_ERROR,
            payload: {
              message: `Error filtering/sorting todos: ${error.message}`,
              isFilterError: true,
            },
          });
        } else {
          dispatch({
            type: TODO_ACTIONS.FETCH_ERROR,
            payload: {
              message: `Error fetching todos: ${error.message}`,
              isFilterError: false,
            },
          });
        }
      }
    }

    if (token) {
      fetchTodos();
    }
  }, [token, sortBy, sortDirection, debouncedFilterTerm]);

  async function addTodo(todoTitle) {
    const validation = validateTodoTitle(todoTitle);

    if (!validation.success) {
      dispatch({
        type: TODO_ACTIONS.SET_ERROR,
        payload: {
          message: validation.error.issues[0].message,
        },
      });

      return;
    }

    const safeTitle = validation.data;

    const newTodo = {
      id: Date.now(),
      title: safeTitle,
      isCompleted: false,
    };

    dispatch({ type: TODO_ACTIONS.ADD_TODO_START, payload: { newTodo } });

    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        body: JSON.stringify({ title: safeTitle, isCompleted: false }),
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": token,
        },
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const savedTodo = await response.json();
      dispatch({
        type: TODO_ACTIONS.ADD_TODO_SUCCESS,
        payload: { newTodo, savedTodo },
      });
    } catch (error) {
      dispatch({
        type: TODO_ACTIONS.ADD_TODO_ERROR,
        payload: { newTodo, message: error.message },
      });
    }
  }

  async function completeTodo(id) {
    const originalTodo = todoList.find((todo) => todo.id === id);

    dispatch({
      type: TODO_ACTIONS.COMPLETE_TODO_START,
      payload: { id },
    });

    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ isCompleted: true }),
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": token,
        },
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      dispatch({ type: TODO_ACTIONS.COMPLETE_TODO_SUCCESS });
    } catch (error) {
      dispatch({
        type: TODO_ACTIONS.COMPLETE_TODO_ERROR,
        payload: { id, originalTodo, message: error.message },
      });
    }
  }

  async function updateTodo(editedTodo) {
    const validation = validateTodoTitle(editedTodo.title);

    if (!validation.success) {
      dispatch({
        type: TODO_ACTIONS.SET_ERROR,
        payload: {
          message: validation.error.issues[0].message,
        },
      });

      return;
    }

    const validatedTodo = {
      ...editedTodo,
      title: validation.data,
    };

    const originalTodo = todoList.find((todo) => todo.id === editedTodo.id);

    dispatch({
      type: TODO_ACTIONS.UPDATE_TODO_START,
      payload: {
        editedTodo: validatedTodo,
      },
    });

    try {
      const response = await fetch(`/api/tasks/${editedTodo.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          title: validatedTodo.title,
          isCompleted: validatedTodo.isCompleted,
        }),
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": token,
        },
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      dispatch({ type: TODO_ACTIONS.UPDATE_TODO_SUCCESS });
    } catch (error) {
      dispatch({
        type: TODO_ACTIONS.UPDATE_TODO_ERROR,
        payload: { id: editedTodo.id, originalTodo, message: error.message },
      });
    }
  }

  async function deleteTodo(id) {
    const validation = validateTodoId(id);

    if (!validation.success) {
      dispatch({
        type: TODO_ACTIONS.SET_ERROR,
        payload: {
          message: "Invalid todo ID.",
        },
      });

      return;
    }

    const originalIndex = todoList.findIndex((todo) => todo.id === id);

    if (originalIndex === -1) return;

    const originalTodo = todoList[originalIndex];

    dispatch({
      type: TODO_ACTIONS.DELETE_TODO_START,
      payload: { id },
    });

    try {
      const response = await fetch(
        `/api/tasks/${encodeURIComponent(validation.data)}`,
        {
          method: "DELETE",
          headers: {
            "X-CSRF-TOKEN": token,
          },
          credentials: "include",
        },
      );

      if (response.status === 401) {
        throw new Error("Your session has expired. Please log in again.");
      }

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      dispatch({
        type: TODO_ACTIONS.DELETE_TODO_SUCCESS,
        payload: { id },
      });
    } catch (error) {
      dispatch({
        type: TODO_ACTIONS.DELETE_TODO_ERROR,
        payload: {
          originalTodo,
          originalIndex,
          message: `Unable to delete todo: ${error.message}`,
        },
      });
    }
  }

  const handlePageChange = (nextPage) => {
    const safePage = Math.min(Math.max(1, nextPage), totalPages);
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("page", String(safePage));
    nextParams.set("limit", String(limit));
    setSearchParams(nextParams);
  };

  return (
    <section className="space-y-6">
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary-700">
          Workspace
        </p>

        <h1 className="page-title">Todo List</h1>
      </div>

      {error && (
        <div
          role="alert"
          className="error-message flex flex-wrap items-center justify-between gap-3"
        >
          <p>{error}</p>

          <button
            type="button"
            className="btn-secondary"
            onClick={() => dispatch({ type: TODO_ACTIONS.CLEAR_ERROR })}
          >
            Clear Error
          </button>
        </div>
      )}

      {filterError && (
        <div role="alert" className="error-message space-y-3">
          <p>{filterError}</p>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="btn-secondary"
              onClick={() =>
                dispatch({ type: TODO_ACTIONS.CLEAR_FILTER_ERROR })
              }
            >
              Clear Filter Error
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => dispatch({ type: TODO_ACTIONS.RESET_FILTERS })}
            >
              Reset Filters
            </button>
          </div>
        </div>
      )}

      <div className="card space-y-5">
        <div>
          <h2 className="section-title">Create a todo</h2>
          <p className="section-description">
            Add something you want to accomplish.
          </p>
        </div>

        <TodoForm onAddTodo={addTodo} />
      </div>

      <div className="card space-y-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="section-title">Your todos</h2>
          <p className="text-sm text-slate-600">{filteredTodos.length} todos</p>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <StatusFilter />

          <FilterInput
            filterTerm={filterTerm}
            onFilterChange={handleFilterChange}
          />
        </div>

        <SortBy
          sortBy={sortBy}
          sortDirection={sortDirection}
          onSortByChange={(newSortBy) =>
            dispatch({
              type: TODO_ACTIONS.SET_SORT,
              payload: {
                sortBy: newSortBy,
                sortDirection,
              },
            })
          }
          onSortDirectionChange={(newSortDirection) =>
            dispatch({
              type: TODO_ACTIONS.SET_SORT,
              payload: {
                sortBy,
                sortDirection: newSortDirection,
              },
            })
          }
        />

        {isTodoListLoading ? (
          <div
            role="status"
            className="flex items-center justify-center gap-3 py-12 text-sm text-slate-600"
          >
            <LoaderCircle
              size={22}
              aria-hidden="true"
              className="text-primary-700 motion-safe:animate-spin"
            />
            Loading your todos...
          </div>
        ) : (
          <TodoList
            todoList={paginatedTodos}
            onCompleteTodo={completeTodo}
            onUpdateTodo={updateTodo}
            onDeleteTodo={deleteTodo}
            dataVersion={dataVersion}
            statusFilter={statusFilter}
          />
        )}

        <nav
          aria-label="Todo pagination"
          className="flex flex-col gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <p aria-live="polite" className="text-sm text-slate-600">
            {totalPages > 0
              ? `Page ${currentPage} of ${totalPages}`
              : "No pages to display"}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn-secondary flex-1 sm:flex-none"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage <= 1 || isTodoListLoading}
            >
              <ChevronLeft size={16} aria-hidden="true" />
              Previous
            </button>

            <button
              type="button"
              className="btn-secondary flex-1 sm:flex-none"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage >= totalPages || isTodoListLoading}
            >
              Next
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </nav>
      </div>
    </section>
  );
}

export default TodosPage;
