"use client";

// "Berlin · 14:32": the place, plus Sarp's local time once the page runs in the browser.
// The server (and a browser without JavaScript) shows only the place, so the server HTML and the
// first browser render match. The time changes once a minute, on the minute: no seconds, nothing blinks.
import { useSyncExternalStore } from "react";

const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Berlin", hour: "2-digit", minute: "2-digit" });

// Tells React to re-read the time at the start of every minute.
function subscribe(onMinute: () => void) {
  let interval: ReturnType<typeof setInterval> | undefined;
  const timeout = setTimeout(() => {
    onMinute();
    interval = setInterval(onMinute, 60_000);
  }, 60_000 - (Date.now() % 60_000));
  return () => {
    clearTimeout(timeout);
    clearInterval(interval);
  };
}

export function BerlinTime({ place }: { place: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () => clock.format(new Date()),
    // Third argument: the server value, so the server render and the first browser render match.
    () => null,
  );

  return (
    <span className="type-label text-muted tabular-nums">
      {place}
      {time && <> · <time dateTime={time}>{time}</time></>}
    </span>
  );
}
