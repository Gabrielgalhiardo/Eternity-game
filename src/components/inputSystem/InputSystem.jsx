import { useState, useEffect, useRef } from "react";
import MaskedInput from "../maskedInput/MaskedInput";
import './ImputSystem.css';

function InputSystem({ gameLength, playTrigger, onGameEnd, setCompletedNumbers }) {
    const [numbersPlayer, setNumbersPlayer] = useState(Array(gameLength).fill(''));
    const [displaySortedNumbers, setDisplaySortedNumbers] = useState(Array(gameLength).fill('-'));
    const intervalRef = useRef(null);
    const [matchResults, setMatchResults] = useState([]);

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
        console.log("Número sorteado (final):", finalSortedNumbers.join(''));

        let count = 0;
        const animationDuration = 2000;
        const intervalTime = 100;

        intervalRef.current = setInterval(() => {
            const randomDigits = Array.from({ length: gameLength }, () => Math.floor(Math.random() * 10).toString());
            setDisplaySortedNumbers(randomDigits);
            count += intervalTime;
            if (count >= animationDuration) {
                clearInterval(intervalRef.current);
                setDisplaySortedNumbers(finalSortedNumbers);
            }
        }, intervalTime);

        setTimeout(() => {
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
            onGameEnd(acertos);
            setNumbersPlayer(Array(gameLength).fill(''));
        }, animationDuration + 2000);

        return () => {
            clearInterval(intervalRef.current);
        };
    }, [playTrigger, gameLength, onGameEnd]);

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
            <p style={{marginTop: '20px'}}>Seus números:</p>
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