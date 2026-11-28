'use client';

import Snowfall from 'react-snowfall';

export function SnowfallEffect() {
  return (
    <Snowfall
      color="#FFFFFF"
      snowflakeCount={28}
      radius={[0.6, 2.0]}
      wind={[0.8, 2.0]}
      speed={[0.8, 1.8]}
      style={{
        position: 'fixed',
        width: '100vw',
        height: '100vh',
        zIndex: 30,
        pointerEvents: 'none',
      }}
    />
  );
}
