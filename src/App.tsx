import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoItem from "./components/TodoItem";

function App() {
  const [name, setName] = useState<string>("");
  const [todos, setTodos] = useState<string[]>([]);

  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setTodos((prevTodos) => [...prevTodos, name]);
    setName("");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handleDelete = (index: number) => {
    setTodos((prevTodos) => prevTodos.filter((_, i) => i !== index));
  };
  return (
    <>
      <div className="m-5">
        <div className="flex items-center justify-center">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold uppercase text-center">
              Todo-App
            </h1>
            <TodoForm
              name={name}
              todos={todos}
              handleChange={handleChange}
              handleSubmit={handleSubmit}
            />
          </div>
        </div>
        <div className="flex items-center justify-center">
          <div className="mt-4">
            {todos.length >= 1 && (
              <span className="text-sm font-bold">Lists</span>
            )}
            <TodoList>
              {todos.map((todo, i) => (
                <TodoItem index={i} todo={todo} handleDelete={handleDelete} />
              ))}
            </TodoList>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
