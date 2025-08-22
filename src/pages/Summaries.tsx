import { useState } from 'react';
import { BarChart3, TrendingUp, Calendar, Brain, Download } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

// Mock data for charts
const weeklyBPData = [
  { day: 'Mon', systolic: 120, diastolic: 80 },
  { day: 'Tue', systolic: 118, diastolic: 76 },
  { day: 'Wed', systolic: 122, diastolic: 82 },
  { day: 'Thu', systolic: 119, diastolic: 78 },
  { day: 'Fri', systolic: 121, diastolic: 79 },
  { day: 'Sat', systolic: 117, diastolic: 75 },
  { day: 'Sun', systolic: 120, diastolic: 80 },
];

const heartRateData = [
  { day: 'Mon', hr: 72 },
  { day: 'Tue', hr: 68 },
  { day: 'Wed', hr: 75 },
  { day: 'Thu', hr: 70 },
  { day: 'Fri', hr: 73 },
  { day: 'Sat', hr: 69 },
  { day: 'Sun', hr: 72 },
];

const moodData = [
  { mood: 'Excellent', count: 3, color: '#10b981' },
  { mood: 'Good', count: 2, color: '#3b82f6' },
  { mood: 'Fair', count: 1, color: '#f59e0b' },
  { mood: 'Poor', count: 1, color: '#ef4444' },
];

const aiSummaries = [
  {
    period: 'This Week',
    date: 'Jan 15-21, 2024',
    summary: 'Your blood pressure remained stable throughout the week with an average of 119/78 mmHg, which is within the normal range. Heart rate showed good variability between 68-75 bpm, indicating healthy cardiovascular function. Mood ratings were predominantly positive with 5 out of 7 days rated as good or excellent.',
    insights: [
      'Blood pressure consistency improved by 15%',
      'Heart rate recovery after exercise was optimal',
      'Sleep quality correlation with mood: 85%',
      'No significant symptom patterns detected'
    ],
    recommendations: [
      'Continue current exercise routine',
      'Maintain consistent sleep schedule',
      'Consider increasing water intake on workout days'
    ]
  },
  {
    period: 'Last Month',
    date: 'December 2023',
    summary: 'Monthly analysis shows excellent progress in overall health metrics. Your average blood pressure decreased from 125/83 to 119/78 mmHg. Symptom frequency reduced by 40%, and mood stability improved significantly.',
    insights: [
      'Blood pressure trend: downward (improvement)',
      'Symptom frequency decreased by 40%',
      'Exercise correlation with mood: 92%',
      'Stress levels showed marked improvement'
    ],
    recommendations: [
      'Schedule follow-up with healthcare provider',
      'Consider expanding exercise variety',
      'Track hydration more consistently'
    ]
  }
];

export default function Summaries() {
  const [activeTab, setActiveTab] = useState('weekly');

  const handleExport = () => {
    // In a real app, this would generate and download a PDF
    alert('Export functionality would be implemented here');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">AI Health Summaries</h1>
          <p className="text-muted-foreground">AI-powered analysis of your health trends and patterns.</p>
        </div>
        <Button onClick={handleExport} variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Report
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="weekly">Weekly Analysis</TabsTrigger>
          <TabsTrigger value="monthly">Monthly Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="weekly" className="space-y-6">
          {/* AI Summary Card */}
          <Card className="health-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-primary" />
                AI Weekly Summary
              </CardTitle>
              <CardDescription>
                {aiSummaries[0].date}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {aiSummaries[0].summary}
              </p>
              
              <div>
                <h4 className="font-semibold mb-2">Key Insights</h4>
                <ul className="space-y-1">
                  {aiSummaries[0].insights.map((insight, index) => (
                    <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                      <TrendingUp className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                      {insight}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Recommendations</h4>
                <div className="space-y-2">
                  {aiSummaries[0].recommendations.map((rec, index) => (
                    <Badge key={index} variant="secondary" className="mr-2">
                      {rec}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Blood Pressure Chart */}
            <Card className="health-card">
              <CardHeader>
                <CardTitle>Blood Pressure Trend</CardTitle>
                <CardDescription>Daily blood pressure readings</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={weeklyBPData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="systolic" stroke="hsl(var(--primary))" strokeWidth={2} />
                    <Line type="monotone" dataKey="diastolic" stroke="hsl(var(--accent))" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Heart Rate Chart */}
            <Card className="health-card">
              <CardHeader>
                <CardTitle>Heart Rate Trend</CardTitle>
                <CardDescription>Daily heart rate measurements</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={heartRateData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="hr" fill="hsl(var(--medical-green))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Mood Distribution */}
          <Card className="health-card">
            <CardHeader>
              <CardTitle>Mood Distribution</CardTitle>
              <CardDescription>How you've been feeling this week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="w-full md:w-1/2">
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={moodData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="count"
                      >
                        {moodData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="w-full md:w-1/2 space-y-3">
                  {moodData.map((mood, index) => (
                    <div key={index} className="health-metric">
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: mood.color }}></div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{mood.mood}</p>
                        <p className="text-xs text-muted-foreground">{mood.count} days</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="monthly" className="space-y-6">
          {/* Monthly AI Summary */}
          <Card className="health-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-primary" />
                AI Monthly Summary
              </CardTitle>
              <CardDescription>
                {aiSummaries[1].date}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {aiSummaries[1].summary}
              </p>
              
              <div>
                <h4 className="font-semibold mb-2">Key Insights</h4>
                <ul className="space-y-1">
                  {aiSummaries[1].insights.map((insight, index) => (
                    <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                      <TrendingUp className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                      {insight}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Recommendations</h4>
                <div className="space-y-2">
                  {aiSummaries[1].recommendations.map((rec, index) => (
                    <Badge key={index} variant="secondary" className="mr-2">
                      {rec}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Monthly trends would go here - similar charts but with monthly data */}
          <div className="text-center py-8 text-muted-foreground">
            <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Monthly trend charts would be displayed here with aggregated data.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}