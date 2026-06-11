import { useState, useEffect, useRef } from "react";

function Todo() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  const fetchTodos = async () => {
    const response = await fetch(
      "http://127.0.0.1:8000/users/todos/"
    );

    const data = await response.json();

    setTodos(
      data.todos.map((todo) => ({
         id: todo.id,
    text: todo.text,
    completed: todo.is_complete,
    createdAt: todo.created_at,
      }))
    );
  };



  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (task.trim() === "") return;

    setLoading(true);

    const response = await fetch(
      "http://127.0.0.1:8000/users/todos/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: task,
        }),
      }
    );

    const data = await response.json();

    setTodos(
      data.todos.map((todo) => ({
        id: todo.id,
    text: todo.text,
    completed: todo.is_complete,
    createdAt: todo.created_at,
      }))
    );

    setTask("");
    setLoading(false);
  };

  const toggleTodo = (index) => {
    const updatedTodos = [...todos];
    updatedTodos[index].completed =
      !updatedTodos[index].completed;

    setTodos(updatedTodos);
  };

  const deleteTodo = async (id) => {
  const response = await fetch(
    "http://127.0.0.1:8000/users/todos/",
    {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: id,
      }),
    }
  );

  const data = await response.json();

  setTodos(
    data.todos.map((todo) => ({
      id: todo.id,
    text: todo.text,
    completed: todo.is_complete,
    createdAt: todo.created_at,
    }))
  );
};

const editTodo = async (id) => {
  const newText = prompt("Edit Todo");

  if (!newText) return;

  await fetch(`http://127.0.0.1:8000/todos/${id}/`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text: newText,
    }),
  });

  fetchTodos();
};
  const filteredTodos = todos.filter((todo) => {
    return todo.text.toLowerCase().includes(search.toLowerCase())
  });

  return (
    <div>
      <h1>Todo App</h1>

      <h3>Total Todos: {todos.length}</h3>

      <div style={{ marginBottom: "15px" }}>
        <input
  type="text"
  placeholder="Search Todo"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  autoFocus
/>
      </div>

      <input
  type="text"
  placeholder="Type Todo"
  value={task}
  onChange={(e) => {
    setTask(e.target.value)
  }}
  autoFocus
/>

     <button onClick={addTodo}>
  Add
</button>

{loading && <h4>⏳ Adding Todo...</h4>}
      <div style={{ marginTop: "20px" }}>
        {filteredTodos.length === 0 ? (
          <h4>🚫 Oops! That task doesn't exist.</h4>
        ) : (
          filteredTodos.map((todo, index) => (
            <div
              key={todo.id}
              style={{
                border: "1px solid gray",
                padding: "10px",
                margin: "10px auto",
                width: "300px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderRadius: "5px",
              }}
            >
              <div>
  <input
    type="checkbox"
    checked={todo.completed}
    onChange={() => toggleTodo(index)}
  />

  <span
    style={{
      marginLeft: "10px",
      textDecoration: todo.completed
        ? "line-through"
        : "none",
    }}
  >
    {todo.text}
  </span>

  <p
    style={{
      marginLeft: "10px",
      fontSize: "12px",
      color: "gray",
      marginTop: "5px",
    }}
  >
    {new Date(todo.createdAt).toLocaleString()}
  </p>
</div>
              <button onClick={() => editTodo(todo.id)}>
    Edit
  </button>
             <button onClick={() => deleteTodo(todo.id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Todo;