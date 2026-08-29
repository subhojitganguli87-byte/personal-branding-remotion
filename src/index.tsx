import React from 'react';
import { registerRoot, Composition } from 'remotion';
import { PersonalBranding } from './PersonalBranding';

const Root = () => (
  <Composition
    id="PersonalBranding"
    component={PersonalBranding}
    durationInFrames={900}
    fps={30}
    width={1080}
    height={1920}
    defaultProps={{
      name: 'SUBHOJIT',
      tagline: 'CREATE • BUILD • GROW',
    }}
  />
);

registerRoot(Root);
