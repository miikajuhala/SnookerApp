
import React from "react";
import {Link} from "react-router-dom";
import {FcAbout} from 'react-icons/fc';
import { Grid } from "@mui/material";

export default function Menu(props) {
    return (
    <>
    
        <div className="topnav" id="myTopnav">
        
        <Grid container  align="center" justifyContent= "left" alignItems = "left" style={{marginLeft: 20}}>
            <Link style={{paddingRight: 40}} to="/"> <FcAbout  size={30} color="primary"/> </Link>
            <Link style={{paddingRight: 40}} to="/snooker">Snooker</Link>
            <Link style={{paddingRight: 40}} to="/results">History</Link>
        </Grid>
        </div>

        
    
    </>
    )
}
