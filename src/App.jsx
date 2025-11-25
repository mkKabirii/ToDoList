import { useEffect, useState } from 'react'
import './App.css'
import { TodoProvider } from './context'
import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItem'

function App() {
  //  const { toDos, addTodo, deleteTodo, editTodo } = useContext(ToDoContext)
  const [toDos, settoDos] =useState([])

const addTodo=(todo)=>{
  settoDos((old)=>[{id: Date.now(), ...todo}, ...old])
}

const updateTodo=(id, todo)=>{
  settoDos((old)=>old.map((oldTodo)=>(oldTodo.id===id ? todo : oldTodo)))
}

const deleteTodo=(id)=>{
  settoDos((old)=>old.filter((todo)=>(todo.id !==id)))  
}

const ToggleComplete=(id)=>{
  settoDos((old)=>old.map((oldTodo)=> oldTodo.id === id ? {...oldTodo, completed: !oldTodo.completed}   : oldTodo))
}
 
useEffect(() => {
  const toDos=JSON.parse(localStorage.getItem("toDos"))
  if(toDos && toDos.length >0){
    settoDos(toDos)
  }
}, [])


useEffect(()=>{
  localStorage.setItem("toDos", JSON.stringify (toDos))
},[toDos])


  return (
    <TodoProvider value={{addTodo,deleteTodo,updateTodo,toDos,ToggleComplete}}>
      {/* <div className="bg-[#172842]' min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-black">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">
            Manage Your To Do
          </h1> */}

<div className="min-h-screen bg-blue-100 flex items-center justify-center">
  <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md px-4 py-3">
    <h1 className="text-2xl font-bold text-center text-gray-800 mb-8 mt-2">Manage Your To-Do List</h1>
          
          <div className="mb-4">{<TodoForm />}</div>
          <div className="flex-wrap flex gap-y-3">
            {toDos.map((todo)=>(
              <div key={todo.id}
              className='w-full'>
                    <TodoItem  todo={todo}/>
              </div>
            ))}
          </div>

        </div>

      </div>
    </TodoProvider>
  )
}

//default app.jsx task of dolist project

export default App
