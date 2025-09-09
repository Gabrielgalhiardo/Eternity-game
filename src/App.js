import { useEffect, useState } from 'react';
import './App.css';
import Main from './screens/Main';
import Store from './screens/Store';
import Bet from './screens/Bet';
import Beach from './screens/Beach';
import { Routes, Route, useNavigate } from 'react-router-dom';

function App() {

  const navigate = useNavigate();

  const [player, setPlayer] = useState(() => {
    const savedPlayer = localStorage.getItem("player");
    return savedPlayer ? JSON.parse(savedPlayer) : {
      coins: 0,
      upgradesName: ["Clique", "Duplo Clique", "Triplo Clique", "Quadruplo Clique", "Quintuplo Clique", "Sextuplo Clique", "Setuplo Clique", "Octuplo Clique", "Nono Clique"],
      upgradesCust: [10, 50, 100, 500, 1000, 5000, 10000, 50000, 100000],
      upgradesLvl: [0, 0, 0, 0, 0, 0, 0, 0, 0]
    };
  });
  useEffect(() => {
    localStorage.setItem('player', JSON.stringify(player));
  }, [player]);

  function resetProgress() {
    let confirmReset = window.confirm("Tem certeza que deseja resetar o progresso?");
    if (confirmReset) {
      const resetedPlayer =
      {
        coins: 0,
        upgradesName: ["Clique", "Duplo Clique", "Triplo Clique", "Quadruplo Clique", "Quintuplo Clique", "Sextuplo Clique", "Setuplo Clique", "Octuplo Clique", "Nono Clique"],
        upgradesCust: [10, 50, 100, 500, 1000, 5000, 10000, 50000, 100000],
        upgradesLvl: [0, 0, 0, 0, 0, 0, 0, 0, 0]
      };

      localStorage.removeItem("player");
      setPlayer(resetedPlayer);
      window.location.reload();
    }
  }

  function onMain() { navigate(`/`); }
  function onStore() { navigate(`/store`); }
  function onBet() { navigate(`/bet`); }
  function onBeach() { navigate(`/beach`); }


  return (
    <Routes>
      <Route path="/"
        element={<Main
          resetProgress={resetProgress}
          onMain={onMain}
          onStore={onStore}
          onBet={onBet}
          onBeach={onBeach}
        />} />

      <Route path="/store" element={<Store
        resetProgress={resetProgress}
        onMain={onMain}
        onStore={onStore}
        onBet={onBet}
        onBeach={onBeach}
      />} />

      <Route path="/bet" element={<Bet
        resetProgress={resetProgress}
        onMain={onMain}
        onStore={onStore}
        onBet={onBet}
        onBeach={onBeach}
      />} />
      <Route path="/beach" element={<Beach
        resetProgress={resetProgress}
        onMain={onMain}
        onStore={onStore}
        onBet={onBet}
        onBeach={onBeach}
      />} />
    </Routes>
  );
}

export default App;
