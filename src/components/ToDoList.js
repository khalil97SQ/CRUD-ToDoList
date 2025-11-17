// Components
import ToDo from './ToDo'

import * as React from 'react';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';


import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

import { useTodos, useTodosDispatch } from '../contexts/TodosContext';
import { useToast } from '../contexts/ToastContext';
import { useState, useEffect, useMemo } from 'react';


export default function ToDoList() {

    const todos = useTodos();
    const dispatch = useTodosDispatch();

    const { showHideToast } = useToast();
    

    const [titleInput, setTitleInput] = useState("");
    const [displayedTodosType, setDisplayedTodosType] = useState("all");
    
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [showUpdateDialog, setShowUpdateDialog] = useState(false);

    const [dialogTodo, setDialogTodo] = useState(null);
    


    // Filteration Array
    const completedTodos = useMemo(() => {
        return todos.filter((t) => {
            return t.isCompleted
        })
    }, [todos])
    const notCompletedTodos = useMemo(() => {
        return todos.filter((t) => {
            return !t.isCompleted
        })
    }, [todos])


    let todosToBeRendered = todos;

    if (displayedTodosType === "completed") {
        todosToBeRendered = completedTodos;
    } else if (displayedTodosType === "non-completed"){
        todosToBeRendered = notCompletedTodos;
    } else {
        todosToBeRendered = todos;
    }

    useEffect(() => {
        dispatch({ type: "get" });
    }, [])

    function changeDisplayType(e) {
        setDisplayedTodosType(e.target.value)
    }

    // Add New Task
    function handleAddClick() {
        dispatch({
            type: "added",
            payload: {
                title: titleInput,
            },
        });
        setTitleInput("");
        showHideToast("تمت الإضافة بنجاح")
    }

    // Delete Dialog
    function openDeleteDialog(todo) {
        setDialogTodo(todo)
        setShowDeleteDialog(true)
    }

    function handleDeleteClose() {
        setShowDeleteDialog(false)
    }

    function handleDeleteComfirm() {
        dispatch({
            type: "deleted",
            payload: dialogTodo,
        })
        setShowDeleteDialog(false);
        showHideToast("تم الحذف بنجاح");

    } 
    
    // Update Dialog
    function openUpdateDialog(todo) {
        setDialogTodo(todo)
        setShowUpdateDialog(true)
    }

    function handleUpdateClose() {
        setShowUpdateDialog(false)
    }
    
    function handleUpdateComfirm() {
        dispatch({
            type: "updated",
            payload: dialogTodo
        })
        setShowUpdateDialog(false); 
        showHideToast("تم التعديل بنجاح")
    }

    const todosJsx = todosToBeRendered.map((t) => {
        return <ToDo key={t.id} todo={t} showDelete={openDeleteDialog} showUpdate={openUpdateDialog} />
    })

    return (
    <>
        {/* Delete Modal */}
        <Dialog
        onClose={handleDeleteClose}
        open={showDeleteDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        style={{direction: "rtl"}}
    >
            <DialogTitle variant="h4" id="alert-dialog-title">
                {"هل انت متأكد من رغبتك في حذف المهمة"}
            </DialogTitle>
            <DialogContent>
                <DialogContentText variant="h6" id="alert-dialog-description">
                    لا يمكنك التراجع عن الحذف بعد الضغط على حذف المهمة
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleDeleteClose}>إغلاق</Button>
                <Button autoFocus onClick={() => {handleDeleteComfirm()}}>
                    حذف المهمة
                </Button>
            </DialogActions>
        </Dialog>
        {/* === Delete Modal === */}
            
        {/* Update Modal */}
        <Dialog
        onClose={handleUpdateClose}
        open={showUpdateDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        style={{direction: "rtl"}}
        >
            <DialogTitle variant="h4" id="alert-dialog-title">
                تعديل مهمة
            </DialogTitle>
            <DialogContent >
                <TextField
                    margin="dense"
                    id="name"
                    name="email"
                    label="عنوان المهمة"
                    type="text"
                    fullWidth
                    variant="standard"
                    value={dialogTodo?.title || ""}
                    onChange={(e) => {
                        setDialogTodo({...dialogTodo, title: e.target.value})
                    }}  
                />

                <TextField
                    margin="dense"
                    id="name"
                    name="email"
                    label="التفاصيل"
                    type="text"
                    fullWidth
                    variant="standard"
                    value={dialogTodo?.details || ""}
                    onChange={(e) => {
                        setDialogTodo({...dialogTodo, details: e.target.value})
                    }}      
                />
            </DialogContent>
            
            <DialogActions>
                <Button onClick={handleUpdateClose}>إغلاق</Button>
                <Button autoFocus onClick={() => {handleUpdateComfirm()}}>
                    تأكيد
                </Button>
            </DialogActions>
        </Dialog>
        {/* === Update Modal === */}

            
        <Container maxWidth="sm">
            {/* CONTAINER */}
            <Card sx={{ minWidth: 275 }} style={{
                maxHeight: "80vh",
                overflow: "scroll",
            }}>
                <CardContent>
                    <Typography variant="h2">مهامي</Typography>
                    <Divider />
                    {/* FILTER BUTTON */}
                    <ToggleButtonGroup
                        style={{ direction: "ltr", marginTop: "20px", marginBottom: "20px" }}
                        color="primary"
                        value={displayedTodosType}
                        exclusive
                        onChange={changeDisplayType}
                    >
                        <ToggleButton value="non-completed" color='secondary'>غير المنجز</ToggleButton>
                        <ToggleButton value="completed">المنجز</ToggleButton>
                        <ToggleButton value="all" color='secondary2'>الكل</ToggleButton>
                    </ToggleButtonGroup>
                    {/* ====== FILTER BUTTON ====== */}

                    {/* ALL TODOS */}
                    {todosJsx}
                    {/* ====== ALL TODOS ====== */}

                    {/*  */}
                    <Grid container spacing={2} style={{marginTop: "20px"}}>
                        <Grid size={8}>
                            <TextField value={titleInput} style={{ width: "100%" }} id="outlined-basic" label="اضف مهمة جديدة" variant="outlined" onChange={(e) => {
                                setTitleInput(e.target.value)
                            }}/>
                        </Grid>
                        <Grid size={4}>
                            <Button style={{ height: "100%", width: "100%", fontSize: "20px" }} variant="contained" value={titleInput} onClick={() => {handleAddClick()}} disabled={titleInput.trim().length === 0}>اضافة</Button>
                        </Grid>
                    </Grid>
                    {/*  */}
                </CardContent>
            </Card>
        </Container>
        </>
    );
}