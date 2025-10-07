import TodoList from '../components/TodoList';
import AddTodo from '../components/AddTodo';
import ImageComponents from '../assets/images/desktop-background.png';
import { useState } from 'react';
import './Home.css';
 
function Home() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React", done: false, image: ImageComponents },
    { id: 2, text: "Build To-Do App", done: false },
    { id: 3, text: "Build To-Do App", done: false },
    { id: 4, text: "Build To-Do App", done: false }
  ]);
 
  todos.length > 0
    ? console.log(`You have ${todos.length} tasks.`)
    : console.log('No tasks yet.');

  // Add new todo
  const addTodo = (text) => {
    const newTodo = { id: Date.now(), text, done: false };
    setTodos([...todos, newTodo]);
    console.log("hello");
  }
 
  // Toggle done
  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ));
  }
 
  // Delete todo
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  }
 
  // Edit todo
  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  }
 
  return (
    <div className="home">
      <h2>My Tasks</h2>
      <AddTodo addTodo={addTodo} />
      <TodoList
        todos={todos}
        toggleTodo={toggleTodo}
        deleteTodo={deleteTodo}
        editTodo={editTodo}  // pass edit function
      />
    </div>
  )
}
 
export default Home;
