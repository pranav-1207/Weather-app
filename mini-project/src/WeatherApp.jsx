import SearchBox from "../SearchBox"
import InfoBox from "../InfoBox"
import { useState } from "react"
export default function WeatherApp(){
    const [weatherInfo,setWeatherInfo]=useState({
        city:"Delhi",
        feelsLike: 35.32,
        humidity: 26,
        temp: 36.05,
        tempMax: 36.05,
        tempMin: 36.5,
        weather: "haze",
    });
    let updateInfo=(newInfo)=>{
        setWeatherInfo(newInfo);
    };
    return(
        <div style={{textAlign : "center"}}>
           <h2>Weather App by Pranav</h2> 
           <SearchBox updateInfo={updateInfo}/>
           <InfoBox info={weatherInfo}/>
        </div>
    )
}