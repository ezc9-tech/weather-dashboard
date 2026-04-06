export default function Search({ setDaySearch }) {
  return (
    <div className="search-container">
        <label>Search a date: (yyyy-mm-dd)</label>
        <input type="text" onChange={e => setDaySearch(e.target.value)} />
    </div>
  );
}