import React, { useEffect } from 'react'
import { useState } from 'react';
import './index.css';

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  //load from local storage
  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todos"));
    if (savedTodos) setTodos(savedTodos);
  }, []);

  //save data in local storage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  //Add task
  const addTask = () => {
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: task,
      complete: false,
    };

    setTodos([...todos, newTask]);
    setTask("");//clear input
  };

  //adit task
  const startEdit = (todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };

  //save edited task
  const saveEdit = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === editId ? { ...todo, text: editText }
          : todo
      ));
    setEditId(null);
    setEditText("");
  };
  //delete task
  const deleteTask = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  //Toggle Complete
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, complete: !todo.complete }
          : todo
      )
    );
  }

  // using functional state update
  // const toggleCompleteTask = (id) => {
  //   setTodos((prevTodos) =>
  //     prevTodos.map((todo) =>
  //       todo.id === id ? { ...todos, completed: !todo.completed } : todo
  //     )
  //   );
  // };

  return (
    <div className="min-h-screen  bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center flex-col">
      <div className="bg-white shadow-xl border border-slate-200 p-8 rounded-2xl ">
        <div className='bg-white p-4 rounded shadow'>
          <h1 className="text-xl bg-slate-50 p-4 rounded-xl border font-bold">To-Do App</h1>
          <input
            className={` outline-none shadow px-2 py-2 m-3 hover:border-2 border-red-600  transition`}
            type="text"
            value={task}
            onChange={(e) => { setTask(e.target.value) }}
            placeholder='Enter task...'
          />
          <button onClick={addTask}
            className={`bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-700 hover:scale-105 transition scale`}
          >
            Add
          </button>
        </div>

        <ul>
          {todos.map((todo) => (
            <li key={todo.id}
              className="flex items-center justify-between gap-2 px-2 py-2 bg-white shadow mt-2 rounded width
          hover:scale-101 shadow transition"
            >
              {editId === todo.id ? (
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="border px-2 py-1 rounded w-full"
                />
              ) : (
                <span onClick={() => toggleComplete(todo.id)}
                  className={`cursor-pointer 
                
                ${todo.complete ?
                      "line-through text-gray-400"
                      : "text-gray-800"
                    }`}
                >
                  {todo.text}
                </span>
              )}
              <div className="flex gap-2">
                {editId===todo.id? (
                   <button onClick={saveEdit}
                  className="font-sm bg-pink-400 text-white px-2 py-1 rounded hover:bg-red-500 transition"
                >Save</button>
                ) : (
                <button onClick={() => startEdit(todo)}
                  className="font-sm bg-green-400 text-white px-2 py-1 rounded hover:bg-red-500 transition"
                >Edit</button>
                )}
                <button onClick={() => deleteTask(todo.id)}
                  className="font-sm bg-red-400 text-white px-2 py-1 rounded hover:bg-red-500 transition"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App