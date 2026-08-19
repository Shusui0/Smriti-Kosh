import React from 'react';
import { useAccessibility } from './AccessibilityContext';

export const AccessibilityToolbar = () => {
  const { fontSize, setFontSize } = useAccessibility();
  return (
    <div className="flex items-center gap-2 p-2 bg-slate-900 border border-slate-800 rounded-xl text-xs">
      <span>Text Size:</span>
      <button onClick={() => setFontSize('normal')} className="px-2 py-1 bg-slate-800 rounded">A</button>
      <button onClick={() => setFontSize('large')} className="px-2 py-1 bg-slate-800 rounded font-bold">A+</button>
    </div>
  );
};

export default AccessibilityToolbar;
