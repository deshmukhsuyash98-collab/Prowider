"use client";

import { useEffect, useState } from "react";

function getSseUrl() {
  if (process.env.NEXT_PUBLIC_API_URL) {
    return `${process.env.NEXT_PUBLIC_API_URL}/api/events`;
  }
  if (typeof window !== "undefined") {
    return `${window.location.protocol}//${window.location.hostname}:5000/api/events`;
  }
  return "http://127.0.0.1:5000/api/events";
}

export function useRealtimeEvents(onEvent: () => void) {
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const source = new EventSource(getSseUrl());
    source.addEventListener("connected", () => setConnected(true));
    source.addEventListener("lead_distributed", onEvent);
    source.addEventListener("provider_updated", onEvent);
    source.addEventListener("notification_updated", onEvent);
    source.onerror = () => setConnected(false);

    return () => {
      source.close();
      setConnected(false);
    };
  }, [onEvent]);

  return connected;
}
