import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

export default function BasicButtons({ onMain, onStore, onBet, onBeach }) {
  const buttonStyle = {
    height: 50,
    fontSize: 16,
    color: '#fff',
    boxShadow: '3px 3px 5px rgba(0, 0, 0, 1)',
    '&:hover': {
      bgcolor: '#4baacdff',
      color: '#000000ff',
      boxShadow: '0 0 20px #61dafb',
    }
  };

  return (
    <Stack spacing={2} direction="row">
      <Button variant="outlined" sx={buttonStyle} onClick={onMain}>
        Inicio
      </Button>
    <Button variant="outlined" sx={buttonStyle} onClick={onStore}>
        Loja
      </Button>
      <Button variant="outlined" sx={buttonStyle} onClick={onBet}>
        Aposta
      </Button>
      <Button variant="outlined" sx={buttonStyle} onClick={onBeach}>
        Praia
      </Button>
    </Stack>
  );
}
