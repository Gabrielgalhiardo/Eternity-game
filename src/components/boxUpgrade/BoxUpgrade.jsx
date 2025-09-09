import './BoxUpgrade.css';
import Box from '../box/Box';
import ButtonUpgrade from '../buttonUpgrade/ButtonUpgrade';
import { useState, useEffect } from 'react';
import BoxHeader from '../boxHeader/BoxHeader';

function BoxUpgrade(props) {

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

  function buyItem(index) {
    const cost = getUpgradeCost(index);
    if (player.coins >= cost) {
      setPlayer(prev => ({
        ...prev,
        coins: prev.coins - cost,
        upgradesLvl: prev.upgradesLvl.map((lvl, i) =>
          i === index ? lvl + 1 : lvl
        )
      }));
    }
  }

  function getUpgradeCost(index) {
    const baseCost = [10, 50, 100, 500, 1000, 5000, 10000, 50000, 100000][index];
    const level = player.upgradesLvl[index];
    const growthRate = 1.5; // crescimento exponencial
    return Math.floor(baseCost * Math.pow(growthRate, level));
  }




  return (
    <Box>
      <BoxHeader 
      title={"Loja"}
      coins={player.coins} />
      <div className='box-upgrade-buttons'>
        {player.upgradesLvl.map((_, index) => {
          const cost = getUpgradeCost(index);
          const isDisabled = player.coins < cost;

          return (
            <ButtonUpgrade
              key={index}
              index={index}
              buyItem={() => buyItem(index)}
              upgradesCust={cost}
              upgradesName={player.upgradesName[index]}
              upgradesLevel={player.upgradesLvl[index]}
              disabled={isDisabled}
            />
          );
        })}
      </div>

    </Box>
  );
}

export default BoxUpgrade;