
'use client';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Activity, Bot, Clock, FileText, Loader2, UploadCloud } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { Activity as ActivityType } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RecentReferrals } from "@/components/recent-referrals";
import { FileUploadCard } from "@/components/file-upload-card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { activityLog as mockActivityLog } from '@/lib/data';
import { useState, useEffect } from 'react';

export default function Home() {
  const [activityLog, setActivityLog] = useState<ActivityType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching data
    setTimeout(() => {
      setActivityLog(mockActivityLog);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <ScrollArea className="h-full">
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
           <div className="col-span-full">
             <Tabs defaultValue="upload" className="w-full">
               <TabsList>
                 <TabsTrigger value="upload">
                   <UploadCloud className="mr-2 h-4 w-4" />
                   New Referral
                 </TabsTrigger>
                 <TabsTrigger value="recent">
                   <FileText className="mr-2 h-4 w-4" />
                   Recent Referrals
                 </TabsTrigger>
               </TabsList>
               <TabsContent value="upload" className="pt-4">
                 <FileUploadCard />
               </TabsContent>
               <TabsContent value="recent" className="pt-4">
                 <RecentReferrals />
               </TabsContent>
             </Tabs>
           </div>
        </div>

        <div className="grid gap-4 pt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="mr-2" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex justify-center items-center h-48">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : (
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
                            {activity.action.includes('AI') ? (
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
                          {activity.timestamp
                            ? `${formatDistanceToNow(
                                activity.timestamp
                              )} ago`
                            : 'N/A'}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </ScrollArea>
  );
}
