import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css"
export default function InfoBox( {info} ) {
    const INIT_URL="https://images.unsplash.com/photo-1632457309528-5d58ac2e40fc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE0fHxkdXN0eXxlbnwwfHwwfHx8MA%3D%3D"
    return (
        <div className="InfoBox">
        <div className='Card'>
        <Card sx={{ maxWidth: 400 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={INIT_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" component={"span"} sx={{ color: 'text.secondary'  }}>
        <p>Temperature ={info.temp}&deg;C</p>
        <p>Humidity ={info.humidity}</p>
        <p>Min Temp ={info.tempMin}&deg;C</p>
        <p>Max Temp ={info.tempMax}&deg;C</p>
        <p>Feels_Like={info.feelsLike}&deg;C</p>
        </Typography>
      </CardContent>
    </Card>
    </div>
        </div>       
);
}