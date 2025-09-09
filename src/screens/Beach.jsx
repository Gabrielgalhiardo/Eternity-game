import ResetButton from '../components/ResetButton/ResetButton';
import BasicButtons from '../components/BasicButtons/BasicButtons';

function Beach(props) {
  return (
    <div className='app'>

      <div className='menu'>
        <BasicButtons
          onMain={props.onMain}
          onStore={props.onStore}
          onBet={props.onBet}
          onBeach={props.onBeach} />
      </div>
      <h1>Em Breve...</h1>
      <ResetButton
        onclick={props.resetProgress}
      />
    </div>
  );
}
export default Beach;