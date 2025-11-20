import React, { useState, useEffect, useRef } from 'react';
import { Send, Trash2, Edit3, Database, Activity } from 'lucide-react';
import { User, HttpMethod, LogEntry } from '../types';
import { Button } from './Button';

// Mock Initial Data
const INITIAL_USERS: User[] = [
  { _id: '64f1a2b3c9e8d7f6a5b4c3d2', name: 'Alice Dupont', email: 'alice@example.com', age: 28 },
  { _id: '64f1a2b3c9e8d7f6a5b4c3d3', name: 'Bob Martin', email: 'bob@example.com', age: 34 },
];

export const ApiSimulator: React.FC = () => {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [method, setMethod] = useState<HttpMethod>(HttpMethod.GET);
  const [url, setUrl] = useState<string>('/users');
  const [requestBody, setRequestBody] = useState<string>('{\n  "name": "Charlie",\n  "email": "charlie@test.com",\n  "age": 25\n}');
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState<string>('');
  
  // Helper to simulate network delay
  const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  // Handler for editing existing user into the request body
  const prepareEdit = (user: User) => {
    setMethod(HttpMethod.PUT);
    setUrl(`/users/${user._id}`);
    setSelectedId(user._id);
    setRequestBody(JSON.stringify({ name: user.name, email: user.email, age: user.age }, null, 2));
  };

  // Handler for preparing delete
  const prepareDelete = (id: string) => {
    setMethod(HttpMethod.DELETE);
    setUrl(`/users/${id}`);
    setSelectedId(id);
    setRequestBody('');
  };

  const executeRequest = async () => {
    setLoading(true);
    await wait(600); // Fake network latency

    let status = 200;
    let response: any = null;
    let newUsers = [...users];

    try {
      if (method === HttpMethod.GET) {
        if (url === '/users') {
          response = newUsers;
        } else {
            // Simulate get by id if users implement it, though not requested, good for robustness
             status = 404;
             response = { message: 'Route non trouvée ou non demandée dans le TP' };
        }
      } 
      else if (method === HttpMethod.POST) {
        const body = JSON.parse(requestBody);
        const newUser = { ...body, _id: Math.random().toString(16).slice(2) };
        newUsers.push(newUser);
        setUsers(newUsers);
        status = 201;
        response = newUser;
      } 
      else if (method === HttpMethod.PUT) {
        const id = url.split('/').pop();
        const index = newUsers.findIndex(u => u._id === id);
        if (index !== -1) {
          const body = JSON.parse(requestBody);
          newUsers[index] = { ...newUsers[index], ...body };
          setUsers(newUsers);
          response = newUsers[index];
        } else {
          status = 404;
          response = { message: 'Utilisateur non trouvé' };
        }
      } 
      else if (method === HttpMethod.DELETE) {
        const id = url.split('/').pop();
        const initialLength = newUsers.length;
        newUsers = newUsers.filter(u => u._id !== id);
        if (newUsers.length < initialLength) {
          setUsers(newUsers);
          response = { message: 'Utilisateur supprimé' };
        } else {
          status = 404;
          response = { message: 'Utilisateur non trouvé' };
        }
      }
    } catch (e) {
      status = 400;
      response = { message: 'JSON Invalide ou Erreur Serveur' };
    }

    const newLog: LogEntry = {
      id: Date.now().toString(),
      timestamp: new Date(),
      method,
      endpoint: url,
      status,
      response
    };

    setLogs(prev => [newLog, ...prev]);
    setLoading(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-140px)] animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* LEFT COLUMN: REQUEST BUILDER */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-700 bg-slate-900/50 flex items-center gap-3">
            <select 
              value={method} 
              onChange={(e) => setMethod(e.target.value as HttpMethod)}
              className="bg-slate-950 border border-slate-700 text-white text-sm rounded-md focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 w-28 font-bold"
            >
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PUT">PUT</option>
              <option value="DELETE">DELETE</option>
            </select>
            <input 
              type="text" 
              value={url} 
              onChange={(e) => setUrl(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-md focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5 font-mono"
              placeholder="Enter request URL"
            />
            <Button onClick={executeRequest} disabled={loading} className="w-32 flex gap-2">
              {loading ? <Activity className="animate-spin" size={16} /> : <Send size={16} />}
              Envoyer
            </Button>
          </div>
          
          <div className="p-4 flex-1 min-h-[200px] flex flex-col">
            <div className="text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">Request Body (JSON)</div>
            <textarea 
              value={requestBody}
              onChange={(e) => setRequestBody(e.target.value)}
              disabled={method === HttpMethod.GET || method === HttpMethod.DELETE}
              className={`flex-1 w-full bg-slate-950 border border-slate-700 rounded-md p-4 font-mono text-sm text-slate-300 focus:ring-indigo-500 focus:border-indigo-500 resize-none ${
                (method === HttpMethod.GET || method === HttpMethod.DELETE) ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            />
          </div>
        </div>

        {/* RESPONSE LOGS */}
        <div className="bg-slate-800 rounded-xl border border-slate-700 flex-1 overflow-hidden flex flex-col min-h-0">
           <div className="p-3 bg-slate-900/50 border-b border-slate-700 text-xs font-semibold text-slate-400 uppercase tracking-wider">
             Historique des Réponses
           </div>
           <div className="overflow-y-auto p-4 space-y-4 flex-1">
             {logs.length === 0 && (
               <div className="text-center text-slate-500 mt-10">Aucune requête envoyée pour le moment.</div>
             )}
             {logs.map(log => (
               <div key={log.id} className="bg-slate-950 rounded-lg border border-slate-800 overflow-hidden">
                 <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800">
                   <div className="flex items-center gap-3">
                     <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                       log.status >= 200 && log.status < 300 ? 'bg-emerald-900/50 text-emerald-400' : 'bg-red-900/50 text-red-400'
                     }`}>{log.status}</span>
                     <span className="font-mono text-xs text-slate-400">{log.method} {log.endpoint}</span>
                   </div>
                   <span className="text-xs text-slate-600">{log.timestamp.toLocaleTimeString()}</span>
                 </div>
                 <pre className="p-3 text-xs font-mono text-slate-300 overflow-x-auto">
                   {JSON.stringify(log.response, null, 2)}
                 </pre>
               </div>
             ))}
           </div>
        </div>
      </div>

      {/* RIGHT COLUMN: DATABASE STATE */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-slate-700 bg-slate-900/50 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white font-semibold">
            <Database size={18} className="text-indigo-400" />
            <span>Base de données (MongoDB Mock)</span>
          </div>
          <span className="text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full">{users.length} docs</span>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {users.map(user => (
            <div key={user._id} className="bg-slate-950 p-3 rounded-lg border border-slate-800 group hover:border-indigo-500/50 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <span className="font-mono text-[10px] text-slate-500 select-all">ID: {user._id}</span>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => prepareEdit(user)} className="p-1 hover:bg-indigo-600 rounded text-slate-400 hover:text-white" title="Préparer PUT">
                    <Edit3 size={12} />
                  </button>
                  <button onClick={() => prepareDelete(user._id)} className="p-1 hover:bg-red-600 rounded text-slate-400 hover:text-white" title="Préparer DELETE">
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-sm text-white font-medium">{user.name}</div>
                <div className="text-xs text-slate-400">{user.email}</div>
                <div className="text-xs text-slate-500">Age: {user.age}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 bg-slate-900/30 border-t border-slate-800 text-xs text-slate-500 text-center">
          Cette vue représente votre collection "users" dans MongoDB Atlas.
        </div>
      </div>
    </div>
  );
};