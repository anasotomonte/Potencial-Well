
import React, { useState, useMemo } from 'react';
import Controls from './components/Controls';
import Description from './components/Description';
import PotentialPlot from './components/PotentialPlot';
import { PlotPoint } from './types';
import { calculateEnergyLevels } from './utils/energyLevels';

const App: React.FC = () => {
  const [l, setL] = useState<number>(10);
  const [v0, setV0] = useState<number>(5);

  const plotData = useMemo<PlotPoint[]>(() => {
    const wallHeight = v0 * 2; // Make walls visibly higher for the plot
    // Adding extra points at the same x-coordinate creates vertical lines in the plot.
    // We also pass v0 in each point for the tooltip to reference.
    return [
      { x: 0, V: wallHeight, v0: v0 },
      { x: 0, V: 0, v0: v0 },
      { x: l / 4, V: 0, v0: v0 },
      { x: l / 4, V: v0, v0: v0 },
      { x: (3 * l) / 4, V: v0, v0: v0 },
      { x: (3 * l) / 4, V: 0, v0: v0 },
      { x: l, V: 0, v0: v0 },
      { x: l, V: wallHeight, v0: v0 },
    ];
  }, [l, v0]);

  const energyLevels = useMemo<number[]>(() => {
    if (l > 0 && v0 > 0) {
      return calculateEnergyLevels(l, v0);
    }
    return [];
  }, [l, v0]);

  return (
    <main className="bg-gray-900 min-h-screen text-white p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8 md:mb-12">
          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-teal-500">
            Interactive Potential Well
          </h1>
        </header>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Description />
            <Controls l={l} setL={setL} v0={v0} setV0={setV0} />
          </div>
          <div className="lg:col-span-3">
            <PotentialPlot data={plotData} l={l} v0={v0} energyLevels={energyLevels} />
          </div>
        </div>
        
        <footer className="text-center mt-12 text-gray-500 text-sm">
            <p>A dynamic visualization of a quantum mechanics concept.</p>
        </footer>
      </div>
    </main>
  );
};

export default App;
