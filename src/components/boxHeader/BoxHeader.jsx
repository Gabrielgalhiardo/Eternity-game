import './BoxHeader.css';

function BoxHeader(props) {
    return (
        <div className='box-header'>
            <h1 className='title'>{props.title}</h1>
            <h3 className='coins'>Moedas: {props.coins}</h3>
        </div>
    );
}
export default BoxHeader;