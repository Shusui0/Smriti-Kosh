import React from 'react';

export const Header = () => (
  <header className="p-4 border-b border-slate-800 flex justify-between items-center">
    <h1 className="text-xl font-serif font-bold text-amber-400">Smriti Kosha Special</h1>
  </header>
);

export const AudioPlayer = ({ src }) => (
  <div className="p-2 bg-slate-900 rounded-lg">
    <audio controls src={src} className="w-full h-8" />
  </div>
);

export const CategoryExplorer = () => (
  <div className="grid grid-cols-3 gap-2">
    <div className="p-3 bg-slate-900 rounded-lg text-xs">Ayurveda & Medicine</div>
    <div className="p-3 bg-slate-900 rounded-lg text-xs">Oral Epics & Lore</div>
    <div className="p-3 bg-slate-900 rounded-lg text-xs">Sacred Architecture</div>
  </div>
);

export const ContributeForm = () => (
  <form className="space-y-3 text-xs">
    <input placeholder="Title" className="w-full p-2 bg-slate-900 rounded border border-slate-800" />
    <textarea placeholder="Lore content" className="w-full p-2 bg-slate-900 rounded border border-slate-800" />
    <button type="button" className="px-4 py-2 bg-amber-500 text-black font-bold rounded">Submit</button>
  </form>
);

export const ExploreWorldMap = () => (
  <div className="p-6 bg-slate-900 rounded-xl text-center text-xs text-slate-400">
    3D World Spatial Map Module
  </div>
);

export const KnowledgeCard = ({ item }) => (
  <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
    <h4 className="font-serif font-bold text-amber-300">{item?.title || 'Knowledge Record'}</h4>
    <p className="text-xs text-slate-400 mt-1">{item?.summary || 'Living oral tradition summary'}</p>
  </div>
);

export const KnowledgeDetailModal = ({ item, onClose }) => {
  if (!item) return null;
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl max-w-md w-full">
        <h3 className="font-serif text-lg font-bold text-amber-400">{item.title}</h3>
        <p className="text-xs text-slate-300 mt-2">{item.summary}</p>
        <button onClick={onClose} className="mt-4 px-4 py-2 bg-slate-800 rounded text-xs">Close</button>
      </div>
    </div>
  );
};

export const RegionExplorer = () => (
  <div className="p-4 bg-slate-900 rounded-xl text-xs">Regional Explorer Grid</div>
);

export const VoiceSearch = () => (
  <div className="p-4 bg-slate-900 rounded-xl text-xs">Voice Search Input</div>
);

export const App = () => (
  <div className="min-h-screen bg-slate-950 text-slate-100 p-6">
    <Header />
    <div className="max-w-4xl mx-auto space-y-6 mt-6">
      <CategoryExplorer />
      <ExploreWorldMap />
    </div>
  </div>
);

export default App;
