import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RecentReferrals } from "@/components/recent-referrals";
import { FileUploadCard } from "@/components/file-upload-card";
import { FileText, UploadCloud } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function ReferralsPage() {
  return (
    <ScrollArea className="h-full">
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">
            Manage Referrals
          </h2>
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
      </div>
    </ScrollArea>
  );
}
