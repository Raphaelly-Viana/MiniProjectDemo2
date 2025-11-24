import { useContext } from "react";
import {
  Card,
  CardActionArea,
  CardContent,
  Typography,
  CardActions,
  Button,
} from "@mui/material";
import { TodoContext } from "../Context/TodoContext";
export default function TodoItem({ todo, index }) {
  const { removeTodo, updateTodo } = useContext(TodoContext);
  const textDecorationStyle = {
    textDecoration: todo.isCompleted ? "line-through" : "",
  };
  const delClick = () => {
    removeTodo(index);
  };
  const checkBoxClick = () => {
    const copiedTodo = { ...todo };
    copiedTodo.isCompleted = !copiedTodo.isCompleted;
    updateTodo(index, copiedTodo);
  };
  return (
    <>
      <Card sx={{ maxWidth: 345 }}>
        <CardActionArea>
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {todo.title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {todo.desc}
            </Typography>
          </CardContent>
        </CardActionArea>
        <CardActions>
          <Button size="small" onClick={delClick} color="error">
            Del
          </Button>
          <Button size="small" color="primary">
            Update
          </Button>
        </CardActions>
      </Card>
    </>
  );
}
    {/* // <div className="card" style={{ width: "18rem" }}>
    //   <div className="card-body">
    //     <h5 style={textDecorationStyle}>{todo.title}</h5>
    //     <p style={textDecorationStyle}>{todo.desc}</p>
    //     <div>index: {index}</div>
    //     <div className="form-check">
    //       <input */}
    {/* //         className="form-check-input"
    //         type="checkbox"
    //         onClick={checkBoxClick}
    //         value=""
    //       />
    //       <label className="form-check-label">Is completed</label>
    //     </div>
    //     <button className="btn btn-danger" onClick={delClick}> */}
    {/* //       Del
    //     </button>
    //     <button className="btn btn-primary">Update</button>
    //   </div> */}
    {/* // </div> */}
   