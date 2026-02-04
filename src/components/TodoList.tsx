type TodoListProps = {
  children: React.ReactNode;
};

function TodoList({ children }: TodoListProps) {
  return <>{children}</>;
}

export default TodoList;
