// A small reusable line chart. Give it a list of numbers and it draws a line.
export default function Chart({ data, color = "#22c55e", height = 60, fill = false }) {
  const width = 300;
  const min = Math.min(...data);
  const max = Math.max(...data);

  // Turn every number into an "x,y" point on the SVG
  const points = data.map((value, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - 4 - ((value - min) / (max - min || 1)) * (height - 8);
    return `${x},${y}`;
  });

  return (
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" style={{ width: "100%", height }}>
      {fill && <polygon points={`0,${height} ${points.join(" ")} ${width},${height}`} fill={color} opacity="0.15" />}
      <polyline points={points.join(" ")} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
