import React, { useState } from 'react'
import { useTodo } from '../context/ToDoContext'


function TodoForm() {
    const [todo, setTodo]=useState("")

    const {addTodo}= useTodo()

    const add =(e)=>{
        e.preventDefault()  

        if(!todo) return

        addTodo({id:Date.now(), todo:todo, completed:false})
        setTodo("") 
    }

  return (
   <form onSubmit={add} className='flex'>
    <input type="text" placeholder='Write To do....' 
    className='w-full border border-black/10 rounded-l-lg outline-none px-3 duration-150 bg-white/20 py-1.5' 
    value={todo} onChange={(e)=> setTodo(e.target.value)} />
    <button 
    className='rounded-r-lg py-1 bg-green-600 shrink-0 text-white px-3'
    // className="bg-green-600 text-white px-4 py-2 rounded-r"
    >
        Add
    </button>
   </form>
  )
}
 
export default TodoForm
