
import React from "react";

import {useNavigate} from "react-router-dom";
import { Stack } from "@mui/material";


export default function Mainpage() {

    let Navigate = useNavigate();

    return (
      <div>
      
    {/* <Container fixed class="bg1">  */}
   
    <Stack 
      direction="column"
      justifyContent="center"
      alignItems="center"
      spacing={4}
    >
        <div class="otsikko">Snooker</div>
        <input onClick={()=>Navigate("/snooker")}  type="button" class="paper-btn-menu textfont h1"  value="Snooker"/>
        <input onClick={()=>Navigate("/results")} type="button" class="paper-btn-menu textfont h1" value="History"/>
    </Stack>

    
    {/* </Container> */}
    </div>
    )
}
