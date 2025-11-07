import React, { useState } from 'react';
import Header from './components/Header';
import PlantIdentifier from './components/PlantIdentifier';
import Chatbot from './components/Chatbot';
import PlantJournal from './components/PlantJournal';
import type { View } from './types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('identifier');

  const renderView = () => {
    switch (activeView) {
      case 'identifier':
        return <PlantIdentifier />;
      case 'chat':
        return <Chatbot />;
      case 'journal':
        return <PlantJournal />;
      default:
        return <PlantIdentifier />;
    }
  };

  return (
    <div className="min-h-screen font-sans text-gray-900 dark:text-gray-100 p-4 sm:p-6 lg:p-8">
      <main className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-2xl overflow-hidden">
        <Header activeView={activeView} setActiveView={setActiveView} />
        <div className="transition-all duration-300">
          {renderView()}
        </div>
      </main>
      <footer className="text-center mt-4 text-sm text-gray-500 dark:text-gray-400">
        <p>Powered by Gemini. For informational purposes only.</p>
      </footer>
    </div>
  );
};

export default App;
