import { StatsCards } from "@/components/stats-cards";
import { RecentReferrals } from "@/components/recent-referrals";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Activity, Bot, Clock } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { activityLog } from "@/lib/data";

export default function DashboardRootPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      </div>
      <StatsCards />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4">
          <RecentReferrals />
        </div>
        <Card className="col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="mr-2" />
              Activity Log
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Action</TableHead>
                  <TableHead className="text-right">Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activityLog.map((activity) => (
                  <TableRow key={activity.id}>
                    <TableCell>
                      <div className="font-medium flex items-center">
                        {activity.action.includes("AI") ? (
                          <Bot className="h-4 w-4 mr-2 text-muted-foreground" />
                        ) : (
                          <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                        )}
                        {activity.action}
                      </div>
                      <div className="text-sm text-muted-foreground pl-6">
                        {activity.details}
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground text-xs">
                      {activity.timestamp}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
