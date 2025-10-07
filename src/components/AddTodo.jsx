import { useState } from 'react'
import './AddTodo.css'
 
function AddTodo({ addTodo }) {
  const [text, setText] = useState("")
 
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    addTodo(text)
    setText("")
  }
 
  return (
    <form className="add-todo" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Type your task here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  )
}
 
export default AddTodo
 