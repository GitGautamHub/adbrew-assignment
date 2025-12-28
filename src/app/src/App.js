import React, { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:8000/todos/';
// import logo from './logo.svg';


export function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchTodos = async () => {
    try {
      const response = await fetch(API_URL);
      if (response.ok) {
        const data = await response.json();
        setTodos(data);
      } else {
        console.error("Failed to fetch todos");
      }
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);


  const handleSubmit = async (e) => {
    e.preventDefault();

    const dataToSend = { description: task };
    console.log(JSON.stringify(dataToSend));

    if (!task.trim()) return;
    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ description: task }),
      });

      if (response.ok) {
        setTask(''); 
        fetchTodos();
      }
    } catch (error) {
      console.error("Error creating todo:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header>
        <h1>My Todo App</h1>
      </header>

      <main>
        {/* Todo List */}
        <section>
          <h2>Your Tasks</h2>
          {todos.length > 0 ? (
            <ul>
              {todos.map((todo, index) => (
                <li key={todo._id || index}>
                  {todo.description || todo.text}
                </li>
              ))}
            </ul>
          ) : (
            <p>No tasks yet. Add one below! 👇</p>
          )}
        </section>

        <hr style={{ margin: '20px 0' }} />

        {/* New Form */}
        <section>
          <h2>Add a New Task</h2>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '10px' }}>
              <input 
                type="text" 
                id="todo"
                placeholder="What needs to be done?"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                style={{ padding: '8px', width: '200px', marginRight: '10px' }}
              />
              <button type="submit" disabled={loading}>
                {loading ? "Adding..." : "Add Todo"}
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default App;