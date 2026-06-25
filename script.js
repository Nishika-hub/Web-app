 
// const apiUrl="https://api.openweathermap.org/data/2.5/weather?&units=metric&q=bangalore";

// async function checkWeather(){
//     const response =await fetch(apiUrl + `&appid=${apiKey}`);
//     var data =await response.json();
//     console.log(data);

//     document.querySelector(".city").innerHTML=data.name;
//     document.querySelector(".temp").innerHTML=data.main.temp;
//     document.querySelector(".humidity").innerHTML=data.main.humidity;

    

// }
// checkWeather();
const cityInput=document.querySelector('.city-input')
const searchBtn=document.querySelector('.search-btn')
const apiKey="0497f624ea61d5a748e15c4ffe1149d6"
const notfoundSection=document.querySelector('.not-found-message')
const searchCity=document.querySelector('.search-city-message')
const weatherInfoSection=document.querySelector('.weather')
const Country=document.querySelector('.city')
const temptxt=document.querySelector('.temp')
const humidityVal=document.querySelector('.humidity')
const WindValue=document.querySelector('.Wind')
const pptVal=document.querySelector('.precipitate')
const conditionTxt=document.querySelector('.condition')
const WeatherSummaryimg=document.querySelector('.we-image')
const Datetxt=document.querySelector('.date')
const forecastItemsContainer=document.querySelector('.forecast-container')


searchBtn.addEventListener('click',()=>{
    if(cityInput.value.trim()!=""){
        UpdateWeatherInfo(cityInput.value)
    console.log(cityInput.value)
    cityInput.value=""
    
    }
})
cityInput.addEventListener('keydown',(event) =>{
    if(event.key=='Enter' && cityInput.value.trim()!=""){
UpdateWeatherInfo(cityInput.value)
    // console.log(cityInput.value)
    cityInput.value=""

    }
})
async function getFetchData(endpoint,city){
const apiUrl=`https://api.openweathermap.org/data/2.5/${endpoint}?q=${city}&appid=${apiKey}&units=metric`
const response=await fetch(apiUrl)
return response.json()
}
function getWeatherIcon(id){
if( id>=200 && id<=232)return 'thunderstorm.png'
if( id>=300&& id<=321)return 'drizzle.png'
if(id>=500 && id<=531)return 'rain (1).png'
if(id>=600 && id<=622)return 'snow.png'
if(id>= 701 && id<=781)return 'mist.png'
if(id==800) return 'clear.png'
else return 'clouds.png'


}
function getBackgroundImage(id) {
    if (id >= 200 && id <= 232) return 'thunderBack.jpg'
    if (id >= 300 && id <= 321) return 'drizzelBack.jpg'
    if (id >= 500 && id <= 531) return 'rainBack.jpg'
    if (id >= 600 && id <= 622) return 'snowBack.jpg'
    if (id >= 701 && id <= 781) return 'mistBack.jpg'
    if (id == 800) return 'clearBck.jpg'
    if(id>=801 && id <=804) return 'background (2).jpg'
else return 'background (2).jpg'
}
function getCurrentDate(){
    const currentDate=new Date()
    const options={
        weekday:'short',
        day:'2-digit',
        month:'short'
    }
    return currentDate.toLocaleDateString('en-GB',options)
}
async function UpdateWeatherInfo(city){
   const weatherData= await getFetchData('weather',city) 
   if(weatherData.cod!=200){
    showDisplaySection(notfoundSection)
    return
   }
//    console.log(weatherData);
   const{
    name:country,
    main:{temp,humidity},
    weather:[{id,main}],
    wind:{speed}
   }=weatherData
   console.log("Weather ID:", id)  // ← ye add karo debug ke liye
console.log("Background:", getBackgroundImage(id))  // ← ye bhi

   Country.textContent=country
   temptxt.textContent=Math.round(temp)+ '°C'
   humidityVal.textContent=humidity +'%'
   conditionTxt.textContent=main
   WindValue.textContent=speed +'M/s'
   Datetxt.textContent=getCurrentDate()
   WeatherSummaryimg.src=`images/${getWeatherIcon(id)}`
   document.body.style.backgroundImage = `url('images/${getBackgroundImage(id)}')`
setTimeout(() => {
    document.body.style.backgroundImage = `url('images/${getBackgroundImage(id)}')`
}, 50)
 await updateForecastInfo(city)
   showDisplaySection(weatherInfoSection)
  
}
async function updateForecastInfo(city){
const forecastData = await getFetchData('forecast',city)

const timetaken='12:00:00'
const now = new Date()
const todayDate=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`
// console.log(todayDate)
// console.log(forecastData.list.length)
const firstAvailableDate = forecastData.list[0]?.dt_txt.split(' ')[0]
    const targetDate = forecastData.list.some(item => item.dt_txt.includes(todayDate))
        ? todayDate
        : firstAvailableDate

    const todayForecasts = forecastData.list.filter(item =>
        item.dt_txt.includes(targetDate)
    )

    const maxPop = todayForecasts.length > 0
        ? Math.max(...todayForecasts.map(item => item.pop || 0))
        : 0  // Fallback
        console.log("todayForecasts:", todayForecasts)
console.log("maxPop:", maxPop)
console.log("todayDate:", todayDate)
console.log("firstAvailableDate:", firstAvailableDate)
console.log("targetDate:", targetDate)

    pptVal.textContent = Math.round(maxPop * 100) + '%'

forecastItemsContainer.innerHTML=''
forecastData.list.forEach(forecastWeather =>{
     if(forecastWeather.dt_txt.includes(timetaken) && !forecastWeather.dt_txt.includes(todayDate) ){
        // takes only 12 pm weather data per day 
    // console.log(forecastWeather)
       updateForecastItems(forecastWeather)
     }
})
// console.log(forecastData);
}
function updateForecastItems(weatherData){
console.log(weatherData)
const{
    dt_txt:date,
    weather:[{id}],
    main:{temp}

}=weatherData
const dateforecast=new Date(date)
const dateoptions={
    day:'2-digit',
    month:'short'
}
const dateresult=dateforecast.toLocaleDateString('en-US',dateoptions)
const forecastItem=` <div class="forecast-items">
            <p>${dateresult}</p>
            <img src="images/${getWeatherIcon(id)}">
            <h4>${Math.round(temp)} °C</h4>
          </div>`

          forecastItemsContainer.insertAdjacentHTML('beforeend',forecastItem)
}
function showDisplaySection(section){
[weatherInfoSection,searchCity,notfoundSection].forEach(sec=> sec.style.display='none')
section.style.display=''
}

