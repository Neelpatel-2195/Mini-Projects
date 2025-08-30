import AppName from "./Components/AppName"
import AddTodo from "./Components/AddTodo";
import TodoData from "./Components/TodoData";
import "./App.css";
import { useState } from "react";
import Welcomemsg from "./Components/Welcomemsg";


function App() {

  

  const [todoData , setTodoData] = useState([]);

  const HandleNewItem = (itemName , itemDueDate) => {
    const newTodoData = [...todoData , {
      Name: itemName,
      DueDate: itemDueDate
    }]
    setTodoData(newTodoData);
  }

  const handleDeleteItem = (todoDataName) => {
    const newTodoData = todoData.filter(item => item.Name !== todoDataName)
    setTodoData(newTodoData);
  }

  return (
    <center>
    <AppName></AppName>
    <AddTodo onNewItem ={HandleNewItem}></AddTodo>
    {todoData.length === 0 && <Welcomemsg></Welcomemsg>}
    <TodoData todolist = {todoData} onDeleteClick = {handleDeleteItem}></TodoData>
    </center>
  )
}

export default App;
