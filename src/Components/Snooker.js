
import React from "react";
import { Box, Paper, Grid} from "@mui/material";
import { DropTarget } from 'react-drag-drop-container';
import SnookerTable from "./SnookerTable";
import table2 from "./table2.png"
import Foul from "./Foul";
import Scores from "./Scores";

const finalColorOrder = ["yellow", "green", "brown", "blue", "pink", "black"];

const getNextFinalColor = (balls) => finalColorOrder.find((ball) => balls[ball]);

const getRequiredBallText = (balls) => {
    if (balls.reds > 0 && balls.nextShot === "red") {
        return "red";
    }

    if (balls.reds > 0 && balls.nextShot === "color") {
        return "any color";
    }

    if (balls.lastRedNeedsColor) {
        return "color after last red";
    }

    return getNextFinalColor(balls) || "frame complete";
};

const getNextShotAfterVisitEnds = (balls) => {
    if (balls.reds > 0) {
        return "red";
    }

    if (balls.lastRedNeedsColor) {
        return "color";
    }

    return "finalColor";
};

const getOpponent = (player, player1, player2) => player.id === player1.id ? player2 : player1;

const getOpponentSetter = (player, setPlayer1, setPlayer2) => player.id === 1 ? setPlayer2 : setPlayer1;



//TODO: Pirun siisti jos mukaan embedded browseriin sääntösivu joltai netisivulta

export default function Snooker(props) {
    const player1Turn = props.rules.enforced && props.rules.activePlayerId === props.player1.id;
    const player2Turn = props.rules.enforced && props.rules.activePlayerId === props.player2.id;

    

    // styles for  elements
    const styles = {
        paperContainer: {
            backgroundRepeat: 'no-repeat',
            backgroundImage: `url(${table2})`,
            backgroundPosition: "center",
            backgroundSize: "contain",
           
            
        },
        targetContainer:{
            height: "100%",
            mt:3,
            backgroundColor: "white",
            bg: "white"
        }
    };

    const showMessage = (message, severity = "success") => {
        props.setOpen(false);
        props.setOpen(true);
        props.setMsgSeverity(severity);
        props.setMsg(message);
    };

    const getActivePlayer = () => props.rules.activePlayerId === props.player1.id ? props.player1 : props.player2;

    const endVisit = () => {
        if (!props.rules.enforced) {
            showMessage("Turn tracking is only available when Enforce Rules is on", "warning");
            return;
        }

        const activePlayer = getActivePlayer();
        const opponent = getOpponent(activePlayer, props.player1, props.player2);
        const nextBalls = {
            ...props.totalBalls,
            nextShot: getNextShotAfterVisitEnds(props.totalBalls),
        };

        props.setundo({
            totalBalls: props.totalBalls,
            player1: props.player1,
            player2: props.player2,
            rules: props.rules,
        });
        props.settotalBalls(nextBalls);
        props.setRules({...props.rules, activePlayerId: opponent.id});
        showMessage("No ball potted. Turn: "+opponent.name+". Next: "+getRequiredBallText(nextBalls));
    };

    // Handles hits to players DnD score areas
    const handleHit =(e, player, setplayer)=>{
        const shot = e.dragData;
        const undoState = {
            totalBalls: props.totalBalls,
            player1: props.player1,
            player2: props.player2,
            rules: props.rules,
        };
        const addPoints = () => setplayer({...player, points: player.points + shot.points});
        const applyFoul = (message, points = shot.points) => {
            const opponent = getOpponent(player, props.player1, props.player2);
            const setOpponent = getOpponentSetter(player, props.setPlayer1, props.setPlayer2);
            const foulPoints = Math.max(4, points || 4);
            const nextBalls = {
                ...props.totalBalls,
                nextShot: getNextShotAfterVisitEnds(props.totalBalls),
            };

            props.setundo(undoState);
            props.settotalBalls(nextBalls);
            setplayer({...player, fouls: player.fouls + 1});
            setOpponent({...opponent, points: opponent.points + foulPoints});
            props.setRules({...props.rules, activePlayerId: opponent.id});
            showMessage(message+" Foul: "+foulPoints+" points to "+opponent.name+". Next: "+getRequiredBallText(nextBalls), "warning");
        }

        if(props.rules.enforced){
            const nextRequired = getRequiredBallText(props.totalBalls);
            const activePlayer = getActivePlayer();

            if(player.id !== activePlayer.id){
                showMessage("It is "+activePlayer.name+"'s turn. End the visit first if no ball was potted.", "warning");
                return
            }

            if(shot.type==="foul"){
                applyFoul(player.name+" committed a foul", shot.points);
                return
            }

            if(shot.type==="reds"){
                if(props.totalBalls.reds <= 0 || props.totalBalls.nextShot !== "red"){
                    applyFoul("Wrong ball. Next legal ball is "+nextRequired, shot.points);
                    return
                }

                const reds = props.totalBalls.reds - 1;
                props.setundo(undoState)
                props.settotalBalls({
                    ...props.totalBalls,
                    reds,
                    lastRedNeedsColor: reds === 0,
                    nextShot: "color",
                })
                addPoints()
                props.setRules({...props.rules, activePlayerId: player.id})
                showMessage(shot.points+" point added to "+player.name+". Next: color")
                return
            }

            if(shot.type==="colors" && props.totalBalls.reds > 0){
                if(props.totalBalls.nextShot !== "color"){
                    applyFoul("Wrong ball. Next legal ball is "+nextRequired, shot.points);
                    return
                }

                props.setundo(undoState)
                props.settotalBalls({
                    ...props.totalBalls,
                    lastRedNeedsColor: false,
                    nextShot: "red",
                })
                addPoints()
                props.setRules({...props.rules, activePlayerId: player.id})
                showMessage(shot.points+" points added to "+player.name+". Next: red")
                return
            }

            if(shot.type==="colors" && props.totalBalls.reds <= 0){
                if(!props.totalBalls[shot.ball]){
                    applyFoul(shot.ball+" is already off the table", shot.points);
                    return
                }

                if(props.totalBalls.lastRedNeedsColor){
                    props.setundo(undoState)
                    props.settotalBalls({
                        ...props.totalBalls,
                        lastRedNeedsColor: false,
                        nextShot: "finalColor",
                    })
                    addPoints()
                    props.setRules({...props.rules, activePlayerId: player.id})
                    showMessage(shot.points+" points added to "+player.name+". Next: "+getNextFinalColor(props.totalBalls))
                    return
                }

                const nextFinalColor = getNextFinalColor(props.totalBalls);
                if(shot.ball !== nextFinalColor){
                    applyFoul("Wrong ball. Next legal ball is "+nextFinalColor, shot.points);
                    return
                }

                props.setundo(undoState)
                props.settotalBalls({
                    ...props.totalBalls,
                    [shot.ball]: false,
                    colors: props.totalBalls.colors-1,
                    nextShot: "finalColor",
                })
                addPoints()
                props.setRules({...props.rules, activePlayerId: player.id})
                const nextBall = getNextFinalColor({...props.totalBalls, [shot.ball]: false});
                showMessage(shot.points+" points added to "+player.name+(nextBall ? ". Next: "+nextBall : ". Frame complete"))
                return
            }

            return
        }

        //if red ball, -1 red ball and add score for player
        if(shot.type==="reds"){
            if(props.totalBalls.reds <= 0){
                props.setOpen(true)
                props.setMsgSeverity("warning")
                props.setMsg("No reds left on table")
                return
            }

            const reds = props.totalBalls.reds - 1;
            props.setundo(undoState)
            props.settotalBalls({
                ...props.totalBalls,
                reds,
                lastRedNeedsColor: reds === 0,
                nextShot: "color",
            })
            addPoints()
        }

        //if type colors, and still 1 or more reds on table, add points and keep colorball on table
        else if(shot.type==="colors" && props.totalBalls.reds>=1){
            props.setundo(undoState)
            addPoints()
        }

        //if type colors, and 0 reds on table, score the final post-red color or clear colors
        else if(shot.type==="colors" && props.totalBalls.reds<=0){
            if(!props.totalBalls[shot.ball]){
                props.setOpen(true)
                props.setMsgSeverity("warning")
                props.setMsg(shot.ball+" is already off the table")
                return
            }

            const isFinalPostRedColor = props.totalBalls.lastRedNeedsColor;
            props.setundo(undoState)
            props.settotalBalls({
                ...props.totalBalls,
                [shot.ball]: isFinalPostRedColor ? true : false,
                colors: isFinalPostRedColor ? props.totalBalls.colors : props.totalBalls.colors-1,
                lastRedNeedsColor: false,
                nextShot: isFinalPostRedColor ? "finalColor" : props.totalBalls.nextShot,
            })
            addPoints()
        }
        // if type foul, add points
        else if(shot.type==="foul"){
            props.setundo(undoState)
            addPoints()
        }

    props.setOpen(false);
    props.setOpen(true)
    props.setMsgSeverity("success")
    props.setMsg(shot.points+" points added to "+player.name)
        
    }

    

    return (
    <>
    <Box sx={{minWidth:364}} >
            
        {/* Scores */}
        <Scores props={props} requiredBall={getRequiredBallText(props.totalBalls)} onEndVisit={endVisit}></Scores>

        
        {/* snooker table, with draggable snookerballs */}
        <Grid container>
        
            {/* player 1 target */}
            <Grid  item xs={1.33333} sm={3.15} xl={4.5} sx={styles.targetContainer}> 
                <Paper className={`sivupaneeli ${player1Turn ? "active-player-dropzone" : ""}`} elevation={20} sx={{bgcolor: styles.targetContainer.bg}}>
                    <DropTarget 
                        targetKey="foo" 
                        onHit={(e)=>handleHit(e, props.player1, props.setPlayer1)}>
                        <Box className="my_target" sx={{height:450}}> P1</Box>
                    </DropTarget>
                </Paper>
            </Grid>

            {/*Snooker table component containing draggable balls  */}
            <Grid item  xs={9.33} sm={5.7} xl={3} sx={{height:500}} style={styles.paperContainer}>
                <SnookerTable totalBalls={props.totalBalls} props={props} onEndVisit={endVisit}></SnookerTable>
            </Grid>
            
            
            {/* player 2 target */}
            <Grid item xs={1.33} sm={3.15} xl={4.5} sx={styles.targetContainer}>
                <Paper className={`sivupaneeli ${player2Turn ? "active-player-dropzone" : ""}`} elevation={20} sx={{bgcolor: styles.targetContainer.bg}}>
                    <DropTarget 
                        targetKey="foo" 
                        onHit={(e)=>{handleHit(e, props.player2, props.setPlayer2)}}>
                        <Box className="my_target"  sx={{height:450 }} >P2</Box>
                    </DropTarget>
                </Paper>
            </Grid>
            
        </Grid>




        {/* Some kind of settings / restart options are needed ez to access */}
        {/* Fouls */}
        <Foul totalBalls={props.totalBalls} undoRecent={props.undoRecent} restartGame={props.restartGame} saveGame={props.saveGame} props={props}></Foul>

    </Box>
   
    </>
    )
}
