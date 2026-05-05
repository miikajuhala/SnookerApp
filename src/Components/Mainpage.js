
import React from "react";
import { useNavigate } from "react-router-dom";
import { gameStorageService } from "../gameStorageService";


export default function Mainpage() {
    const navigate = useNavigate();
    const [savedGames, setSavedGames] = React.useState([]);

    React.useEffect(() => {
        setSavedGames(gameStorageService.getGames());
    }, []);

    const latestGame = savedGames[0];
    const latestGameLabel = latestGame
        ? `${latestGame.player1} ${latestGame.player1Score} - ${latestGame.player2Score} ${latestGame.player2}`
        : "No saved frames";

    return (
        <main className="mainpage-shell">
            <section className="mainpage-hero" aria-labelledby="mainpage-title">
                <div className="mainpage-content">
                    {/*<p className="mainpage-kicker">Snooker scorekeeper</p>*/}
                    <h1 id="mainpage-title">Snooker</h1>

                    <div className="mainpage-actions">
                        <button
                            className="mainpage-action mainpage-action-primary"
                            type="button"
                            onClick={() => navigate("/snooker")}
                        >
                            <span className="mainpage-action-mark mainpage-action-mark-red" aria-hidden="true" />
                            <span>
                                <strong>New frame</strong>
                                <small>Open scorer</small>
                            </span>
                        </button>

                        <button
                            className="mainpage-action"
                            type="button"
                            onClick={() => navigate("/results")}
                        >
                            <span className="mainpage-action-mark mainpage-action-mark-black" aria-hidden="true" />
                            <span>
                                <strong>History</strong>
                                <small>Saved frames</small>
                            </span>
                        </button>
                    </div>

                    <div className="mainpage-stats" aria-label="Saved game overview">
                        <div>
                            <span>Saved frames</span>
                            <strong>{savedGames.length}</strong>
                        </div>
                        <div>
                            <span>Latest</span>
                            <strong>{latestGameLabel}</strong>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
