type TodoItemProps = {
  index: number;
  todo: string;
  handleDelete: (index: number) => void;
};

function TodoItem({ index, todo, handleDelete }: TodoItemProps) {
  return (
    <>
      <div className="flex items-center justify-between space-x-3 my-1 bg-blue-100 w-[300px] rounded-md px-2 text-sm">
        <p>{todo}</p>
        <button
          className="border p-1 rounded-lg text-sm hover:text-red-500 hover:font-bold"
          onClick={() => handleDelete(index)}
        >
          Delete
        </button>
      </div>
    </>
  );
}

export default TodoItem;
