import { useEffect, useState } from "react";
import API from "../api/axios";
import Hubcard from "../components/Hubcard.jsx";
import "./HubGellary.css";

function HubGallery() {
  const [hubs, setHubs] = useState([]);
  const [search, setSearch] = useState("");
  const [stateFilter, setStateFilter] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHubs();
  }, []);

  const getHubs = async () => {
    try {
      setLoading(true);
      const res = await API.get("/hubs");
      setHubs(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredHubs = hubs.filter((hub) => {
    const matchSearch =
      hub.hubName.toLowerCase().includes(search.toLowerCase()) ||
      hub.city.toLowerCase().includes(search.toLowerCase()) ||
      hub.state.toLowerCase().includes(search.toLowerCase());

    const matchState =
      stateFilter === "" ||
      hub.state.toLowerCase() === stateFilter.toLowerCase();

    const matchCity =
      cityFilter === "" ||
      hub.city.toLowerCase() === cityFilter.toLowerCase();

    return matchSearch && matchState && matchCity;
  });

  const states = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", 
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", 
    "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", 
    "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", 
    "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Indore M.P."
  ];

  return (
    <div className="gallery-container">
      <div className="hero-compact">
        <div className="container">
          <h1 className="animate-fade-in-up">Discover Logistics Hubs</h1>
          <p className="animate-fade-in-up">Find and book premium warehouse spaces across India</p>
        </div>
      </div>

      <div className="container">
        <div className="filter-bar animate-fade-in-up">
          <div className="search-wrapper">
            <input 
              type="text" 
              placeholder="Search by name, city or state..." 
              className="gallery-search" 
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
            />
          </div>
          
          <div className="filters-wrapper">
            <select
              className="gallery-filter"
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
            >
              <option value="">All States</option>
              {states.map(state => <option key={state} value={state}>{state}</option>)}
            </select>

            <select
              className="gallery-filter"
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
            >
              <option value="">All Cities</option>
              <option value="Neemuch">Neemuch</option>
              <option value="Indore">Indore</option>
              <option value="Bhopal">Bhopal</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Indore M.P.">Indore M.P.</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="loading-state">
            <div className="loader"></div>
            <p>Loading premium hubs...</p>
          </div>
        ) : (
          <div className="hubs-grid-premium">
            {filteredHubs.length > 0 ? (
              filteredHubs.map((hub) => (
                <Hubcard key={hub._id} hub={hub} />
              ))
            ) : (
              <div className="no-results">
                <h3>No hubs found matching your criteria</h3>
                <button onClick={() => {setSearch(""); setStateFilter(""); setCityFilter("");}} className="btn btn-primary">
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default HubGallery;