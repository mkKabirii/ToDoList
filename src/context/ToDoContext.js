import { createContext, use, useContext } from "react";

export const ToDoContext = createContext({
    toDos: [{
        id:1,
        title: 'ToDo message',
        completed: false,  
    }],
    addTodo: (todo) =>{},
    updateTodo:(id, todo)=>{},
    deleteTodo:(id)=>{},
    ToggleComplete:(id)=>{}
})


export const useTodo =() =>{
    return useContext(ToDoContext)
}

export const TodoProvider = ToDoContext.Provider