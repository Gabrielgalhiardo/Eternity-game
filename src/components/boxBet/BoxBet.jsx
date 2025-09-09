import "./BoxBet.css";
import Box from "../box/Box";
import { useState, useEffect, useCallback } from "react";
import BoxHeader from "../boxHeader/BoxHeader";
import InputSystem from "../inputSystem/InputSystem";

function BoxBet(props) {
    const [player, setPlayer] = useState(() => {
        const savedPlayer = localStorage.getItem("player");
        return savedPlayer ? JSON.parse(savedPlayer) : { coins: 1000 };
    });

    useEffect(() => {
        localStorage.setItem('player', JSON.stringify(player));
    }, [player]);

    const [betValue, setBetValue] = useState(1);
    const [isPlaying, setIsPlaying] = useState(false);
    const [completedNumbers, setCompletedNumbers] = useState(false);
    const [playTrigger, setPlayTrigger] = useState(0);

    const handleBetChange = (event) => {
        setBetValue(Number(event.target.value));
    };


    const handleBetSubmit = () => {
        if (isPlaying || !completedNumbers || betValue <= 0 || betValue > player.coins) return;

        setGanhos(0);

        setIsPlaying(true);
        setPlayTrigger(prev => prev + 1);
    };

    const [ganhos, setGanhos] = useState(0);
    const onGameEnd = useCallback((acertos) => {
        let multiplier = 0;
        if (acertos === 3) multiplier = 10;
        if (acertos === 2) multiplier = 5;
        if (acertos === 1) multiplier = 3;
        setGanhos((betValue * multiplier) - betValue);
        setPlayer(prev => ({
            ...prev,
            coins: prev.coins + (betValue * multiplier) - betValue
        }));
        console.log(`ganhou: ${(betValue * multiplier) - betValue}`)
        setIsPlaying(false);
    }, [betValue]);

    const canBet = !isPlaying && completedNumbers && betValue > 0 && betValue <= player.coins;

    return (
        <div className="box-bet-container">
            <Box>
                <BoxHeader title="Aposta" coins={player.coins} />
                <div className="box-bet">
                    <InputSystem
                        gameLength={3}
                        playTrigger={playTrigger}
                        onGameEnd={onGameEnd} // Agora a prop é estável
                        setCompletedNumbers={setCompletedNumbers}
                    />
                </div>
            </Box>
            <div className="container-bet-input-value">
                <h3>Valor da aposta</h3>
                <input
                    className="input-bet-value"
                    type="number"
                    value={betValue}
                    onChange={handleBetChange}
                    min={1}
                    max={player.coins}
                />
                <button
                    className="button-bet" onClick={handleBetSubmit}
                    disabled={!canBet}
                >
                    {isPlaying ? 'Sorteando...' : 'Apostar'}
                </button>

                <p
                    className={ganhos >= 0 ? `lucro` : `prejuiso`}
                >Ganho: {ganhos}</p>
            </div>
        </div>
    );
}

export default BoxBet;