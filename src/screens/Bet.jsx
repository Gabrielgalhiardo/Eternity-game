import ResetButton from '../components/ResetButton/ResetButton';
import BasicButtons from '../components/BasicButtons/BasicButtons';
import BoxBet from '../components/boxBet/BoxBet';

function Bet(props) {
  return (
    <div className='app'>
      <div className='menu'>
      <BasicButtons 
      onMain={props.onMain}
      onStore={props.onStore} 
      onBet={props.onBet} 
      onBeach={props.onBeach}/>
      </div>
      
      <BoxBet/>

      
      <ResetButton
       onclick={props.resetProgress}
       />
    </div>
  );
}
export default Bet;