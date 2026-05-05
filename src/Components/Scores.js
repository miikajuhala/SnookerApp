import {Grid, Paper, Tooltip, Typography } from "@mui/material";
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';



export default function Scores(props) {
    const game = props.props;
    const activePlayerName = game.rules.activePlayerId === game.player1.id ? game.player1.name : game.player2.name;

    const styles = {
        paperContainer: {
            background: {
                paper: 'white',
              },
        }

    };

    return (
        
    <Grid 
    container
    justifyContent={"center"}
    >
        <Grid item xs={8}  marginRight={0.5}>
            
            <Paper elevation={1} sx={{bgcolor: styles.paperContainer.background.paper}}>
            <Grid 
            container
            direction={"row"}
            justifyContent={"center"}
            alignItems={"center"}
            textAlign={"center"}
            >

                    

                    <Grid item xs={4.5} m={0.2} mr={1}>
                        <Paper elevation={6} sx={{
                            maxHeight:39,
                            border: game.rules.enforced && game.rules.activePlayerId === game.player1.id ? "2px solid #6c844d" : "none"
                        }}>
                            <Typography variant="overline" display="block" gutterBottom>
                            P1 : {game.player1.points} ({game.player1.fouls})
                            </Typography>
                        </Paper>
                    </Grid>
                    <Grid item xs={4.5} m={0.2} mr={1}>
                        <Paper elevation={6} sx={{
                            maxHeight:39,
                            border: game.rules.enforced && game.rules.activePlayerId === game.player2.id ? "2px solid #6c844d" : "none"
                        }}>
                            <Typography variant="overline" display="block" gutterBottom>
                            P2 : {game.player2.points} ({game.player2.fouls})
                            </Typography>
                        </Paper>
                    </Grid>

                    <Grid item xs={11.5} m={0.2}>
                        <Paper elevation={1} sx={{padding: 0.5}}>
                                <button className="paper-btn-fouls2" onClick={game.toggleRuleEnforcement}>
                                    Enforce Rules: {game.rules.enforced ? "On" : "Off"} <InfoOutlinedIcon sx={{fontSize: 16, verticalAlign: "text-bottom"}} />
                                </button>
                          
                        </Paper>
                    </Grid>
            </Grid>
            </Paper>

        </Grid>
    </Grid>

        )
}
