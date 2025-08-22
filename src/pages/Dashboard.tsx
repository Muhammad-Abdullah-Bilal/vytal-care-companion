import { 
  Heart, 
  Thermometer, 
  Activity, 
  Droplet,
  TrendingUp,
  TrendingDown,
  Calendar,
  Clock
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

// Mock data for the dashboard
const recentVitals = [
  { label: 'Blood Pressure', value: '120/80', unit: 'mmHg', status: 'normal', icon: Heart, color: 'text-success' },
  { label: 'Heart Rate', value: '72', unit: 'bpm', status: 'normal', icon: Activity, color: 'text-success' },
  { label: 'Temperature', value: '98.6', unit: '°F', status: 'normal', icon: Thermometer, color: 'text-success' },
  { label: 'Blood Sugar', value: '95', unit: 'mg/dL', status: 'normal', icon: Droplet, color: 'text-success' },
];

const todayMood = {
  rating: 4,
  note: 'Feeling energetic and positive today'
};

const aiSummary = {
  text: 'Your vitals have been consistently normal this week. Blood pressure remained stable with an average of 118/78 mmHg. Consider continuing your current exercise routine.',
  trend: 'stable'
};

const recentEntries = [
  { date: '2024-01-20', time: '08:30 AM', type: 'Morning vitals', status: 'completed' },
  { date: '2024-01-19', time: '08:15 AM', type: 'Morning vitals', status: 'completed' },
  { date: '2024-01-18', time: '08:45 AM', type: 'Morning vitals + symptoms', status: 'completed' },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Health Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your health overview for today.</p>
        </div>
        <Link to="/diary">
          <Button className="medical-gradient text-white">
            <Calendar className="mr-2 h-4 w-4" />
            Log Today's Entry
          </Button>
        </Link>
      </div>

      {/* Vitals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {recentVitals.map((vital) => (
          <Card key={vital.label} className="health-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {vital.label}
              </CardTitle>
              <vital.icon className={`h-5 w-5 ${vital.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {vital.value}
                <span className="text-sm font-normal text-muted-foreground ml-1">
                  {vital.unit}
                </span>
              </div>
              <Badge variant={vital.status === 'normal' ? 'default' : 'destructive'} className="mt-2">
                {vital.status === 'normal' ? 'Normal' : 'Alert'}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Mood */}
        <Card className="health-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-primary" />
              Today's Mood
            </CardTitle>
            <CardDescription>
              How are you feeling today?
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3 mb-3">
              <div className="text-2xl font-bold">{todayMood.rating}/5</div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Heart
                    key={star}
                    className={`h-5 w-5 ${
                      star <= todayMood.rating ? 'text-primary fill-current' : 'text-muted-foreground'
                    }`}
                  />
                ))}
              </div>
            </div>
            <p className="text-sm text-muted-foreground">{todayMood.note}</p>
          </CardContent>
        </Card>

        {/* AI Summary */}
        <Card className="health-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {aiSummary.trend === 'up' ? (
                <TrendingUp className="h-5 w-5 text-success" />
              ) : aiSummary.trend === 'down' ? (
                <TrendingDown className="h-5 w-5 text-destructive" />
              ) : (
                <Activity className="h-5 w-5 text-primary" />
              )}
              AI Health Summary
            </CardTitle>
            <CardDescription>
              Weekly analysis of your health data
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground leading-relaxed">{aiSummary.text}</p>
            <Link to="/summaries">
              <Button variant="outline" className="mt-4">
                View Detailed Analysis
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent Entries */}
      <Card className="health-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            Recent Entries
          </CardTitle>
          <CardDescription>
            Your latest health diary entries
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentEntries.map((entry, index) => (
              <div key={index} className="health-metric">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-sm">{entry.type}</p>
                    <Badge variant="outline" className="text-xs">
                      {entry.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {entry.date} at {entry.time}
                  </p>
                </div>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </div>
            ))}
          </div>
          <Link to="/diary">
            <Button variant="outline" className="w-full mt-4">
              View All Entries
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}