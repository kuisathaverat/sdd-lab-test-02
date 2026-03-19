/**
 * App.tsx - Root application component.
 *
 * Simple container that renders the Game component with basic styling wrapper.
 */

import React from 'react';
import Game from './components/Game';
import './App.css';

/**
 * App Component
 *
 * The root component of the application. Renders the Game component
 * with application-level styling and structure.
 *
 * @returns The application root
 */
const App: React.FC = () => {
  return (
    <div className="app">
      <Game />
    </div>
  );
};

export default App;
