import "./PlaceOfCurrency.css";

function PlaceOfCurrency(props) {
    return (
        <div>
            <h2 className="numberOfCoins">Moedas: {props.coins}</h2>
            <h5 className="perClick">Por Clique {props.value}</h5>
        </div>
    );
}
export default PlaceOfCurrency;