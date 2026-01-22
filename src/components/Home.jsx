import React, { useEffect, useState } from "react";
import AddTodo from "./AddTodo";
import Navbar from "./Navbar";
import { Link, useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();
  const [todos, setTodos] = useState([]);
  let login_user = JSON.parse(localStorage.getItem("user_details"));
  useEffect(() => {
    const getAllTodos = async () => {
      try {
        let response = await fetch(
          `http://localhost:3001/todos?user_id=${login_user.id}`
        );
        let jsonresponse = await response.json();
        setTodos(jsonresponse);
      } catch (error) {
        console.log(error);
      }
    };
    getAllTodos();
  }, [todos]);
  const delTodo = (id) => {
    const deleteTodo = async () => {
      try {
        let response = await fetch(`http://localhost:3001/todos/${id}`, {
          method: "DELETE",
        });
        if (response.ok) {
          console.log("deleted");
        }
      } catch (error) {
        console.log(error);
      }
    };
    deleteTodo();
  };
  const UpdBtn = (id) => {
    const getTodo = async () => {
      try {
        let getSingleTodo = await fetch(`http://localhost:3001/todos/${id}`);
        let jsondata = await getSingleTodo.json();
        jsondata.is_Completed = !jsondata.is_Completed;

        await fetch(`http://localhost:3001/todos/${id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(jsondata),
        });
      } catch (error) {
        console.log(error);
      }
    };
    getTodo();
  };

  return (
    <div className="home-page">
      <Navbar />
      <AddTodo />
      {todos.length === 0 ? (
        <h1>No Todos Found</h1>
      ) : (
        todos.map((item) => (
          <div key={item.id} className="home-todo-item">
            <h1
              className="home-todo-text"
              style={{
                textDecoration: item.is_Completed ? "line-through" : "none",
              }}
            >
              {item.todo}
            </h1>
            <div className="home-todo-actions">
              <Link to={`/Update/${item.id}`}>
                <button
                  className="home-btn-update"
                  disabled={item.is_Completed}
                  onClick={() => {
                    if (!item.is_Completed) {
                      navigate(`/Update/${item.id}`);
                    }
                  }}
                >
                  Update
                </button>
              </Link>
              <button
                className="home-btn-complete"
                disabled={false}
                onClick={() => UpdBtn(item.id)}
              >
                {item.is_Completed ? "Completed" : "Mark as read"}
              </button>
              <button
                className="home-btn-delete"
                onClick={() => delTodo(item.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Home;
