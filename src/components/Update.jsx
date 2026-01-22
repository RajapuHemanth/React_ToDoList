import React, { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import "./update.css";
function Update() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [todo, setTodos] = useState({
    todo: "",
  });
  useEffect(() => {
    let jsonGetData = async () => {
      try {
        let res = await fetch(`http://localhost:3001/todos/${id}`);
        let data = await res.json();
        setTodos({ todo: data.todo });
      } catch (error) {
        console.log(error);
      }
    };
    jsonGetData();
  }, [id]);
  const saveTodo = async (e) => {
    e.preventDefault();
    let res = await fetch(`http://localhost:3001/todos/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(todo),
    });
    if (res.ok) {
      navigate("/");
    }
  };
  return (
    <div className="update-form-container">
      <form onSubmit={saveTodo}>
        <input
          type="text"
          placeholder="add your todo"
          value={todo.todo}
          onChange={(e) => {
            setTodos((prev) => ({ ...prev, todo: e.target.value }));
          }}
        />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default Update;
