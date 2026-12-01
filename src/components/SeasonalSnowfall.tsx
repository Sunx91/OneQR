'use client';

import { useEffect, useState } from 'react';
import Snowfall from 'react-snowfall';

export function SeasonalSnowfall() {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const endAt = new Date(2027, 0, 1).getTime();
    const updateSnowfall = () => setIsActive(Date.now() < endAt);

    updateSnowfall();

    const timeoutId = window.setTimeout(
      updateSnowfall,
      Math.max(endAt - Date.now(), 0)
    );
    document.addEventListener('visibilitychange', updateSnowfall);

    return () => {
      window.clearTimeout(timeoutId);
      document.removeEventListener('visibilitychange', updateSnowfall);
    };
  }, []);

  if (!isActive) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      <Snowfall
        color="#a5b4fc"
        snowflakeCount={80}
        style={{ pointerEvents: 'none' }}
      />
    </div>
  );
}
