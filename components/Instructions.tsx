import React from 'react';
import { CheckCircle, FolderTree, Terminal } from 'lucide-react';

export const Instructions: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="prose prose-invert max-w-none">
        <h1 className="text-3xl font-bold text-indigo-400 mb-2">Création d'API REST avec Mongoose</h1>
        <p className="text-slate-400 text-lg">Suivez ce guide interactif pour réaliser votre checkpoint Node.js.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-6">
          <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
            <h3 className="flex items-center gap-2 text-xl font-semibold text-white mb-4">
              <Terminal className="text-indigo-400" />
              Configuration Initiale
            </h3>
            <ul className="space-y-3 text-slate-300">
              <li className="flex gap-3 items-start">
                <CheckCircle size={18} className="text-emerald-500 mt-1 shrink-0" />
                <span>Lancez un nouveau projet : <code className="bg-slate-900 px-1.5 py-0.5 rounded text-indigo-300 text-sm">npm init -y</code></span>
              </li>
              <li className="flex gap-3 items-start">
                <CheckCircle size={18} className="text-emerald-500 mt-1 shrink-0" />
                <span>Installez les dépendances : <code className="bg-slate-900 px-1.5 py-0.5 rounded text-indigo-300 text-sm">npm i mongoose express dotenv</code></span>
              </li>
              <li className="flex gap-3 items-start">
                <CheckCircle size={18} className="text-emerald-500 mt-1 shrink-0" />
                <span>Créez le fichier d'entrée : <code className="bg-slate-900 px-1.5 py-0.5 rounded text-indigo-300 text-sm">touch server.js</code></span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
             <h3 className="flex items-center gap-2 text-xl font-semibold text-white mb-4">
              <FolderTree className="text-indigo-400" />
              Structure du Projet
            </h3>
            <div className="font-mono text-sm text-slate-300 bg-slate-950 p-4 rounded-lg border border-slate-800">
              <div className="pl-0">Photocopieuse/</div>
              <div className="pl-4 text-slate-500">├── node_modules/</div>
              <div className="pl-4 text-indigo-300">├── config/</div>
              <div className="pl-8">└── .env</div>
              <div className="pl-4 text-indigo-300">├── models/</div>
              <div className="pl-8">└── User.js</div>
              <div className="pl-4 text-indigo-300">├── server.js</div>
              <div className="pl-4">└── package.json</div>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 h-full">
          <h3 className="flex items-center gap-2 text-xl font-semibold text-white mb-4">
            Objectifs des Routes
          </h3>
          <div className="space-y-4">
            {[
              { method: 'GET', desc: 'Retourner tous les utilisateurs' },
              { method: 'POST', desc: 'Ajouter un nouvel utilisateur' },
              { method: 'PUT', desc: 'Éditer un utilisateur par ID' },
              { method: 'DELETE', desc: 'Supprimer un utilisateur par ID' },
            ].map((route) => (
              <div key={route.method} className="flex items-center justify-between p-3 bg-slate-900 rounded-lg border border-slate-800">
                <span className={`font-mono font-bold px-2 py-1 rounded text-xs w-16 text-center ${
                  route.method === 'GET' ? 'bg-blue-900/30 text-blue-400' :
                  route.method === 'POST' ? 'bg-emerald-900/30 text-emerald-400' :
                  route.method === 'PUT' ? 'bg-orange-900/30 text-orange-400' :
                  'bg-red-900/30 text-red-400'
                }`}>{route.method}</span>
                <span className="text-slate-300 text-sm font-medium">{route.desc}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-indigo-900/20 rounded-lg border border-indigo-800/50 text-sm text-indigo-200">
            Utilisez l'onglet <strong>Solution Code</strong> pour voir le code complet à copier-coller, et l'onglet <strong>Simulateur API</strong> pour tester la logique comme dans Postman.
          </div>
        </div>
      </div>
    </div>
  );
};