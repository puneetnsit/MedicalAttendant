"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Attendant } from "@/lib/attendants";

type BookDialogProps = {
  attendant: Attendant;
};

export function BookDialog({ attendant }: BookDialogProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full rounded-lg sm:w-auto">Book</Button>
      </DialogTrigger>
      <DialogContent className="rounded-xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Book {attendant.name}</DialogTitle>
          <DialogDescription>
            Request a booking for care at {attendant.hourlyRate}/hr. We’ll
            confirm availability shortly.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => setOpen(false)}>Confirm request</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
