const apikey="3067f2ba995f9d98c4d8e1d6cc072fa7";
const serchBar=document.querySelector('#serch-bar');
const cityInput=document.querySelector('#cityInput');
const weatherResult=document.querySelector('#weather-result');

serchBar.addEventListener('click',()=>{
    const city=cityInput.value;
    if(city){
        getWeather(city);
    }else{
        weatherResult.innerHTML=`<p>please enter a city name.</p>`
    }
});
async function getWeather(city) {
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;
    try{
    const response=await fetch(url);
    const data=await response.json();
    if(data.cod==="404"){
        weatherResult.innerHTML=`<p>city not found</p>`;
    }else{
        weatherResult.innerHTML=`
        <h3>${data.name},${data.sys.country}</h3>
        <p>temperture:${data.main.temp}°C</p>
        <p>weather:${data.weather[0].description}</p>
        <p>wind speed:${data.wind.speed}m/s</p>
        `;
        
    }
    
}catch(error){
    weatherResult.innerHTML="<p>something went wrong.try again!</p>";
}
}