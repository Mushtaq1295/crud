import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  const handleAddTodo = () => {
    if (input.trim() === '') return;    //.trim() is useful for not letting spaces
    setTodos([...todos, input]);
    setInput('');
  };

  const handleDeleteTodo = (index) => {
    setTodos(todos.filter((count, i) => i !== index));
  };

  return (
    <>
      <h1>Todo List</h1>
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Add a todo"
      />
      <button onClick={handleAddTodo}>Add</button>
      <ul>
        {todos.map((todo, idx) => (
          <li key={idx}>
            {todo}
            <button onClick={() => handleDeleteTodo(idx)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  )
}

export default App
