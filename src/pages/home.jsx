
import React, { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import { Link } from 'react-router-dom';
import Dashboard from '../components/dashboard';

export default function Home() {
  const [coins, setCoins] = useState([]);
  const [sortOrder, setSortOrder] = useState('desc'); // 'asc' o 'desc'
  const [limit, setLimit] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&sparkline=false`;
    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Error en la respuesta del servidor');
        }
        return response.json();
      })
      .then((data) => {
        setCoins(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err.message);
        setLoading(false);
      });
  }, []);

  // Ordenar y limitar localmente
  const sortedCoins = React.useMemo(() => {
    const sorted = [...coins].sort((a, b) => sortOrder === 'asc' ? a.current_price - b.current_price : b.current_price - a.current_price);
    return limit > 0 ? sorted.slice(0, limit) : sorted;
  }, [coins, sortOrder, limit]);

  return (
    <Box sx={{ position: 'relative' }}>
      <Dashboard 
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        limit={limit}
        setLimit={setLimit}
      />
      <Box sx={{ p: 3 }}>
        <Grid container spacing={2}>
          {sortedCoins.map((coin) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={coin.id}>
              <Card>
                <CardActionArea 
                  sx={{ display: 'flex', justifyContent: 'space-between' }} 
                  component={Link} 
                  to={"/detail/"+coin.id}
                >
                  <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <CardContent sx={{ flex: '1 0 auto' }}>
                      <Typography component="div" variant="h5">
                        {coin.name}
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        component="div"
                        sx={{ color: 'text.secondary' }}
                      >
                        {coin.symbol}
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        component="div"
                        sx={{ color: 'green' }}
                      >
                        {coin.current_price} USD
                      </Typography>
                    </CardContent>
                  </Box>
                  <CardMedia
                    component="img"
                    sx={{ width: 151 }}
                    image={coin.image}
                    alt={`${coin.name} logo`}
                  />
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  )
  
}
