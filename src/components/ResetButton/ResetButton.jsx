import "./ResetButton.css";

function ResetButton(props) {
    return (
        <div>
            <button
            className="reset-button"
            onClick={() => props.onclick()}
            >
                Resetar progresso
            </button>
        </div>
    );
}
export default ResetButton;