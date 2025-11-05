
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Label } from 'recharts';
import { PlotPoint } from '../types';

interface PotentialPlotProps {
  data: PlotPoint[];
  l: number;
  v0: number;
  energyLevels: number[];
}

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const pointData = payload[0].payload;
      const value = pointData.V;
      const v0_ref = pointData.v0;
      // If the potential V is significantly higher than V₀, display infinity for the walls.
      const isWall = value > 1.9 * v0_ref; 
      const displayValue = isWall ? '∞' : value.toFixed(2);
      
      return (
        <div className="bg-gray-900 bg-opacity-90 p-3 border border-gray-700 rounded-md shadow-lg text-white">
          <p className="label font-semibold">{`x = ${label.toFixed(2)}`}</p>
          <p className="intro" style={{ color: payload[0].color }}>{`V(x) = ${displayValue}`}</p>
        </div>
      );
    }
  
    return null;
  };

const PotentialPlot: React.FC<PotentialPlotProps> = ({ data, l, v0, energyLevels }) => {
  const wallHeight = v0 * 2;

  return (
    <div className="w-full h-[500px] bg-gray-800/50 p-4 rounded-lg shadow-2xl border border-gray-700">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{
            top: 20,
            right: 40,
            left: 20,
            bottom: 20,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
          <XAxis 
            dataKey="x" 
            type="number"
            domain={[0, l]}
            ticks={[0, l/4, l/2, 3*l/4, l]}
            tickFormatter={(tick) => {
                if (tick === 0) return '0';
                if (tick === l/4) return 'l/4';
                if (tick === l/2) return 'l/2';
                if (tick === 3*l/4) return '3l/4';
                if (tick === l) return 'l';
                return '';
            }}
            stroke="#9CA3AF"
            tick={{ fill: '#9CA3AF' }}
            label={{ value: 'Position (x)', position: 'insideBottom', offset: -15, fill: '#E5E7EB' }}
          />
          <YAxis 
            stroke="#9CA3AF"
            tick={{ fill: '#9CA3AF' }}
            domain={[0, wallHeight]}
            ticks={[0, v0]}
            tickFormatter={(tick) => {
                if (tick === 0) return '0';
                if (tick === v0) return 'V₀';
                return '';
            }}
            label={{ value: 'Potential V(x)', angle: -90, position: 'insideLeft', fill: '#E5E7EB', style: { textAnchor: 'middle' } }}
            />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#4FD1C5', strokeWidth: 1, strokeDasharray: '3 3' }}/>
          <Line 
            type="linear" 
            dataKey="V" 
            stroke="#4FD1C5" 
            strokeWidth={3} 
            dot={false}
            name="Potential V(x)"
            />
          
          {energyLevels.map((energy, index) => (
            <ReferenceLine 
              key={`energy-level-${index}`}
              y={energy} 
              stroke="#FBBF24" // Amber color for visibility
              strokeDasharray="5 5"
              strokeWidth={2}
            >
              <Label 
                value={`E${index + 1}`} 
                position="right" 
                fill="#FBBF24"
                fontSize={14}
                fontWeight="bold"
                offset={10}
              />
               <Label 
                value={`${energy.toFixed(2)}`} 
                position="left" 
                fill="#FBBF24"
                fontSize={12}
                offset={10}
              />
            </ReferenceLine>
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PotentialPlot;
