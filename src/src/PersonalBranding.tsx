import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const PersonalBranding = ({
  name,
  tagline,
}: {
  name: string;
  tagline: string;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame,
    fps,
    config: {
      damping: 14,
      stiffness: 120,
    },
  });

  const y = interpolate(p, [0, 1], [120, 0]);
  const opacity = interpolate(p, [0, 1], [0, 1]);

  const line = interpolate(frame, [12, 30], [0, 760], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const sub = interpolate(frame, [25, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const fade = interpolate(frame, [820, 900], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 50% 40%, #202027 0%, #0b0b0f 45%, #020204 100%)',
        color: 'white',
        fontFamily: 'Arial, sans-serif',
        opacity: fade,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 700,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontSize: 118,
          fontWeight: 900,
          letterSpacing: 8,
          opacity,
          transform: `translateY(${y}px)`,
        }}
      >
        {name}
      </div>

      <div
        style={{
          position: 'absolute',
          top: 770,
          left: '50%',
          transform: 'translateX(-50%)',
          width: line,
          height: 5,
          borderRadius: 99,
          background: 'white',
          boxShadow: '0 0 25px rgba(255,255,255,.45)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 830,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontSize: 34,
          fontWeight: 700,
          letterSpacing: 10,
          opacity: sub,
        }}
      >
        {tagline}
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 150,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontSize: 22,
          letterSpacing: 5,
          opacity: sub * 0.7,
        }}
      >
        PERSONAL BRANDING
      </div>
    </AbsoluteFill>
  );
};
