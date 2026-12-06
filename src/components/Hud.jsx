import { useEffect, useState } from "react";

// Two quiet readouts in the corners of the frame on large screens:
// the local time where the team is, and how far through the page (how much colour) you are.
const Hud = () => {
  const [time, setTime] = useState("");
  const [colour, setColour] = useState(0);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-AU", {
      timeZone: "Australia/Sydney",
      hour: "numeric",
      minute: "2-digit",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30000);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setColour(max > 0 ? Math.round((window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearInterval(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="hud">
      <p>{time && `Newcastle ${time}`}</p>
      <p aria-hidden="true">Colour {String(colour).padStart(3, "0")}%</p>
    </div>
  );
};

export default Hud;
