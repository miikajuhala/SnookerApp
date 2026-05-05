
import React from "react";
import { Box, Container, Paper, Typography } from "@mui/material";
import { gameStorageService } from "../gameStorageService";
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useNavigate } from "react-router-dom";



export default function Results(props) {

    //storing frames
    const [frames, setFrames] = React.useState([]);
    const navi = useNavigate()

    React.useEffect(() => {getFrames()}, []);


    const getFrames = () =>{
        const games = gameStorageService.getGames();
        setFrames(games);
    }

    const deleteGame = (gameId) => {
        gameStorageService.deleteGame(gameId);
        getFrames();
        props.setOpen(true);
        props.setMsg("Game deleted");
    }

    
    //
     const continueGame =(i)=>{
        const frame = frames[i];
        props.settotalBalls({
            reds: frame.reds,
            colors: frame.colors ?? 6,
            yellow: frame.yellow,
            green: frame.green,
            brown: frame.brown,
            blue: frame.blue,
            pink: frame.pink,
            black: frame.black,
            lastRedNeedsColor: frame.lastRedNeedsColor ?? false,
            nextShot: frame.nextShot ?? "red"
        })
        props.setundo({totalBalls: null, player1: null, player2: null})
        props.setPlayer1({id: 1,  name: frame.player1, points: frame.player1Score, fouls: frame.player1Fouls ?? 0})
        props.setPlayer2({id: 2,  name: frame.player2, points: frame.player2Score, fouls: frame.player2Fouls ?? 0});
        props.setRules({
            enforced: frame.rulesEnforced ?? false,
            activePlayerId: frame.activePlayerId ?? 1
        });
        navi("/snooker")
     }
    
     
    
    return (
    <>
    <Container>

        <Paper sx={{marginBottom:3, marginTop:2}}>
            <h1 className="text">Game History</h1>
        </Paper>

       <Box marginBottom={20}>        
        {frames.length === 0 &&
            <Paper sx={{ padding: 3, textAlign: "center" }}>
                <Typography>No saved games yet.</Typography>
            </Paper>
        }
        {frames.map((frame, index) => 
        
        <Accordion key={frame.id ?? index} className="accordion">
        <AccordionSummary 
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1a-content"
          id="panel1a-header"
        >
            <Typography sx={{marginLeft:2}} >{frame.player1}: {frame.player1Score} </Typography>
            <Typography sx={{marginLeft:7}}>{frame.player2}: {frame.player2Score} </Typography>
        </AccordionSummary>
        <AccordionDetails className="accordion2">
        
            <Typography>
                {new Date(frame.timestamp).toLocaleString()} | reds on table: {frame.reds}
            </Typography>
            <button className="paper-btn-results" onClick={()=>continueGame(index)}>Continue game</button>
            <button className="paper-btn-results" onClick={()=>deleteGame(frame.id)}>Delete</button>
        </AccordionDetails>
        </Accordion>
        

        )}
        </Box>
    </Container>
    </>
    )
}
