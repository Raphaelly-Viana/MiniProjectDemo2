import { useState, useContext } from "react";
import { TodoProvider } from "./Context/TodoContext";
import TodoList from "./Components/TodoList";
import TodoSubmitForm from "./Components/TodoSubmitForm";
import { Grid } from "@mui/material";
import { BrowserRouter } from "react-router-dom";
import AppRoute from "./AppRoute";

function App() {
  return (
    <>
      
        {/* <div className="container"> */}
          {/* <div className="row"> */}
          <TodoProvider>
            <BrowserRouter>
            <AppRoute></AppRoute>
        {/* <Grid container>
          <Grid offset={3}>
            <TodoSubmitForm />
          </Grid>
        </Grid>
        <Grid container spacing={2}>
          <TodoList></TodoList>
        </Grid> */}
        </BrowserRouter>
      </TodoProvider>
          {/* </div>
        </div> */}
      

    </>
  );
}

export default App;
