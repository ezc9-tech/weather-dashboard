import { useParams, useNavigate } from "react-router";

export default function Details({ forecastData }) {
  const { datetime } = useParams();
  const navigate = useNavigate();

  const dayData = forecastData?.find((day) => day.datetime === datetime);

  if (!dayData) {
    return (
      <div className="details-container">
        <div className="details-card">
          <h2>Weather data not found</h2>
          <button onClick={() => navigate(-1)} className="back-button">
            ← Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="details-container">
      <button onClick={() => navigate(-1)} className="back-button">
        ← Go Back
      </button>
      
      <div className="details-card">
        <div className="details-header">
          <h1>Weather for {dayData.datetime}</h1>
          <p className="weather-description">{dayData.weather.description}</p>
        </div>

        <div className="details-grid">
          <div className="detail-item">
            <label>High Temperature</label>
            <span className="detail-value">{dayData.high_temp}°F</span>
          </div>

          <div className="detail-item">
            <label>Low Temperature</label>
            <span className="detail-value">{dayData.low_temp}°F</span>
          </div>

          <div className="detail-item">
            <label>Average Temperature</label>
            <span className="detail-value">{dayData.temp}°F</span>
          </div>

          <div className="detail-item">
            <label>Feels Like</label>
            <span className="detail-value">{dayData.app_max_temp}°F</span>
          </div>

          <div className="detail-item">
            <label>Wind Speed</label>
            <span className="detail-value">{dayData.wind_spd} mph</span>
          </div>

          <div className="detail-item">
            <label>Wind Direction</label>
            <span className="detail-value">{dayData.wind_dir}°</span>
          </div>

          <div className="detail-item">
            <label>UV Index</label>
            <span className={`detail-value uv-${Math.round(dayData.uv)}`}>
              {dayData.uv}
            </span>
          </div>

          <div className="detail-item">
            <label>Humidity</label>
            <span className="detail-value">{dayData.rh}%</span>
          </div>

          <div className="detail-item">
            <label>Pressure</label>
            <span className="detail-value">{dayData.pres} mb</span>
          </div>

          <div className="detail-item">
            <label>Visibility</label>
            <span className="detail-value">{dayData.vis} km</span>
          </div>

          <div className="detail-item">
            <label>Precipitation</label>
            <span className="detail-value">{dayData.precip} mm</span>
          </div>

          <div className="detail-item">
            <label>Snow</label>
            <span className="detail-value">{dayData.snow} mm</span>
          </div>
        </div>

        <div className="details-full-width">
          <label>Weather Icon Code</label>
          <span className="detail-value">{dayData.weather.icon}</span>
        </div>
      </div>
    </div>
  );
}
