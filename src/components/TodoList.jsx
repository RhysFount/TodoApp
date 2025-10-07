import { useState } from 'react';
import './TodoList.css';
 
function TodoList({ todos, toggleTodo, deleteTodo, editTodo }) {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
 
  const startEditing = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };
 
  const saveEdit = (id) => {
    if (!editText.trim()) return;
    editTodo(id, editText);
    setEditingId(null);
    setEditText('');
  };
 
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className={`todo-item ${todo.done ? 'done' : ''} ${
            editingId === todo.id ? 'editing' : ''
          }`}
        >
          {editingId === todo.id ? (
            <div>
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
              <div className="actions">
                <button className="save" onClick={() => saveEdit(todo.id)}>
                  Save
                </button>
                <button className="cancel" onClick={() => setEditingId(null)}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div>
              <span onClick={() => toggleTodo(todo.id)}>{todo.text}</span>
              {todo.image ? ( 
                <img src={todo.image} alt="desktop-background" className="todoimage"></img>) 
              :
              (
                <h1>Missing Image</h1>
              )}
              <div className="actions">
                <button className="edit" onClick={() => startEditing(todo)}>
                  Edit
                </button>
                <button className="delete" onClick={() => deleteTodo(todo.id)}>
                  Delete
                </button>
              </div>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
 
export default TodoList;