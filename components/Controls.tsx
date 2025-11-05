
import React from 'react';

interface ControlsProps {
  l: number;
  setL: (value: number) => void;
  v0: number;
  setV0: (value: number) => void;
}

const Controls: React.FC<ControlsProps> = ({ l, setL, v0, setV0 }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-6 space-y-6 shadow-lg">
      <h3 className="text-xl font-semibold text-white">Parameters</h3>
      <div className="space-y-2">
        <div className="flex justify-between items-center text-gray-300">
          <label htmlFor="l-slider" className="font-medium">Well Length (l)</label>
          <span className="font-mono text-white bg-gray-700 px-2 py-1 rounded text-sm">{l.toFixed(1)}</span>
        </div>
        <input
          id="l-slider"
          type="range"
          min="1"
          max="20"
          step="0.1"
          value={l}
          onChange={(e) => setL(parseFloat(e.target.value))}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
        />
      </div>
      <div className="space-y-2">
        <div className="flex justify-between items-center text-gray-300">
          <label htmlFor="v0-slider" className="font-medium">Potential Height (V₀)</label>
          <span className="font-mono text-white bg-gray-700 px-2 py-1 rounded text-sm">{v0.toFixed(1)}</span>
        </div>
        <input
          id="v0-slider"
          type="range"
          min="1"
          max="20"
          step="0.1"
          value={v0}
          onChange={(e) => setV0(parseFloat(e.target.value))}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
        />
      </div>
    </div>
  );
};

export default Controls;
