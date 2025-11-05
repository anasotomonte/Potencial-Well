
import React from 'react';

const Description: React.FC = () => {
  return (
    <div className="space-y-6 text-gray-300">
      <div>
        <h2 className="text-2xl font-bold text-white">2. Plot the Potential V versus x</h2>
        <p className="mt-2 text-gray-400">
          The potential is a <span className="font-semibold text-white">finite potential well</span> within the larger region 0 &le; x &le; l, where the "floor" of the well is raised by a constant V₀ in the central half, and remains at V = 0 in the outer quarters.
        </p>
      </div>
      <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
        <div className="grid grid-cols-3 gap-4 font-mono text-sm">
          <div className="font-semibold text-white col-span-1">Region</div>
          <div className="font-semibold text-white col-span-1">Range of x</div>
          <div className="font-semibold text-white col-span-1 text-right">Potential V(x)</div>

          <div className="text-gray-400">I</div>
          <div className="text-gray-400">0 &le; x &lt; l/4</div>
          <div className="text-right text-gray-400">0</div>

          <div className="text-gray-400">II</div>
          <div className="text-gray-400">l/4 &le; x &le; 3l/4</div>
          <div className="text-right text-gray-400">V₀</div>

          <div className="text-gray-400">III</div>
          <div className="text-gray-400">3l/4 &lt; x &le; l</div>
          <div className="text-right text-gray-400">0</div>

          <div className="text-gray-400">Walls</div>
          <div className="text-gray-400">x &lt; 0 or x &gt; l</div>
          <div className="text-right text-gray-400">&infin;</div>
        </div>
      </div>
    </div>
  );
};

export default Description;
