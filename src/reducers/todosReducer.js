import { v4 as uuidv4 } from 'uuid';



export default function reducer(currentTodos, action) {
    switch (action.type) {
        case "added": {
            const newTodo = {
                id: uuidv4(),
                title: action.payload.title,
                details: "",
                isCompleted: false,
            };
            const updatedTodos = [...currentTodos, newTodo]
            localStorage.setItem("todos", JSON.stringify(updatedTodos))
            return updatedTodos;
        }
            
        case "deleted": {
            const updateTodos = currentTodos.filter((t) => {
                return t.id !== action.payload.id;
            })
            localStorage.setItem("todos", JSON.stringify(updateTodos))
            return updateTodos;
        }
            
        case "updated": {
            const updateTodos = currentTodos.map((t) => {
                if (t.id === action.payload.id) {
                    return {...t, title: action.payload.title, details: action.payload.details}
                } else {
                    return t
                }
            })
            localStorage.setItem("todos", JSON.stringify(updateTodos));
            return updateTodos;
        }
            
        case "get": {
            const storageTodos = JSON.parse(localStorage.getItem("todos") || []);
            return storageTodos;
        } 
            
        case "toggleCompleted": {
            const updateTodos = currentTodos.map((t) => {
                if (t.id === action.payload.id) {
                    const updatedTodo = {
                        ...t,
                        isCompleted: !t.isCompleted,
                    };
                    return updatedTodo;
                }
                return t
            });
            localStorage.setItem("todos", JSON.stringify(updateTodos));
            return updateTodos;
        }
        default: {
            throw Error("Unknown Action" + action.type)
            }
    }
}