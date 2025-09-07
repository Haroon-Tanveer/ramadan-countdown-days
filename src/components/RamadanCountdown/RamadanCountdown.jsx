

import React, { useEffect, useState } from "react";

const RamadanCountdown = () => {
  // Target date in UTC
  const targetDateUTC = new Date("2026-03-18T23:59:59Z");

  // Convert target date to GMT+5 (Asia/Karachi timezone)
  const targetDateGMT5 = new Date(
    targetDateUTC.toLocaleString("en-US", { timeZone: "Asia/Karachi" })
  );

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    function updateCountdown() {
      // Current time in GMT+5
      const nowGMT5 = new Date(
        new Date().toLocaleString("en-US", { timeZone: "Asia/Karachi" })
      );

      const diff = targetDateGMT5 - nowGMT5;

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
    }

    updateCountdown(); // initial call
    const interval = setInterval(updateCountdown, 1000); // update every second
    return () => clearInterval(interval); // cleanup
  }, [targetDateGMT5]);

  return (
    <div className={`text-center p-6 countdown-bg `}>
      <h1 className="relative shadow-2xl mx-auto text-2xl text-yellow-200  font-mono mb-2  ">
        اللهمَّ بَلِّغْنَا رَمَضَانَ
      </h1>
      <h1 className=" text-2xl font-bold mb-2">
        <span className="text-8xl text-yellow-200">
          {timeLeft.days}
          <span className="opacity-30">
            <br />
            DAY`S
          </span>
        </span>
      </h1>
      <span className="text-4xl px-3 bg-red-900  opacity-50  rounded-3xl">
        <span className="opacity-100 text-black ">
          {timeLeft.seconds} Seconds
        </span>
      </span>
      <h2 className="text-3xl text-yellow-200 mt-35">
        {timeLeft.hours} Hours
        <br />
        {timeLeft.minutes} Minutes
      </h2>
    </div>
  );
};

export default RamadanCountdown;
