import { useState } from "react";
function AddTodo({ onNewItem }) {

  const[todoName , setTodoName] = useState('');
  const[todoDueDate , setTodoDueDate] = useState('');

  const HandleNameChange = (event) => {
    setTodoName(event.target.value)
  }
  const HandleDueDateChange = (event) => {
    setTodoDueDate(event.target.value)
  }

  const handlAddButtonClicked = () => {
    onNewItem(todoName , todoDueDate);
    setTodoName("");
     setTodoDueDate("");
  }
  
  return (
    <>
      <div class="container ">
        <div class="row">
          <div class="col-6">
            <input type="text" placeholder="Enter Todo Items" value={todoName} onChange={HandleNameChange}/>
          </div>
          <div class="col-4">
            <input type="date" placeholder="12/08/2025"  value={todoDueDate} onChange={HandleDueDateChange}/>
          </div>
          <div class="col-2">
            <button type="button" class="btn btn-success"
            onClick={handlAddButtonClicked }
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default AddTodo;
