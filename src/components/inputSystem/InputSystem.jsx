import { useState, useEffect, useRef } from "react";
import MaskedInput from "../maskedInput/MaskedInput";
import './ImputSystem.css';

function InputSystem({ gameLength, playTrigger, onGameEnd, setCompletedNumbers }) {
    const [numbersPlayer, setNumbersPlayer] = useState(Array(gameLength).fill(''));
    const [displaySortedNumbers, setDisplaySortedNumbers] = useState(Array(gameLength).fill('-'));
    const [matchResults, setMatchResults] = useState([]);
    const intervalRef = useRef(null);

    useEffect(() => {
        const isComplete = numbersPlayer.every(num => num !== '');
        setCompletedNumbers(isComplete);
    }, [numbersPlayer, setCompletedNumbers]);

    useEffect(() => {
        if (playTrigger === 0) {
            setDisplaySortedNumbers(Array(gameLength).fill('-'));
            return;
        }

        setMatchResults([]);
        const finalSortedNumbers = [];
        for (let i = 0; i < gameLength; i++) {
            finalSortedNumbers.push(Math.floor(Math.random() * 10).toString());
        }
        console.log("Número final:", finalSortedNumbers.join(''));

        const animationInterval = setInterval(() => {
            const randomDigits = Array.from({ length: gameLength }, () => Math.floor(Math.random() * 10).toString());
            setDisplaySortedNumbers(randomDigits);
        }, 100);

        const animationDuration = 2000;
        const PAUSE_DURATION = 1500;

        const gameEndTimeout = setTimeout(() => {
            clearInterval(animationInterval);
            setDisplaySortedNumbers(finalSortedNumbers);

            let acertos = 0;
            const newMatchResults = finalSortedNumbers.map((sortedDigit, index) => {
                const playerDigit = numbersPlayer[index];
                if (playerDigit === sortedDigit) {
                    acertos++;
                    return true;
                }
                return false;
            });
            
            setMatchResults(newMatchResults);

            setTimeout(() => {
                onGameEnd(acertos);
                setNumbersPlayer(Array(gameLength).fill(''));
                setMatchResults([]); 
            }, PAUSE_DURATION);

        }, animationDuration);

        return () => {
            clearInterval(animationInterval);
            clearTimeout(gameEndTimeout);
        };
    }, [playTrigger]);

    return (
        <div>
            <p>Números Sorteados:</p>
            <ul className="sorted-numbers-list">
                {Array.from({ length: gameLength }).map((_, i) => (
                    <li key={i} className="sorted-number-item">
                        {displaySortedNumbers[i]}
                    </li>
                ))}
            </ul>
            <p style={{ marginTop: '20px' }}>Seus números:</p>
            <MaskedInput
                gameLength={gameLength}
                value={numbersPlayer}
                onChange={setNumbersPlayer}
                matchResults={matchResults}
            />
        </div>
    );
}

export default InputSystem;