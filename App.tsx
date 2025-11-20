import React, { useState } from 'react';
import { BookOpen, Code, PlayCircle, Layers } from 'lucide-react';
import { Instructions } from './components/Instructions';
import { CodeViewer } from './components/CodeViewer';
import { ApiSimulator } from './components/ApiSimulator';

enum Tab {
  INSTRUCTIONS = 'INSTRUCTIONS',
  CODE = 'CODE',
  SIMULATOR = 'SIMULATOR'
}

function App() {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.INSTRUCTIONS);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <Layers className="text-white h-5 w-5" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">Mongoose API Builder</span>
            </div>
            <nav className="flex space-x-2">
              <button
                onClick={() => setActiveTab(Tab.INSTRUCTIONS)}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === Tab.INSTRUCTIONS 
                    ? 'bg-slate-800 text-indigo-400' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <BookOpen size={16} />
                <span className="hidden sm:inline">Instructions</span>
              </button>
              <button
                onClick={() => setActiveTab(Tab.CODE)}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === Tab.CODE 
                    ? 'bg-slate-800 text-indigo-400' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Code size={16} />
                <span className="hidden sm:inline">Solution Code</span>
              </button>
              <button
                onClick={() => setActiveTab(Tab.SIMULATOR)}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === Tab.SIMULATOR 
                    ? 'bg-slate-800 text-indigo-400' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <PlayCircle size={16} />
                <span className="hidden sm:inline">Simulateur API</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === Tab.INSTRUCTIONS && <Instructions />}
        {activeTab === Tab.CODE && <CodeViewer />}
        {activeTab === Tab.SIMULATOR && <ApiSimulator />}
      </main>
    </div>
  );
}

export default App;