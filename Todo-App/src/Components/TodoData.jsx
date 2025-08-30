import TodoItems from "./TodoItems";

function TodoData({ todolist, onDeleteClick }) {
  return (
    <>
      {todolist.map((item) => (
        <TodoItems
          key={item.Name}
          todoName={item.Name}
          todoDate={item.DueDate}
          onDeleteClick={onDeleteClick}
        ></TodoItems>
      ))}
    </>
  );
}

export default TodoData;
