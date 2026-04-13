import { Link } from "react-router";

export default function List(props) {
    const { data } = props;

    return (
        <div>
            <table>
                <thead>
                    <tr>
                        <th>Day</th>
                        <th>High</th>
                        <th>Low</th>
                        <th>Weather</th>
                        <th>Wind Speed</th>
                        <th>UV Index</th>
                        <th>Details</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item) => (
                        <tr key={item.datetime}>
                            <td>{item.datetime}</td>
                            <td>{item.high_temp}°F</td>
                            <td>{item.low_temp}°F</td>
                            <td>{item.weather.description}</td>
                            <td>{item.wind_spd} mph</td>
                            <td>{item.uv}</td>
                            <td>
                                <Link to={`/details/${item.datetime}`}>🔗</Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}