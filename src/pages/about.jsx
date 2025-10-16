import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export default function About() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        ¿Qué son las criptomonedas?
      </Typography>
      <Typography variant="body1">
        Las criptomonedas son activos digitales que utilizan criptografía para asegurar las transacciones y controlar la creación de nuevas unidades. A diferencia de las monedas tradicionales, las criptomonedas operan de manera descentralizada, generalmente sobre una red blockchain, lo que permite transferencias seguras y transparentes entre usuarios sin necesidad de intermediarios.
        <br /><br />
        Bitcoin fue la primera criptomoneda y sigue siendo la más conocida, pero existen miles de alternativas como Ethereum, Litecoin y muchas más. Las criptomonedas pueden utilizarse como medio de intercambio, reserva de valor o para acceder a servicios y aplicaciones descentralizadas.
        <br /><br />
        Su valor puede ser muy volátil y está influenciado por factores como la oferta, la demanda, la adopción tecnológica y la regulación. Aunque presentan riesgos, también ofrecen oportunidades de innovación y democratización financiera.
      </Typography>
    </Box>
  );
}
