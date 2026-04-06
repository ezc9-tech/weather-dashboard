import { useEffect, useState} from "react"
import Header from "./components/Header"
import Card from "./components/Card"
import List from "./components/List"
import Filter from "./components/Filter"
import Search from "./components/Search"

function App() {
  const [forecast, setForecast] = useState({
    data: []
  })
  const [weatherFilter, setWeatherFilter] = useState("All")
  const [daySearch, setDaySearch] = useState("")
  const apikey = "158dc630cb0f47fb88fc42b1891e1952"
  
  function fetchForecast () {
    fetch (`https://api.weatherbit.io/v2.0/forecast/daily?lat=47.6061&lon=-122.3328&days=16&units=I&key=${apikey}`)
      .then(response => response.json())
      .then (data =>{ 
        console.log(data)
        setForecast(data)
      })
  }

  const filteredForecast = 
    weatherFilter === "All"
      ? forecast.data
      : forecast.data.filter(day => day.weather.description === weatherFilter)

  const searchedForecast = 
    daySearch === ""
      ? filteredForecast
      : filteredForecast.filter(day => day.datetime === daySearch)

  const windSpeed = searchedForecast.reduce((max, day) => Math.max(max, day.wind_spd), 0)

  const uvIndex = searchedForecast.reduce((max, day) => Math.max(max, day.uv), 0)

  const averageTemp = searchedForecast.reduce((sum, day) => sum + day.temp / searchedForecast.length, 0)

  useEffect(fetchForecast, [])

  return (
    <>
      <Header />
      <div className="card-container">
        <Card description={"City"} data={forecast.city_name} />
        <Card description={"State"} data={forecast.state_code} />
        <Card description={"Country"} data={forecast.country_code} />
        <Card description={"Average Temperature"} data={averageTemp.toFixed(1)}/>
        <Card description={"Highest UV Index"} data={uvIndex}/>
        <Card description={"Fastest Wind Speed"} data={windSpeed}/>
      </div>
      <div className="data-container">
        <Filter setWeatherFilter={setWeatherFilter} data={forecast.data} />
        <Search setDaySearch={setDaySearch} />
        <List data={searchedForecast} />
      </div>
      
    </>
  )
}

export default App