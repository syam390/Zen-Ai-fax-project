// src/components/stats-cards.tsx
'use client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Clock, Loader2, Users, XCircle } from "lucide-react";
import { collection, query, where, getCountFromServer, Timestamp } from "firebase/firestore";
import { db } from "@/firebase";
import { useEffect, useState } from "react";

type StatValue = string | number;

type Stat = {
  title: string;
  value: StatValue;
  icon: JSX.Element;
  description: string;
  loading: boolean;
};

export function StatsCards() {
  const [stats, setStats] = useState<Stat[]>([
    {
      title: "Processed Today",
      value: 0,
      icon: <CheckCircle className="h-4 w-4 text-muted-foreground" />,
      description: "Referrals processed since midnight",
      loading: true,
    },
    {
      title: "Pending Review",
      value: 0,
      icon: <Clock className="h-4 w-4 text-muted-foreground" />,
      description: "Referrals awaiting processing",
      loading: true,
    },
    {
      title: "Processing Errors",
      value: 0,
      icon: <XCircle className="h-4 w-4 text-muted-foreground" />,
      description: "Referrals that failed AI processing",
      loading: true,
    },
    {
      title: "Active Users",
      value: 1, // Placeholder for active users
      icon: <Users className="h-4 w-4 text-muted-foreground" />,
      description: "Users currently online",
      loading: false, // Static for now
    },
  ]);

  useEffect(() => {
    const fetchStats = async () => {
      const referralsCol = collection(db, "referrals");

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayTimestamp = Timestamp.fromDate(today);

      const processedQuery = query(referralsCol, where("status", "==", "Processed"), where("createdAt", ">=", todayTimestamp));
      const pendingQuery = query(referralsCol, where("status", "==", "Pending"));
      const errorQuery = query(referralsCol, where("status", "==", "Error"));

      try {
        const [processedSnapshot, pendingSnapshot, errorSnapshot] = await Promise.all([
          getCountFromServer(processedQuery),
          getCountFromServer(pendingQuery),
          getCountFromServer(errorQuery),
        ]);

        setStats(prevStats => prevStats.map(stat => {
          switch (stat.title) {
            case "Processed Today":
              return { ...stat, value: processedSnapshot.data().count, loading: false };
            case "Pending Review":
              return { ...stat, value: pendingSnapshot.data().count, loading: false };
            case "Processing Errors":
              return { ...stat, value: errorSnapshot.data().count, loading: false };
            default:
              return stat;
          }
        }));

      } catch (error) {
        console.error("Error fetching stats: ", error);
        setStats(prevStats => prevStats.map(stat => ({...stat, loading: false, value: 'N/A' })));
      }
    };

    fetchStats();
  }, []);


  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            {stat.icon}
          </CardHeader>
          <CardContent>
            {stat.loading ? (
              <div className="flex items-center gap-2">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                 <span className="text-xs text-muted-foreground">Loading...</span>
              </div>
            ) : (
                <>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
                </>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
