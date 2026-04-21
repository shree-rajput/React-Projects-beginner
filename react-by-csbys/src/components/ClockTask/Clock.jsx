import { useState, useEffect } from "react";

function Clock({colors}) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <h1 style={{color : colors , backgroundColor : "white"}}>{time.toLocaleTimeString()}</h1>;
}

export default Clock;
