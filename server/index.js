const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Mock analytics database data
const analyticsData = [
  { month: 'Jan', visitors: 4000, conversions: 400 },
  { month: 'Feb', visitors: 4500, conversions: 450 },
  { month: 'Mar', visitors: 5100, conversions: 600 },
  { month: 'Apr', visitors: 6200, conversions: 780 },
  { month: 'May', visitors: 7800, conversions: 1100 },
  { month: 'Jun', visitors: 9500, conversions: 1400 },
];

// API endpoint to fetch processed analytics
app.get('/api/analytics', (req, res) => {
  const totalVisitors = analyticsData.reduce((sum, item) => sum + item.visitors, 0);
  const totalConversions = analyticsData.reduce((sum, item) => sum + item.conversions, 0);
  const avgConversionRate = ((totalConversions / totalVisitors) * 100).toFixed(2);

  res.json({
    summary: {
      totalVisitors,
      totalConversions,
      avgConversionRate: `${avgConversionRate}%`
    },
    chartData: analyticsData
  });
});

app.listen(PORT, () => {
  console.log(`Analytics API running on http://localhost:${PORT}`);
});