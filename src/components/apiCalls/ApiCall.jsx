import axios from "axios";
import { useState, useEffect } from "react";
import './ApiCall.css';

export default function ApiCall() {
  const [satelliteInfo, setSatelliteInfo] = useState([]);
  const [masterSatelliteInfo, SetMasterSatelliteInfo] = useState([]);

  useEffect(() => {
    axios
      .get("https://isro.vercel.app/api/customer_satellites")
      .then((response) => {
        let data = response.data.customer_satellites;
        let satellites = [...data];
        satellites.map((item, index) => {
          if(item.mass.length == 0){
            console.log("Item found", index);
            item.mass = 0;
          }
          item.mass = parseInt(item.mass);
          return item;
        });
        console.log(satelliteInfo.length);
        setSatelliteInfo(satellites);
        SetMasterSatelliteInfo(satellites);
      })
      .catch((error) => {
        console.log("Error ", error);
      });
  }, []);

  function handleFilterChange(event){
    let searchVal = event.target.value.toLowerCase();
    let filteredList = masterSatelliteInfo.filter((item) =>{
      return Object.values(item).some((val) => {
        return String(val).toLowerCase().includes(searchVal);
      });
    });
      setSatelliteInfo(filteredList);
  }
  return (
    <div className="container">
      <h1>Satellite Information Chart</h1>
      <div className="options">
        <div className="filter-box">
          {/* <h1>Filtering - search box, button, suggestions </h1> */}
          <input type="text" placeholder="Search Satellites Information..." name="fliter" onChange={handleFilterChange}/>
          {/* <button>Search</button> */}
        </div>
        <div>Sorting - dropdown and sort according to it.</div>
      </div>
      <table className="table table-bordered">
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
          {satelliteInfo.length > 0 && satelliteInfo.map((item, index) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.country}</td>
              <td>{item.launcher}</td>
              <td>{item.mass}</td>
              <td>{item.launch_date}</td>
            </tr>
          ))}
          {
          
          satelliteInfo.length == 0 && <tr><td colSpan="6"> No Items Found</td></tr>

          }
        </tbody>
      </table>
    </div>
  );
}
