"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { referrals } from "@/lib/data";
import { ReferralStatusBadge } from "./referral-status-badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { MoreHorizontal } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { useState } from "react";
import type { Referral } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

export function RecentReferrals() {
  const [selectedReferral, setSelectedReferral] = useState<Referral | null>(
    null
  );
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleViewDetails = (referral: Referral) => {
    setSelectedReferral(referral);
    setIsDialogOpen(true);
  };

  const handleReprocess = (referralId: string) => {
    toast({
      title: "Re-processing Referral",
      description: `Referral ${referralId} has been sent for re-processing.`,
    });
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Recent Referrals</CardTitle>
          <CardDescription>
            A list of the most recent referrals processed.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Specialist</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {referrals.map((referral) => (
                <TableRow key={referral.id}>
                  <TableCell>
                    <div className="font-medium">{referral.patientName}</div>
                    <div className="text-sm text-muted-foreground">
                      From: {referral.referringDoctor}
                    </div>
                  </TableCell>
                  <TableCell>{referral.specialist}</TableCell>
                  <TableCell>
                    <ReferralStatusBadge status={referral.status} />
                  </TableCell>
                  <TableCell>{referral.date}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => handleViewDetails(referral)}
                        >
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleReprocess(referral.id)}
                        >
                          Re-process
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Referral Details</DialogTitle>
            <DialogDescription>
              Viewing details for referral ID: {selectedReferral?.id}
            </DialogDescription>
          </DialogHeader>
          {selectedReferral && (
            <div className="grid gap-4 py-4 text-sm">
              <div className="grid grid-cols-2 items-center gap-4">
                <span className="text-muted-foreground">Patient:</span>
                <span className="font-medium">
                  {selectedReferral.patientName}
                </span>
              </div>
              <div className="grid grid-cols-2 items-center gap-4">
                <span className="text-muted-foreground">Referred From:</span>
                <span className="font-medium">
                  {selectedReferral.referringDoctor}
                </span>
              </div>
              <div className="grid grid-cols-2 items-center gap-4">
                <span className="text-muted-foreground">Referred To:</span>
                <span className="font-medium">
                  {selectedReferral.specialist}
                </span>
              </div>
              <div className="grid grid-cols-2 items-center gap-4">
                <span className="text-muted-foreground">Date:</span>
                <span className="font-medium">{selectedReferral.date}</span>
              </div>
              <div className="grid grid-cols-2 items-center gap-4">
                <span className="text-muted-foreground">Status:</span>
                <ReferralStatusBadge status={selectedReferral.status} />
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
