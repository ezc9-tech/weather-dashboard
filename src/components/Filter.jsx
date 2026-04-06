export default function Filter({ setWeatherFilter, data }) {
    const allDescriptions = data.map(day => day.weather.description);
    const uniqueDescriptions = [...new Set(allDescriptions)];
    const options = ["All", ...uniqueDescriptions]
    return (
        <div className="filter-selector">
            <h3>Filter by Weather</h3>
            <select onChange={(e) => setWeatherFilter(e.target.value)}>
                {options.map(option => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
    )
}