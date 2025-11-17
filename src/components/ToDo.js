import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';


// ICONS
import CheckIcon from '@mui/icons-material/Check';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import ModeEditOutlineOutlinedIcon from '@mui/icons-material/ModeEditOutlineOutlined';


import { useTodosDispatch } from '../contexts/TodosContext';
import { useToast } from '../contexts/ToastContext';

export default function ToDo({todo, showDelete, showUpdate}) {

    const dispatch = useTodosDispatch();
    const {showHideToast} = useToast()


    function handleCheckClick() {
        dispatch({
            type: "toggleCompleted",
            payload: todo,
        })
        showHideToast("تم التعديل بنجاح")
    }

    // Delete
    function handleDeleteClick() {
        showDelete(todo)
    }
    
    // Update
    function handleUpdateClick() {
        showUpdate(todo)
    }

    return (
        <>
            <Card sx={{ minWidth: 275, background: "#006064", color: "white", marginTop: "20px", boxShadow: "5px 5px 12px #006064" }} >
                <CardContent>
                    <Grid container spacing={2} display={"flex"} justifyContent={"space-between"} alignItems={"center"}>

                        <Grid sm={7} xs={6} >
                            <Typography variant="h5" style={{ textAlign: "right", textDecoration: todo.isCompleted ? "line-through" : null }}>{todo.title}</Typography>
                            <Typography variant="h6" style={{ textAlign: "right", textDecoration: todo.isCompleted ? "line-through" : null  }}>{todo.details}</Typography>
                        </Grid>

                        {/* ACTION BUTTON  */}
                        <Grid sm={5} xs={6} display={"flex"} justifyContent={"space-around"} alignItems={"center"}>
                            <IconButton sx={{ p: { xs: "4px", sm: "8px" }, mx: 0.25 }} className='iconButton check' aria-label="delete" style={{ color: todo.isCompleted ? "white" : "#388e3c", background: todo.isCompleted ? "#43a047" : "white", border: todo.isCompleted ? "3px #f57c00 solid" : "2px #2e7d32 solid"}} onClick={()=>{handleCheckClick()}}>
                                <CheckIcon />
                            </IconButton>

                            <IconButton sx={{ p: { xs: "4px", sm: "8px" }, mx: 0.25 }} className='iconButton edit' aria-label="delete" style={{ color: "#1976d2", background: "white", border: "3px #1976d2 solid "}} onClick={handleUpdateClick}>
                                <ModeEditOutlineOutlinedIcon />
                            </IconButton>

                            <IconButton sx={{ p: { xs: "4px", sm: "8px" }, mx: 0.25 }} className='iconButton delete' aria-label="delete" style={{ color: "#d32f2f", background: "white", border: "3px #d32f2f solid "}} onClick={()=>{handleDeleteClick()}}>
                                <DeleteOutlineOutlinedIcon />
                            </IconButton>
                        </Grid>
                        {/* ===== ACTION BUTTON =====  */}

                    </Grid>
                    <Typography variant="h2"></Typography>
                    
                </CardContent>
                
            </Card>
        </>
    );
}