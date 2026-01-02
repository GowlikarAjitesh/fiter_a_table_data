import axios from "axios";
import { useState, useEffect } from "react";
import "./ApiCall.css";

export default function ApiCall() {
  const [satelliteInfo, setSatelliteInfo] = useState([]);
  const [masterSatelliteInfo, setMasterSatelliteInfo] = useState([]);
  const [satellite, setSatellite] = useState("");
  const [isSuggestion, setIsSuggestion] = useState(false);
  const [suggestionListItems, setSuggestionListItems] = useState([]);
  const [sortBy, setSortBy] = useState("none");
  const [sortAs, setSortAs] = useState("asc");

  useEffect(() => {
    axios
      .get("https://isro.vercel.app/api/customer_satellites")
      .then((response) => {
        const satellites = response.data.customer_satellites.map((item) => ({
          ...item,
          mass: Number(item.mass) || 0,
        }));

        setSatelliteInfo(satellites);
        setMasterSatelliteInfo(satellites);
      })
      .catch(console.error);
  }, []);

  function handleFilterChange(event) {
    const value = event.target.value.toLowerCase();
    setSatellite(value);

    if (!value) {
      setSuggestionListItems([]);
      setIsSuggestion(false);
      setSatelliteInfo(masterSatelliteInfo);
      return;
    }

    const uniqueCountries = new Map();

    for (let item of masterSatelliteInfo) {
      if (
        item.country &&
        item.country.toLowerCase().includes(value) &&
        !uniqueCountries.has(item.country)
      ) {
        uniqueCountries.set(item.country, item);
      }
    }

    setSuggestionListItems(Array.from(uniqueCountries.values()).slice(0, 10));
    setIsSuggestion(true);
  }

  function handleSuggestionClick(country) {
    setSatellite(country.toLowerCase());
    setIsSuggestion(false);
    setSuggestionListItems([]);
  }

  function handleFilterClick() {

    const filteredList = masterSatelliteInfo.filter(
      (item) => item.country && item.country.toLowerCase().includes(satellite)
    );
    setSatelliteInfo(filteredList);
  }

  function parseDDMMYYYY(dateStr) {
  if (!dateStr) return null;

  const [dd, mm, yyyy] = dateStr.split("-");
  return new Date(yyyy, mm - 1, dd); // month is 0-based
}
function handleSortClick() {
  if (sortBy === "none") return;

  const sorted = [...satelliteInfo].sort((a, b) => {
    const valA = a[sortBy];
    const valB = b[sortBy];

    if (typeof valA === "number") {
      return sortAs === "asc" ? valA - valB : valB - valA;
    }

    if (sortBy === "launch_date") {
      const dateA = parseDDMMYYYY(valA);
      const dateB = parseDDMMYYYY(valB);

      if (!dateA || !dateB) return 0;

      return sortAs === "asc"
        ? dateA - dateB
        : dateB - dateA;
    }

    return sortAs === "asc"
      ? String(valA).localeCompare(String(valB))
      : String(valB).localeCompare(String(valA));
  });

  setSatelliteInfo(sorted);
}


  return (
    <div className="container">
      <h1>Satellite Information Chart</h1>
      <div className="filter-box">
        <h2>Search & Suggestions</h2>
        <div className="filters">
          <input
            type="text"
            placeholder="Search Satellites Information..."
            value={satellite}
            onChange={handleFilterChange}
          />
          <button onClick={handleFilterClick} style={isSuggestion && suggestionListItems.length === 0 ? {"cursor" : "not-allowed"}: {"cursor" : "pointer"}}>Search</button>
        </div>

        {isSuggestion && (
          <div className="suggestion-box">
            <ul>
              {suggestionListItems.length === 0 ? (
                <li>No Items Found</li>
              ) : (
                suggestionListItems.map((item, index) => (
                  <li
                    key={index}
                    onClick={() => handleSuggestionClick(item.country)}
                  >
                    <strong>{item.country}</strong>
                  </li>
                ))
              )}
            </ul>
          </div>
        )}
      </div>
      <div className="sorting-box">
        <h2>Sort the data</h2>
        <div>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="none">None</option>
            <option value="id">Id</option>
            <option value="country">Country</option>
            <option value="launcher">Launcher</option>
            <option value="mass">Mass</option>
            <option value="launch_date">Launch Date</option>
          </select>

          <select value={sortAs} onChange={(e) => setSortAs(e.target.value)}>
            <option value="asc">Asc</option>
            <option value="desc">Desc</option>
          </select>

          <button onClick={handleSortClick}>Sort</button>
        </div>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>Id</th>
            <th>Country</th>
            <th>Launcher</th>
            <th>Mass</th>
            <th>Launch Date</th>
          </tr>
        </thead>

        <tbody>
          {satelliteInfo.length > 0 ? (
            satelliteInfo.map((item, index) => (
              <tr key={index}>
                <td>{item.id}</td>
                <td>{item.country}</td>
                <td>{item.launcher}</td>
                <td>{item.mass}</td>
                <td>{item.launch_date}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="no-data">
                No Items Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
