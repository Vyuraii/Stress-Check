import React from 'react';
import PropTypes from 'prop-types';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine, Dot
} from 'recharts';
import Card from '../ui/Card';

const CustomDot = (props) => {
  const { cx, cy, payload } = props;
  if (payload.score === null) return null;
  return (
    <Dot
      cx={cx} cy={cy} r={5}
      fill="#B5C4B1"
      stroke="white"
      strokeWidth={2}
    />
  );
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length && payload[0].value !== null) {
    return (
      <div className="bg-white shadow-md rounded-xl px-3 py-2 border border-mindcare-card text-sm">
        <p className="font-semibold text-mindcare-textPrimary">{label}</p>
        <p className="text-mindcare-textSecondary">Stress: <span className="font-bold text-mindcare-textPrimary">{payload[0].value}/40</span></p>
      </div>
    );
  }
  return null;
};

export default function StressTrendChart({ data }) {
  const hasData = data.some(d => d.score !== null);

  return (
    <Card className="bg-[#EBF3E6] border border-[rgba(45,80,22,0.12)] shadow-sm p-6 rounded-[32px]">
      <h3 className="font-bold text-[#2D5016] mb-6 text-lg">Tren Stres Mingguan</h3>

      {!hasData ? (
        <div className="h-[200px] md:h-[300px] flex items-center justify-center text-[#3D5A2A] text-lg font-medium bg-white/40 rounded-2xl border border-dashed border-[rgba(45,80,22,0.2)]">
          Lakukan cek stres untuk melihat trenmu.
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data} margin={{ top: 20, right: 20, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0EDF8" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 13, fill: '#8E8EA0', fontWeight: 600 }}
              axisLine={false}
              tickLine={false}
              dy={10}
            />
            <YAxis
              domain={[0, 40]}
              tick={{ fontSize: 13, fill: '#8E8EA0', fontWeight: 600 }}
              axisLine={false}
              tickLine={false}
              dx={-5}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={13} stroke="#B5C4B1" strokeDasharray="4 4" label={{ value: 'Rendah', fill: '#B5C4B1', fontSize: 11, fontWeight: 700, position: 'right' }} />
            <ReferenceLine y={26} stroke="#C4B5D4" strokeDasharray="4 4" label={{ value: 'Sedang', fill: '#C4B5D4', fontSize: 11, fontWeight: 700, position: 'right' }} />
            <Line
              type="monotone"
              dataKey="score"
              stroke="#C4B5D4"
              strokeWidth={4}
              dot={<CustomDot />}
              activeDot={{ r: 8, fill: '#C4B5D4', stroke: 'white', strokeWidth: 3 }}
              connectNulls={false}
              animationDuration={1500}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
}


StressTrendChart.propTypes = {
  data: PropTypes.arrayOf(PropTypes.shape({
    date: PropTypes.string,
    label: PropTypes.string,
    score: PropTypes.number
  })).isRequired
};
