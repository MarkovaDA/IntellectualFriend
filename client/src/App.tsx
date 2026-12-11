import type { ReactElement } from 'react';
import { CharacterScreen } from '@/modules/character';

/**
 * Root component of the application.
 *
 * @returns The application layout with the character screen.
 */
function App(): ReactElement {
  return (
    <main className="app">
      <CharacterScreen title="Твой интеллектуальный друг" />
    </main>
  );
}

export default App;
