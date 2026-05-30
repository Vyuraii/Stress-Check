import React from 'react';
import PandaCharacter from './PandaCharacter';
import CapybaraCharacter from './CapybaraCharacter';
import BunnyCharacter from './BunnyCharacter';

export default function WellnessCharacter({ animal, state, duration }) {
  // animal: panda | capybara | bunny | bear | cat
  // state: inhale | exhale | hold | walk | neck | stretch | relax | idle
  
  switch (animal) {
    case 'panda':
      return <PandaCharacter state={state} duration={duration} />;
    case 'capybara':
      return <CapybaraCharacter state={state} />;
    case 'bunny':
      return <BunnyCharacter state={state} />;
    default:
      return <PandaCharacter state={state} duration={duration} />;
  }
}
