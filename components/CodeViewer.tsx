import React, { useState } from 'react';
import { CodeBlock } from './CodeBlock';
import { SNIPPET_ENV, SNIPPET_SERVER, SNIPPET_USER_MODEL } from '../constants';

export const CodeViewer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'server' | 'model' | 'env'>('server');

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-end mb-4">
         <div>
           <h2 className="text-2xl font-bold text-white">Code Source Solution</h2>
           <p className="text-slate-400">Copiez ces snippets dans vos fichiers respectifs.</p>
         </div>
         <div className="flex space-x-1 bg-slate-800 p-1 rounded-lg mt-4 md:mt-0">
            <button 
              onClick={() => setActiveTab('server')}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'server' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
            >
              server.js
            </button>
            <button 
              onClick={() => setActiveTab('model')}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'model' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
            >
              models/User.js
            </button>
            <button 
              onClick={() => setActiveTab('env')}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'env' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
            >
              config/.env
            </button>
         </div>
      </div>

      <div className="relative">
        {activeTab === 'server' && (
          <div className="animate-in fade-in zoom-in-95 duration-300">
             <CodeBlock title="server.js" code={SNIPPET_SERVER} />
             <p className="text-sm text-slate-500 mt-2">Ce fichier contient toute la logique Express et les routes d'API.</p>
          </div>
        )}
        {activeTab === 'model' && (
          <div className="animate-in fade-in zoom-in-95 duration-300">
            <CodeBlock title="models/User.js" code={SNIPPET_USER_MODEL} />
            <p className="text-sm text-slate-500 mt-2">Le schéma Mongoose définit la structure de vos documents User.</p>
          </div>
        )}
        {activeTab === 'env' && (
          <div className="animate-in fade-in zoom-in-95 duration-300">
            <CodeBlock title="config/.env" code={SNIPPET_ENV} />
            <p className="text-sm text-slate-500 mt-2">N'oubliez pas de remplacer &lt;password&gt; par votre mot de passe Atlas réel.</p>
          </div>
        )}
      </div>
    </div>
  );
};