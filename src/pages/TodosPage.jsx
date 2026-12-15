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
import {
  Layers,
  Clock3,
  CircleCheck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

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

  const statusFilter = searchParams.get("status") || "all";

  // Filter the todoList prior to pagination based on the statusFilter
  const filteredTodos = todoList.filter((todo) => {
    if (statusFilter === "active") return !todo.isCompleted;
    if (statusFilter === "completed") return todo.isCompleted;
    return true;
  });

  const pageParam = parseInt(searchParams.get("page") ?? "0", 10);
  const limitParam = parseInt(searchParams.get("limit") ?? "10", 10);
  const limit = Number.isFinite(limitParam) && limitParam > 1 ? limitParam : 10;
  const rawPage = Number.isFinite(pageParam) && pageParam >= 1 ? pageParam : 1;

  const totalPages = Math.max(1, Math.ceil(filteredTodos.length / limit));
  const currentPage = Math.min(rawPage, totalPages);
  const startIndex = (currentPage - 1) * limit;
  const paginatedTodos = filteredTodos.slice(startIndex, startIndex + limit);

  useEffect(() => {
    async function fetchTodos() {
      dispatch({ type: TODO_ACTIONS.FETCH_START });

      try {
        const paramsObject = {
          sortBy,
          sortDirection,
          page: "0",
          limit: "99",
        };
        if (debouncedFilterTerm) {
          paramsObject.find = debouncedFilterTerm;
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
    const newTodo = {
      id: Date.now(),
      title: todoTitle,
      isCompleted: false,
    };

    dispatch({ type: TODO_ACTIONS.ADD_TODO_START, payload: { newTodo } });

    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        body: JSON.stringify({ title: todoTitle, isCompleted: false }),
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
    const originalTodo = todoList.find((todo) => todo.id === editedTodo.id);

    dispatch({
      type: TODO_ACTIONS.UPDATE_TODO_START,
      payload: { editedTodo },
    });

    try {
      const response = await fetch(`/api/tasks/${editedTodo.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          title: editedTodo.title,
          isCompleted: editedTodo.isCompleted,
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

  const handlePageChange = (nextPage) => {
    const safePage = Math.min(Math.max(1, nextPage), totalPages);
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("page", String(safePage));
    nextParams.set("limit", String(limit));
    setSearchParams(nextParams);
  };

  const totalTodos = todoList.length;
  const completedTodos = todoList.filter((todo) => todo.isCompleted).length;
  const activeTodos = totalTodos - completedTodos;

  const stats = [
    {
      label: "Total todos",
      value: totalTodos,
      icon: Layers,
      color: "bg-cyan-50 text-cyan-600",
    },
    {
      label: "Active todos",
      value: activeTodos,
      icon: Clock3,
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "Completed todos",
      value: completedTodos,
      icon: CircleCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <>
      <section className="space-y-6">
        {isTodoListLoading && <p>Loading your todo list...</p>}
        {error && (
          <div role="alert" style={{ color: "red", marginBottom: "1rem" }}>
            <span>{error}</span>
            <button
              type="button"
              onClick={() => dispatch({ type: TODO_ACTIONS.CLEAR_ERROR })}
            >
              Clear Error
            </button>
          </div>
        )}
        {filterError && (
          <div>
            <p>{filterError}</p>
            <button
              onClick={() =>
                dispatch({ type: TODO_ACTIONS.CLEAR_FILTER_ERROR })
              }
            >
              Clear Filter Error
            </button>
            <button
              onClick={() => {
                dispatch({ type: TODO_ACTIONS.RESET_FILTERS });
              }}
              style={{ marginLeft: "10px" }}
            >
              Reset Filters
            </button>
          </div>
        )}
        <div>
          <p
            className="mb-2 text-xs font-semibold uppercase
                  tracking-widest text-cyan-700"
          >
            Your workspace
          </p>

          <h2
            className="text-3xl font-bold tracking-tight
                   text-slate-900"
          >
            My Tasks
          </h2>
        </div>

        {/* <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="card">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">{label}</p>

                <div className={`rounded-lg p-2.5 ${color}`}>
                  <Icon size={20} />
                </div>
              </div>

              <p
                className="mt-3 text-3xl font-bold
                    tracking-tight text-slate-900
                    tabular-nums"
              >
                {value}
              </p>
            </div>
          ))}
        </div> */}
        <div className="card space-y-5">
          <div
            className="flex flex-col gap-4
                  lg:flex-row lg:items-center
                  lg:justify-between"
          >
            <StatusFilter />
            <FilterInput
              filterTerm={filterTerm}
              onFilterChange={handleFilterChange}
            />
          </div>
          <div className="w-full">
            <SortBy
              sortBy={sortBy}
              sortDirection={sortDirection}
              onSortByChange={(newSortBy) =>
                dispatch({
                  type: TODO_ACTIONS.SET_SORT,
                  payload: { sortBy: newSortBy, sortDirection },
                })
              }
              onSortDirectionChange={(newSortDirection) =>
                dispatch({
                  type: TODO_ACTIONS.SET_SORT,
                  payload: { sortBy, sortDirection: newSortDirection },
                })
              }
            />
          </div>

          <div className="card">
            <div className="mb-5">
              <h3 className="section-title">Create a task</h3>

              <p className="mt-1 text-sm text-slate-500">
                Add something you want to accomplish.
              </p>
            </div>

            <TodoForm onAddTodo={addTodo} />
          </div>
          <TodoList
            todoList={paginatedTodos}
            onCompleteTodo={completeTodo}
            onUpdateTodo={updateTodo}
            dataVersion={dataVersion}
            statusFilter={statusFilter}
          />
          <div
            className="flex flex-col gap-4 border-t
                border-slate-200 pt-5
                sm:flex-row sm:items-center
                sm:justify-between"
          >
            <p className="text-sm text-slate-500">
              Page{" "}
              <span className="font-semibold text-slate-700">
                {currentPage}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-700">{totalPages}</span>
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage <= 1}
                className="btn-secondary flex-1 sm:flex-none"
              >
                <ChevronLeft size={16} />
                Previous
              </button>
              <button
                type="button"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage >= totalPages}
                className="btn-secondary flex-1 sm:flex-none"
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default TodosPage;
