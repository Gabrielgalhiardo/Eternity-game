import { useState, useEffect } from 'react';
import ResetButton from '../components/ResetButton/ResetButton';
import BasicButtons from '../components/BasicButtons/BasicButtons';
import BoxUpgrade from '../components/boxUpgrade/BoxUpgrade';

function Store(props) {

  return (
    <div className='app'>

      <div className='menu'>
        <BasicButtons
          onMain={props.onMain}
          onStore={props.onStore}
          onBet={props.onBet}
          onBeach={props.onBeach} />
      </div>

      <BoxUpgrade/>
    
      <ResetButton
        onclick={props.resetProgress}
      />
    </div>
  );
}
export default Store;