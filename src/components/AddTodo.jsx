import React, { useState } from "react";
import "./addTodo.css";
function AddTodo() {
  const [todo, setTodo] = useState("");
  const AddBtn = (e) => {
    e.preventDefault(); 
    if (!todo.trim()) {
        // Check if input is empty or only spaces
        alert("Please enter a todo!");
        return;
      }
    const addTodo = async () => {
      let date = new Date();
      let getUser = localStorage.getItem("user_details");
      try {
        await fetch("http://localhost:3001/todos", {
          method: "POST",
          headers: {
            "Content_Type": "application/json",
          },
          body: JSON.stringify({
            todo,
            created_at: date.toLocaleTimeString(),
            user_id: JSON.parse(getUser).id,
            is_Completed: false,
          }),
        });
        setTodo("")
      } catch (error) {
        console.log(error);
      }
    };
    addTodo();
  };
  return (
    <div className="todo-box">
      <input
        type="text"
        placeholder="add your todo"
        value={todo}
        onChange={(e) => {
          setTodo(e.target.value);
        }}
      />
      <button onClick={AddBtn}>Add</button>
    </div>
  );
}

export default AddTodo;
