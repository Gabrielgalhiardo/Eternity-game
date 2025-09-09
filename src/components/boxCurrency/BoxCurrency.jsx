import "./BoxCurrency.css";
import PlaceOfCurrency from "../placeOfCurrency/PlaceOfCurrency";
import Box from "../box/Box";

function BoxCurrency(props) {
    return (
        <Box>
            <div className="place-of-currency">
                <PlaceOfCurrency 
                coins={props.coins}
                value={props.value} />
            </div>
            <div className="image-container">
                <img
                    className="image"
                    src="/coin.webp"
                    alt="coin"
                />
            </div>
            <div className="button-container">
                <button
                className="button-currency"
                    onClick={props.onclick}
                >
                    Ganhar moeda
                </button>
            </div>

        </Box>
    )
}
export default BoxCurrency;