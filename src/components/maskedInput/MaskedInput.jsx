import './MaskedInput.css';


function MaskedInput({ gameLength, value, onChange, matchResults = [] }) {
  const handleInputChange = (e, index) => {
    const char = e.target.value.slice(-1);
    if (/^\d$/.test(char) || char === "") {
      const newValue = [...value];
      newValue[index] = char;
      onChange(newValue);
    }
  };

  return (
    <div className="masked-input">
      {Array.from({ length: gameLength }).map((_, i) => {
        const isCorrect = matchResults[i]; 
        const inputClasses = `input-box ${isCorrect ? 'correct' : ''}`;
        
        return (
          <input
            key={i}
            type="tel"
            className={inputClasses}
            value={value[i] || ''}
            onChange={(e) => handleInputChange(e, i)}
            maxLength={1}
          />
        );
      })}
    </div>
  );
}
export default MaskedInput;