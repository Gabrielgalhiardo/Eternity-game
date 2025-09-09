import BoxCurrency from '../components/boxCurrency/BoxCurrency';
import ResetButton from '../components/ResetButton/ResetButton';
import BasicButtons from '../components/BasicButtons/BasicButtons';
import { useState, useEffect } from 'react';

function Main(props) {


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


  function bonusCoins() {
    let bonusLvl1 = player.upgradesLvl[0] * 1;
    let bonusLvl2 = player.upgradesLvl[1] * 2;
    let bonusLvl3 = player.upgradesLvl[2] * 5;
    let bonusLvl4 = player.upgradesLvl[3] * 10;
    let bonusLvl5 = player.upgradesLvl[4] * 50;
    let bonusLvl6 = player.upgradesLvl[5] * 100;
    let bonusLvl7 = player.upgradesLvl[6] * 500;
    let bonusLvl8 = player.upgradesLvl[7] * 1000;
    let bonusLvl9 = player.upgradesLvl[8] * 5000;

    const bonus = bonusLvl1 + bonusLvl2 + bonusLvl3 + bonusLvl4 + bonusLvl5 + bonusLvl6 + bonusLvl7 + bonusLvl8 + bonusLvl9;
    return bonus + 1;
  }


  function incrementCoins() {
    setPlayer(prev => ({
      ...prev,
      coins: prev.coins + bonusCoins()
    }));

  }





  return (
    <div className='app'>

      <div className='menu'>
        <BasicButtons
          onMain={props.onMain}
          onStore={props.onStore}
          onBet={props.onBet}
          onBeach={props.onBeach} />
      </div>

      <BoxCurrency
        onclick={() => incrementCoins()}
        value={bonusCoins()}
        coins={player.coins}
      />
      <ResetButton
        onclick={props.resetProgress}
      />
    </div>
  );
}
export default Main;