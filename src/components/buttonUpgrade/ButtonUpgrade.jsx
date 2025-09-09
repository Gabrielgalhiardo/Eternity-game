import './ButtonUpgrade.css';

function ButtonUpgrade(props) {
    return (
        <div className='button-upgrade'>
            <button className='button-upgrade-button' 
            onClick={() => props.buyItem()}
            disabled={props.disabled}>
                <div className='upgrade-title'>Comprar - {props.upgradesName}</div>
                <div className='upgrade-info'>
                    <span className='upgrade-price'>💰 {props.upgradesCust} moedas</span>
                    <span className='upgrade-level'>⬆️ Nível: {props.upgradesLevel}</span>
                </div>
            </button>
        </div>
    );
}
export default ButtonUpgrade;