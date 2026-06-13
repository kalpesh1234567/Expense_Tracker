import React, { useState, useRef } from 'react';

// Common Tooltip component
const ChartTooltip = ({ active, x, y, payload }) => {
  if (!active || !payload) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: `${x}px`,
        top: `${y}px`,
        transform: 'translate(-50%, -100%) translateY(-12px)',
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        backdropFilter: 'blur(4px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        color: '#fff',
        padding: '8px 12px',
        borderRadius: '6px',
        fontSize: '11px',
        pointerEvents: 'none',
        zIndex: 50,
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        display: 'block',
        whiteSpace: 'nowrap',
        transition: 'left 0.15s ease-out, top 0.15s ease-out'
      }}
    >
      {payload.title && <div style={{ fontWeight: 'bold', marginBottom: '4px', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '2px' }}>{payload.title}</div>}
      {payload.items && payload.items.map((item, idx) => (
        <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '2px 0' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: item.color, display: 'inline-block' }}></span>
          <span>{item.name}: <strong>${item.value.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</strong></span>
        </div>
      ))}
    </div>
  );
};

// 1. PIE CHART COMPONENT
export const PieChart = ({ data, valueKey = 'amount', nameKey = 'name', colorKey = 'color' }) => {
  const [hoveredSlice, setHoveredSlice] = useState(null);
  const containerRef = useRef(null);

  if (!data || data.length === 0) {
    return <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>No data to display</div>;
  }

  const total = data.reduce((sum, item) => sum + (item[valueKey] || 0), 0);
  
  // SVG Math
  const size = 200;
  const center = size / 2;
  const radius = size * 0.4;
  
  let currentAngle = -90; // Start from top

  const slices = data.map((item, index) => {
    const val = item[valueKey] || 0;
    const percentage = total > 0 ? (val / total) * 100 : 0;
    const angle = total > 0 ? (val / total) * 360 : 0;
    
    // Calculate SVG path for sector
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle = endAngle;

    // Convert angles to radians
    const radStart = (startAngle * Math.PI) / 180;
    const radEnd = (endAngle * Math.PI) / 180;

    // Coordinates for arc
    const x1 = center + radius * Math.cos(radStart);
    const y1 = center + radius * Math.sin(radStart);
    const x2 = center + radius * Math.cos(radEnd);
    const y2 = center + radius * Math.sin(radEnd);

    const largeArc = angle > 180 ? 1 : 0;

    const path = angle >= 360 
      ? `M ${center} ${center - radius} A ${radius} ${radius} 0 1 1 ${center - 0.01} ${center - radius}`
      : `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;

    return {
      index,
      path,
      name: item[nameKey],
      value: val,
      percentage,
      color: item[colorKey] || '#6366f1'
    };
  });

  const handleMouseMove = (e, slice) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setHoveredSlice({
      x,
      y,
      payload: {
        title: slice.name,
        items: [{ name: 'Spending', value: slice.value, color: slice.color }, { name: 'Share', value: slice.percentage, color: '#94a3b8' }]
      }
    });
  };

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ width: '200px', height: '200px' }}>
        <svg viewBox={`0 0 ${size} ${size}`} className="chart-svg">
          {slices.map((slice, i) => (
            <path
              key={i}
              d={slice.path}
              fill={slice.color}
              className="pie-slice"
              style={{
                transform: hoveredSlice && hoveredSlice.payload.title === slice.name ? 'scale(1.04)' : 'scale(1)',
                transformOrigin: '100px 100px',
                transition: 'transform 0.2s ease, opacity 0.2s ease',
                opacity: hoveredSlice && hoveredSlice.payload.title !== slice.name ? 0.75 : 1
              }}
              onMouseMove={(e) => handleMouseMove(e, slice)}
              onMouseLeave={() => setHoveredSlice(null)}
            />
          ))}
          {/* Inner circle for a premium donut chart style */}
          <circle cx={center} cy={center} r={radius * 0.55} fill="var(--bg-card)" />
          {total > 0 && (
            <text
              x={center}
              y={center + 5}
              textAnchor="middle"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '12px',
                fontWeight: 'bold',
                fill: 'var(--text-primary)'
              }}
            >
              ${total.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </text>
          )}
        </svg>
      </div>

      <div className="chart-legend" style={{ maxHeight: '100px', overflowY: 'auto', width: '100%' }}>
        {slices.map((slice, i) => (
          <div key={i} className="legend-item" style={{ fontSize: '11px', display: 'inline-flex', alignItems: 'center', marginRight: '12px' }}>
            <span className="legend-color" style={{ backgroundColor: slice.color, width: '8px', height: '8px', display: 'inline-block', borderRadius: '50%', marginRight: '4px' }}></span>
            <span>{slice.name} ({slice.percentage.toFixed(0)}%)</span>
          </div>
        ))}
      </div>

      {hoveredSlice && (
        <ChartTooltip
          active={true}
          x={hoveredSlice.x}
          y={hoveredSlice.y}
          payload={hoveredSlice.payload}
        />
      )}
    </div>
  );
};

// 2. DUAL/SINGLE BAR CHART COMPONENT (Income vs Expense comparison)
export const BarChart = ({ data, dataKeys = ['income', 'expense'], colors = ['var(--success)', 'var(--danger)'], labelsKey = 'label' }) => {
  const [hoveredBar, setHoveredBar] = useState(null);
  const containerRef = useRef(null);

  if (!data || data.length === 0) {
    return <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>No data to display</div>;
  }

  // Chart dimensions
  const width = 500;
  const height = 240;
  const paddingLeft = 45;
  const paddingRight = 15;
  const paddingTop = 20;
  const paddingBottom = 30;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // Max value calculation for scaling
  let maxVal = 0;
  data.forEach(item => {
    dataKeys.forEach(k => {
      if (item[k] > maxVal) maxVal = item[k];
    });
  });
  // Nice round max val
  maxVal = maxVal > 0 ? Math.ceil(maxVal / 1000) * 1000 : 1000;

  // Grid tick markers
  const ticksCount = 4;
  const ticks = Array.from({ length: ticksCount + 1 }).map((_, i) => (maxVal / ticksCount) * i);

  // Group columns logic
  const groupCount = data.length;
  const groupWidth = chartWidth / groupCount;
  const innerPadding = groupWidth * 0.15;
  const barSpacing = 2;
  const singleBarWidth = (groupWidth - innerPadding * 2 - (dataKeys.length - 1) * barSpacing) / dataKeys.length;

  const handleMouseMove = (e, item, idx) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const items = dataKeys.map((k, i) => ({
      name: k.charAt(0).toUpperCase() + k.slice(1),
      value: item[k],
      color: colors[i]
    }));

    setHoveredBar({
      x,
      y,
      payload: {
        title: item[labelsKey],
        items
      }
    });
  };

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%', height: '100%' }}>
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%" className="chart-svg">
        {/* Horizontal grid lines */}
        {ticks.map((tick, i) => {
          const y = height - paddingBottom - (tick / maxVal) * chartHeight;
          return (
            <g key={i}>
              <line x1={paddingLeft} y1={y} x2={width - paddingRight} y2={y} stroke="var(--border-color)" strokeWidth="1" strokeDasharray="3,3" />
              <text x={paddingLeft - 8} y={y + 4} textAnchor="end" style={{ fontSize: '10px', fill: 'var(--text-secondary)' }}>
                ${tick >= 1000 ? `${(tick / 1000).toFixed(0)}k` : tick}
              </text>
            </g>
          );
        })}

        {/* Bar groups */}
        {data.map((item, groupIdx) => {
          const groupStartX = paddingLeft + groupIdx * groupWidth + innerPadding;
          return (
            <g key={groupIdx}>
              {/* Draw bars */}
              {dataKeys.map((k, kIdx) => {
                const val = item[k] || 0;
                const barHeight = (val / maxVal) * chartHeight;
                const rx = groupStartX + kIdx * (singleBarWidth + barSpacing);
                const ry = height - paddingBottom - barHeight;

                return (
                  <rect
                    key={k}
                    x={rx}
                    y={ry}
                    width={singleBarWidth}
                    height={Math.max(barHeight, 2)} // minimal height for visual feedback
                    rx="3"
                    fill={colors[kIdx]}
                    className="bar-rect"
                    style={{
                      opacity: hoveredBar && hoveredBar.payload.title !== item[labelsKey] ? 0.7 : 1
                    }}
                    onMouseMove={(e) => handleMouseMove(e, item, groupIdx)}
                    onMouseLeave={() => setHoveredBar(null)}
                  />
                );
              })}

              {/* X Axis Labels */}
              <text
                x={paddingLeft + groupIdx * groupWidth + groupWidth / 2}
                y={height - 10}
                textAnchor="middle"
                style={{ fontSize: '10px', fill: 'var(--text-secondary)' }}
              >
                {item[labelsKey]}
              </text>
            </g>
          );
        })}

        {/* X Axis Line */}
        <line x1={paddingLeft} y1={height - paddingBottom} x2={width - paddingRight} y2={height - paddingBottom} stroke="var(--border-color)" strokeWidth="1" />
      </svg>

      {hoveredBar && (
        <ChartTooltip
          active={true}
          x={hoveredBar.x}
          y={hoveredBar.y}
          payload={hoveredBar.payload}
        />
      )}
    </div>
  );
};

// 3. LINE CHART COMPONENT (Monthly spending trends)
export const LineChart = ({ data, dataKey = 'expense', color = 'var(--primary)', labelsKey = 'label' }) => {
  const [hoveredDot, setHoveredDot] = useState(null);
  const containerRef = useRef(null);

  if (!data || data.length === 0) {
    return <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>No data to display</div>;
  }

  // Dimensions
  const width = 500;
  const height = 240;
  const paddingLeft = 45;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 30;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // Max value calculation
  let maxVal = Math.max(...data.map(item => item[dataKey] || 0));
  maxVal = maxVal > 0 ? Math.ceil(maxVal / 500) * 500 : 500;

  // Grid tick markers
  const ticksCount = 4;
  const ticks = Array.from({ length: ticksCount + 1 }).map((_, i) => (maxVal / ticksCount) * i);

  // Points computation
  const pointWidth = chartWidth / (data.length - 1 || 1);
  const points = data.map((item, idx) => {
    const val = item[dataKey] || 0;
    const cx = paddingLeft + idx * pointWidth;
    const cy = height - paddingBottom - (val / maxVal) * chartHeight;
    return {
      cx,
      cy,
      label: item[labelsKey],
      value: val
    };
  });

  // SVG Line path string creator
  const pathD = points.reduce((str, p, i) => {
    return i === 0 ? `M ${p.cx} ${p.cy}` : `${str} L ${p.cx} ${p.cy}`;
  }, '');

  // SVG Area path string creator for beautiful under-line color gradient
  const areaD = points.length > 0 
    ? `${pathD} L ${points[points.length - 1].cx} ${height - paddingBottom} L ${points[0].cx} ${height - paddingBottom} Z` 
    : '';

  const handleMouseMove = (e, pt, idx) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setHoveredDot({
      x,
      y,
      payload: {
        title: pt.label,
        items: [{
          name: dataKey.charAt(0).toUpperCase() + dataKey.slice(1),
          value: pt.value,
          color
        }]
      }
    });
  };

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%', height: '100%' }}>
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%" className="chart-svg">
        {/* Gradients */}
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Horizontal grid lines */}
        {ticks.map((tick, i) => {
          const y = height - paddingBottom - (tick / maxVal) * chartHeight;
          return (
            <g key={i}>
              <line x1={paddingLeft} y1={y} x2={width - paddingRight} y2={y} stroke="var(--border-color)" strokeWidth="1" strokeDasharray="3,3" />
              <text x={paddingLeft - 8} y={y + 4} textAnchor="end" style={{ fontSize: '10px', fill: 'var(--text-secondary)' }}>
                ${tick >= 1000 ? `${(tick / 1000).toFixed(0)}k` : tick}
              </text>
            </g>
          );
        })}

        {/* Area under the line */}
        {areaD && <path d={areaD} fill="url(#areaGrad)" />}

        {/* Actual Trend Line */}
        {pathD && <path d={pathD} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}

        {/* Dots on line and hover handlers */}
        {points.map((pt, i) => (
          <g key={i}>
            <circle
              cx={pt.cx}
              cy={pt.cy}
              r={hoveredDot && hoveredDot.payload.title === pt.label ? 6 : 4}
              fill="var(--bg-card)"
              stroke={color}
              strokeWidth="2.5"
              className="line-dot"
              onMouseMove={(e) => handleMouseMove(e, pt, i)}
              onMouseLeave={() => setHoveredDot(null)}
              style={{
                transition: 'r 0.15s ease, fill 0.15s ease'
              }}
            />

            {/* Label for X Axis */}
            <text
              x={pt.cx}
              y={height - 10}
              textAnchor="middle"
              style={{ fontSize: '10px', fill: 'var(--text-secondary)' }}
            >
              {pt.label}
            </text>
          </g>
        ))}

        {/* X Axis Line */}
        <line x1={paddingLeft} y1={height - paddingBottom} x2={width - paddingRight} y2={height - paddingBottom} stroke="var(--border-color)" strokeWidth="1" />
      </svg>

      {hoveredDot && (
        <ChartTooltip
          active={true}
          x={hoveredDot.x}
          y={hoveredDot.y}
          payload={hoveredDot.payload}
        />
      )}
    </div>
  );
};
