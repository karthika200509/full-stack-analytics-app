import { useState, useEffect, createElement } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/analytics')
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => console.error("Error fetching analytics:", err));
  }, []);

  if (loading) {
    return createElement('div', { style: { padding: '20px', fontFamily: 'sans-serif' } }, 'Loading dashboard data...');
  }

  return createElement('div', { style: { padding: '30px', fontFamily: 'sans-serif', backgroundColor: '#f9fafb', minHeight: '100vh' } },
    createElement('h1', { style: { margin: '0 0 24px 0', color: '#111827' } }, 'Analytics Dashboard'),
    
    // Summary Cards Row
    createElement('div', { style: { display: 'flex', gap: '20px', marginBottom: '30px' } },
      createElement('div', { style: { background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', flex: 1 } },
        createElement('p', { style: { color: '#6b7280', margin: '0 0 4px 0', fontSize: '14px' } }, 'Total Visitors'),
        createElement('h2', { style: { margin: 0, color: '#111827' } }, data.summary.totalVisitors.toLocaleString())
      ),
      createElement('div', { style: { background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', flex: 1 } },
        createElement('p', { style: { color: '#6b7280', margin: '0 0 4px 0', fontSize: '14px' } }, 'Total Conversions'),
        createElement('h2', { style: { margin: 0, color: '#111827' } }, data.summary.totalConversions.toLocaleString())
      ),
      createElement('div', { style: { background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', flex: 1 } },
        createElement('p', { style: { color: '#6b7280', margin: '0 0 4px 0', fontSize: '14px' } }, 'Avg. Conversion Rate'),
        createElement('h2', { style: { margin: 0, color: '#111827' } }, data.summary.avgConversionRate)
      )
    ),

    // Chart Container
    createElement('div', { style: { background: '#fff', padding: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' } },
      createElement('h3', { style: { margin: '0 0 16px 0', color: '#374151' } }, 'Growth & Traffic Trends'),
      createElement('div', { style: { width: '100%', height: 300 } },
        createElement(ResponsiveContainer, null,
          createElement(AreaChart, { data: data.chartData, margin: { top: 10, right: 30, left: 0, bottom: 0 } },
            createElement(CartesianGrid, { strokeDasharray: "3 3", stroke: "#f3f4f6" }),
            createElement(XAxis, { dataKey: "month", stroke: "#9ca3af" }),
            createElement(YAxis, { stroke: "#9ca3af" }),
            createElement(Tooltip),
            createElement(Area, { type: "monotone", dataKey: "visitors", stroke: "#3b82f6", fill: "#dbeafe", strokeWidth: 2 })
          )
        )
      )
    )
  );
}

export default App;