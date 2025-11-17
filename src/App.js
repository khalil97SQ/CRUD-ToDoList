import { ThemeProvider } from '@emotion/react';
import './App.css';
import ToDoList from './components/ToDoList';
import { createTheme } from '@mui/material';

// import { v4 as uuidv4 } from 'uuid';
// import { useState } from 'react';

import { ToastProvider } from './contexts/ToastContext';
import TodosProvider from './contexts/TodosContext';

// const initialTodos = [
//   {id: uuidv4(), title: "الإفطار", details: "بيض - خياء - بندورة" , isCompleted: false},
//   {id: uuidv4(), title: "غداء", details: "صدور دجاج" , isCompleted: false},
//   {id: uuidv4(), title: "عشاء", details: "زيت زيتون + زعتر" , isCompleted: false},
// ]


const theme = createTheme({
  typography: {
    fontFamily: ["f"],
  },
  palette: {
    primary: {
      main: '#2e7d32',
    },
    secondary: {
      main: '#f44336',
    },
    secondary2: {
      main: '#1976d2',
    },
  },
});

function App() {
  
  // const [todos, setTodos] = useState(initialTodos);

  return (
    <ThemeProvider theme={theme}>
      <TodosProvider>
        <ToastProvider >
          <div className='App' style={{ direction: "rtl", height: "100vh", background: "#006064", paddingTop: "40px" }}>
              <ToDoList />
          </div>
        </ToastProvider>
      </TodosProvider>
      
    </ThemeProvider>
  )
}

export default App;
