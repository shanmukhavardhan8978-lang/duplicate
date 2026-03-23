import React from 'react';
import { View, Dimensions } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, Line, Circle, Rect } from 'react-native-svg';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const COLORS = {
  bg: '#0B0B0F',
  green: '#10B981',
  red: '#EF4444',
};

interface SmoothGraphProps {
  data: number[];
  color: string;
}

const SmoothGraph: React.FC<SmoothGraphProps> = ({ data, color }) => {
  const height = 220;
  const width = SCREEN_WIDTH;
  const paddingX = 0;
  const paddingYTop = 30;
  const paddingYBottom = 30;
  
  const usableWidth = width - paddingX * 2;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = (max - min) || 1;

  const pY = (val: number) => height - paddingYBottom - ((val - min) / range) * (height - paddingYTop - paddingYBottom);
  const pX = (idx: number) => paddingX + (usableWidth / (data.length - 1)) * idx;

  let pathStr = `M ${pX(0)},${pY(data[0])}`;
  for (let i = 0; i < data.length - 1; i++) {
    const x0 = pX(i);   const y0 = pY(data[i]);
    const x1 = pX(i+1); const y1 = pY(data[i+1]);
    const cx0 = x0 + (x1 - x0) / 3;
    const cy0 = y0;
    const cx1 = x1 - (x1 - x0) / 3;
    const cy1 = y1;
    pathStr += ` C ${cx0},${cy0} ${cx1},${cy1} ${x1},${y1}`;
  }

  const areaStr = `${pathStr} L ${width},${height} L 0,${height} Z`;

  return (
    <View style={{ height, width: SCREEN_WIDTH }}>
      <Svg width={width} height={height}>
         <Defs>
            <LinearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={color} stopOpacity="0.4" />
              <Stop offset="0.6" stopColor={color} stopOpacity="0.05" />
              <Stop offset="1" stopColor={color} stopOpacity="0" />
            </LinearGradient>
         </Defs>

         {data.map((val, idx) => {
            if (idx === 0) return null;
            const prev = data[idx - 1];
            const isUp = val >= prev;
            const barHeight = Math.max(Math.abs(pY(val) - pY(prev)), 4);
            const barY = Math.min(pY(val), pY(prev));
            return (
              <Rect 
                key={`bar-${idx}`}
                x={pX(idx) - 2}
                y={barY + (isUp ? 20 : -20)}
                width={4}
                height={Math.max(barHeight * 0.5, 8)}
                fill={isUp ? COLORS.green : COLORS.red}
                opacity={0.15}
                rx={2}
              />
            );
         })}

         <Path d={areaStr} fill="url(#gradient)" />
         <Path d={pathStr} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />

         <Line 
           x1={pX(data.length - 1)} y1={pY(max) - 10} 
           x2={pX(data.length - 1)} y2={height - 10} 
           stroke={color} strokeWidth={1} strokeDasharray="4 4" 
           opacity={0.5}
         />
         <Circle 
           cx={pX(data.length - 1)} cy={pY(data[data.length - 1])} 
           r={6} fill={COLORS.bg} stroke={color} strokeWidth={3} 
         />
      </Svg>
    </View>
  );
};

export default SmoothGraph;
