import { useState } from "react";

function Weather(){

const [city,setCity] = useState("");
const [weather,setWeather] = useState(null);

const API_KEY = "cff31afcc89bfc2cd64020bc87a515d4";

const getWeather = async () => {

const response = await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
);

const data = await response.json();

setWeather(data);

};

return(

<div>

<h2>Weather App</h2>

<input
type="text"
placeholder="Enter city"
value={city}
onChange={(e)=>setCity(e.target.value)}
/>

<button onClick={getWeather}>Search</button>

{weather && (

<div>

<h3>{weather.name}</h3>

<p>Temperature: {weather.main.temp} °C</p>

<p>Humidity: {weather.main.humidity}%</p>

<p>Condition: {weather.weather[0].description}</p>

</div>

)}

</div>

);

}

export default Weather;