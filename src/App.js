
import './App.css';
import React from 'react';
import {Routes, Route} from "react-router-dom";
import Login from './Components/Login';
import Mainpage from './Components/Mainpage';
import Snooker from './Components/Snooker';
import Results from './Components/Results';
import BottomNavigation1 from './Components/BottomNavigation1';
import Settings from './Components/Settings';
import { Snackbar } from '@mui/material';
import MuiAlert from '@mui/material/Alert';
import { confirmAlert } from 'react-confirm-alert'; 
import 'react-confirm-alert/src/react-confirm-alert.css'
import Helmet from 'react-helmet';
import { gameStorageService } from './gameStorageService';
// import * as all from 'react-paper-css';

const initialBalls = {
  reds: 15,
  colors: 6,
  yellow: true,
  green: true,
  brown: true,
  blue: true,
  pink: true,
  black: true,
  lastRedNeedsColor: false,
  nextShot: "red",
}

const initialUndo = {
  totalBalls: null,
  player1: null,
  player2: null,
  rules: null,
}

const getNextShotForTable = (balls) => {
  if (balls.reds > 0) {
    return "red"
  }

  if (balls.lastRedNeedsColor) {
    return "color"
  }

  return "finalColor"
}

function App() {

  const [open, setOpen] = React.useState(false)
  const [msg, setMsg] =  React.useState('')
  const [msgSeverity, setMsgSeverity] = React.useState('success')


   //Snookers infromation stored here during game
   const [totalBalls, settotalBalls] = React.useState(initialBalls)
   const [undo, setundo] = React.useState(initialUndo)
   const [player1, setPlayer1] = React.useState({id: 1, name: "P1", points: 0, fouls: 0})
   const [player2, setPlayer2] = React.useState({id: 2, name: "P2", points: 0, fouls: 0})
   const [rules, setRules] = React.useState({enforced: false, activePlayerId: 1})




  // handles saving current game
  const saveGame =()=>{
    try {
      gameStorageService.saveGame({
        "name": "Snooker",
        "player1": player1.name,
        "player2": player2.name,
        "player1Score": player1.points, 
        "player2Score": player2.points,
        "player1Fouls": player1.fouls,
        "player2Fouls": player2.fouls,
        "reds": totalBalls.reds,
        "colors": totalBalls.colors,
        "black": totalBalls.black,
        "pink": totalBalls.pink,
        "blue": totalBalls.blue,
        "green": totalBalls.green,
        "brown": totalBalls.brown,
        "yellow": totalBalls.yellow,
        "lastRedNeedsColor": totalBalls.lastRedNeedsColor,
        "nextShot": totalBalls.nextShot,
        "rulesEnforced": rules.enforced,
        "activePlayerId": rules.activePlayerId
      });
      setOpen(true);
      setMsgSeverity("success");
      setMsg("Save successfull");
    } catch (error) {
      console.log(error);
      setOpen(true);
      setMsgSeverity("warning");
      setMsg("Error saving game");
    }
  }

  //  function that handles full restart
   const restartGame = ()=>{
    confirmAlert({
      width: "44px",
      title: 'Restart scores and table?',
      message: "Scores will not be saved",
      buttons: [
        {
          label: 'Yes',
          onClick: () => 
          {
            settotalBalls(initialBalls)
            setundo(initialUndo)
            setPlayer1({...player1, points: 0, fouls: 0})
            setPlayer2({...player2, points: 0, fouls: 0})
            setRules({enforced: false, activePlayerId: 1})
            setOpen(true)
            setMsgSeverity("success")
            setMsg("Restarted")
            
          }
        },
        {
          label: 'No',
          onClick: () => console.log("nope")
        }
      ]
    });
  }

   // function that handles undo button in snooker game
   const undoRecent = ()=>{ 
      if(!undo.totalBalls || !undo.player1 || !undo.player2){
        setOpen(true)
        setMsgSeverity("warning")
        setMsg("Nothing to undo")
        return
      }
      settotalBalls(undo.totalBalls)
      setPlayer1(undo.player1)
      setPlayer2(undo.player2)
      if(undo.rules){
        setRules(undo.rules)
      }
      setundo(initialUndo)
      //inform user after undo
      setOpen(true)
      setMsgSeverity("success")
      setMsg("Undo success")
   }

   const toggleRuleEnforcement = () => {
    const inferredNextShot = getNextShotForTable(totalBalls);
    settotalBalls({
      ...totalBalls,
      nextShot: !rules.enforced ? inferredNextShot : totalBalls.nextShot,
    })
    setRules({
      ...rules,
      enforced: !rules.enforced,
    })
    setOpen(true)
    setMsgSeverity("success")
    setMsg(!rules.enforced ? "Rules enforced" : "Arcade mode")
   }
  
  // snackbar
  const Alert = React.forwardRef(function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
  });

  return (
    

  <div>
  <Helmet>
  <style>{'body { background-color: #f8f0e2; }'}</style>
  </Helmet>
           
  
 

      {/* <Body with all functionalities */}
      <Routes>
          <Route path="/login"  element={<Login />}></Route>
          <Route path="/" element={<Mainpage /> }></Route>
          <Route path="/snooker"  element={<Snooker totalBalls={totalBalls} settotalBalls={settotalBalls} undo={undo} setundo={setundo} player1={player1} setPlayer1={setPlayer1} player2={player2} setPlayer2={setPlayer2} rules={rules} setRules={setRules} toggleRuleEnforcement={toggleRuleEnforcement} restartGame={restartGame} undoRecent={undoRecent} setOpen={setOpen} setMsg={setMsg} setMsgSeverity={setMsgSeverity} saveGame={saveGame}/> }> </Route>
          <Route path="/results"  element={<Results settotalBalls={settotalBalls} setundo={setundo} setPlayer1={setPlayer1} setPlayer2={setPlayer2} setRules={setRules} setOpen={setOpen} setMsg={setMsg} setMsgSeverity={setMsgSeverity}/>}></Route>
          <Route path="/settings" element={<Settings />}></Route>
      </Routes>
      
 

    {/* //Navigation bar */}
    <BottomNavigation1></BottomNavigation1>
    
  
   
   <Snackbar
        lenght={13}
        open={open}
        anchorOrigin={{ vertical:"bottom", horizontal:"center" }}
        autoHideDuration={msgSeverity === "warning" ? 4000 : 2000}
        onClose={()=>setOpen(false)}
      >
        <Alert
          severity={msgSeverity}
          icon={false}
          sx={{
            minWidth: 280,
            maxWidth: "calc(100vw - 32px)",
            alignItems: "center",
            justifyContent: "center",
            "& .MuiAlert-message": {
              flex: 1,
              textAlign: "center",
            },
          }}
        >
          {msg}
        </Alert>
      </Snackbar>

 
  
 
  
  </div>

  );
}

export default App;
