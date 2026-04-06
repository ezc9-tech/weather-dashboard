export default function Card(props) {
    const {data, description} = props;
    return (
        <div className="card">
            <span>{data}</span>
            <h2>{description}</h2>
        </div>
    )
}