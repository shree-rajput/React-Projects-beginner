import { useEffect, useState } from "react";
import { Map, Marker, NavigationControl } from "react-map-gl";

import Fly from "./Fly.jsx";
import { ImLocation } from "react-icons/im";
import "./App.css";

function App() {
  // Setting up the state for the latitude
  // and longitude
  const [lat, setLat] = useState(22.5726);
  const [lon, setLon] = useState(88.3639);

  // Setting up the state for the map
  const [viewport, setViewport] = useState({
    latitude: lat,
    longitude: lon,
    zoom: 12,
    bearing: 0,
    pitch: 0,
    width: "100%",
    height: "100vh",
  });

  // Map viewport updates whenever the
  // latitude and longitude changes
  useEffect(() => {
    setViewport({
      latitude: lat,
      longitude: lon,
      zoom: 12,
      transitionInterpolator: new FlyToInterpolator({ speed: 1.0 }),
      transitionDuration: "auto",
      width: "100%",
      height: "100vh",
    });
  }, [lat, lon]);

  return (
    <Map
      mapboxAccessToken={process.env.MAP_KEY}
      initialViewState={{
        longitude: 80,
        latitude: 23,
        zoom: 10,
      }}
      style={{ width: "100%", height: "100vh" }}
      mapStyle="mapbox://styles/mapbox/streets-v11"
    >
      <Fly setLat={setLat} setLon={setLon} />
      <Marker longitude={80} latitude={23} />
    </Map>
  );
}

export default App;
