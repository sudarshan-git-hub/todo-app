type TodoFormProps = {
  name: string;
  todos: string[];
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: React.SyntheticEvent) => void;
};

function TodoForm({ name, todos, handleChange, handleSubmit }: TodoFormProps) {
  return (
    <>
      <form className="flex flex-col gap-y-1" onSubmit={handleSubmit}>
        <input
          className="rounded-md focus:outline-green-500 border border-black h-10 p-2 w-[300px]"
          disabled={todos.length >= 10}
          type="text"
          value={name}
          onChange={handleChange}
        />
        <button
          className={`w-full  rounded-lg text-white h-9 ${todos.length >= 10 ? "bg-green-200" : "bg-green-500"}`}
          type="submit"
          disabled={todos.length >= 10}
        >
          Add
        </button>
        {todos.length >= 10 && (
          <div className="text-center text-red-500 font-bold text-xs">
            Reached maximum todo lists
          </div>
        )}
      </form>
    </>
  );
}

export default TodoForm;
