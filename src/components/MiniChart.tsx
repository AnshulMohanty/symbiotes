"use client";

/**
 * MiniChart — a small recharts bar chart for an AI angle's data points, with
 * value labels on each bar. Dynamically imported (ssr:false) by AngleGenerator,
 * so recharts only loads once results render — never on first paint.
 */

import { Bar, BarChart, Cell, LabelList, ResponsiveContainer, XAxis } from "recharts";

type Point = { label: string; value: number };

export default function MiniChart({ data }: { data: Point[] }) {
  return (
    <div className="h-28 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 16, right: 4, bottom: 0, left: 4 }}>
          <XAxis dataKey="label" tick={{ fontSize: 9, fill: "#9ca3af" }} axisLine={false} tickLine={false} interval={0} />
          <Bar dataKey="value" radius={[3, 3, 0, 0]} isAnimationActive>
            <LabelList dataKey="value" position="top" style={{ fill: "#aaff03", fontSize: 10, fontWeight: 600 }} />
            {data.map((_, i) => (
              <Cell key={i} fill="#aaff03" fillOpacity={0.5 + (0.5 * (i + 1)) / data.length} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
