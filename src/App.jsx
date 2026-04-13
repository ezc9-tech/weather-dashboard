import { useEffect, useState} from "react"
import { Routes, Route } from "react-router"
import Header from "./components/Header"
import Card from "./components/Card"
import List from "./components/List"
import Filter from "./components/Filter"
import Search from "./components/Search"
import TempChart from "./components/TempChart"
import UvChart from "./components/UvChart"
import Details from "./components/Details"

function Dashboard({ forecast, setWeatherFilter, setDaySearch, searchedForecast, windSpeed, uvIndex, averageTemp, chartTempData, chartUvData }) {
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
      <div className="chart-container">
        <TempChart data={chartTempData} />
        <UvChart data={chartUvData} />
      </div>
    </>
  )
}

function App() {
  const [forecast, setForecast] = useState({
    data: []
  })
  const [weatherFilter, setWeatherFilter] = useState("All")
  const [daySearch, setDaySearch] = useState("")
  const apikey = ""
  
  function fetchForecast () {
    fetch (`https://api.weatherbit.io/v2.0/forecast/daily?lat=47.6061&lon=-122.3328&units=I&key=${apikey}`)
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

  const chartTempData = forecast.data.map(day => ({ name: day.datetime, pv: day.temp}))

  const chartUvData = forecast.data.map(day => ({ name: day.datetime, uv: day.uv }))

  useEffect(fetchForecast, [apikey])

  return (
    <Routes>
      <Route 
        path="/" 
        element={
          <Dashboard 
            forecast={forecast} 
            weatherFilter={weatherFilter} 
            setWeatherFilter={setWeatherFilter} 
            daySearch={daySearch} 
            setDaySearch={setDaySearch}
            filteredForecast={filteredForecast}
            searchedForecast={searchedForecast}
            windSpeed={windSpeed}
            uvIndex={uvIndex}
            averageTemp={averageTemp}
            chartTempData={chartTempData}
            chartUvData={chartUvData}
          />
        } 
      />
      <Route 
        path="/details/:datetime" 
        element={<Details forecastData={forecast.data} />} 
      />
    </Routes>
  )
}

export default App