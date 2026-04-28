import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css"
import { useState } from 'react';

export default function SearchBox({updateInfo}) {
    let[city,setcity]=useState("");
    const API_URL="https://api.openweathermap.org/data/2.5/weather";
    const API_KEY="02ca872e254476724fa0c8c7a88de576";
    let getWeatherinfo=async ()=>
        {
            let response=await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonResponse=await response.json();
            console.log(jsonResponse)
            let  result={
                city:city,
                temp:jsonResponse.main.temp,
                tempMin:jsonResponse.main.temp_min,
                tempMax:jsonResponse.main.temp_max,
                humidity:jsonResponse.main.humidity,
                feelsLike:jsonResponse.main.feels_like,
                weather:jsonResponse.weather[0].description,
            }
            console.log(result);
            return result;
    };
    let handleChange=(event) =>{
        setcity(event.target.value);
    };
    let handleSubmit= async(event)=>
    {
        event.preventDefault();
        console.log(city);
        
         let newInfo=await getWeatherinfo();
         updateInfo(newInfo);
         setcity("");
    };
    return <div className='SearchBox' >
        <h3>Search for the weather</h3>
        <form onSubmit={handleSubmit}>
        <TextField 
        id="city" 
        label="City name"
        variant="outlined"  
        required onChange={handleChange} 
        value={city}
        /> 
        <br></br><br></br>
        <Button type="submit" variant="outlined">
        search
      </Button>
        </form>
        </div>
}