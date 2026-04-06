btnElement = document.getElementById("getWeatherBtn")
inputElement = document.getElementById("cityInput")
resultElement = document.getElementById("showWeather")


function renderData(dataWeather) {
    resultElement.innerHTML = `<h2>${dataWeather.name} <sup>${dataWeather.sys.country}</sup></h2>
<p>Temperature : ${dataWeather.main.temp}<sup>°C</sup></p>
<img src="https://openweathermap.org/img/wn/${dataWeather.weather[0].icon}@2x.png" alt="weather icon">
<p>Weather : ${dataWeather.weather[0].description}</p>
`
}

async function fetchAPI(cName) {

    await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cName}&units=metric&appid=e523a17f8a758816f23358e6670edb3c`)
        .then((response) => response.json())
        .then((data) => {
            console.log(data)
            renderData(data)
        })
        .catch((err) => console.log(err))

}
function showWeather() {
    const cityName = inputElement.value
    fetchAPI(cityName)
    inputElement.value = ""
}
btnElement.addEventListener("click", showWeather)