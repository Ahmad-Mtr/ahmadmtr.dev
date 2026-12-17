import { useEffect, useState } from "react";

const TIME_ZONE = "Europe/Berlin";

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
});
const zoneFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: TIME_ZONE,
  timeZoneName: "shortOffset",
});

const LocalTime = () => {
  // Empty until mounted: the server's time would be stale, and would not match on hydration.
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let timer = 0;
    const tick = () => {
      setNow(new Date());
      timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000)); // the next full minute
    };
    tick();
    return () => clearTimeout(timer);
  }, []);

  if (!now) return <span aria-hidden="true">--:--</span>;

  const zone = zoneFormat.formatToParts(now).find((part) => part.type === "timeZoneName")?.value;
  return (
    <time dateTime={now.toISOString()} className="tabular-nums">
      {timeFormat.format(now)} <span className="text-muted-foreground">{zone}</span>
    </time>
  );
};

export default LocalTime;
