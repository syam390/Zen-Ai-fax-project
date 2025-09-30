import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, CheckCircle, Clock, Users, XCircle } from "lucide-react";

export function StatsCards() {
  const stats = [
    {
      title: "Processed Today",
      value: "12",
      icon: <CheckCircle className="h-4 w-4 text-muted-foreground" />,
      change: "+2 from yesterday",
    },
    {
      title: "Pending Review",
      value: "5",
      icon: <Clock className="h-4 w-4 text-muted-foreground" />,
      change: "2 new since last hour",
    },
    {
      title: "Processing Errors",
      value: "1",
      icon: <XCircle className="h-4 w-4 text-muted-foreground" />,
      change: "Needs attention",
    },
    {
      title: "Active Users",
      value: "3",
      icon: <Users className="h-4 w-4 text-muted-foreground" />,
      change: "Online now",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            {stat.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
