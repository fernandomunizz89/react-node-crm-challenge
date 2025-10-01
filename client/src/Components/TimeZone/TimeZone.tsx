import React, { useState, useEffect } from "react";
import { PiTimerLight } from "react-icons/pi";

const TimeZone = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <p className="text-sky-400 text-xl gap-1 flex items-center">
        <PiTimerLight className="text-[25px]" /> {timezone} - {currentTime.toLocaleTimeString()}
      </p>
    </div>
  );
};

export default TimeZone;
