import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AttendantNotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-6">
      <h1 className="text-xl font-semibold text-foreground">
        Attendant not found
      </h1>
      <p className="mt-2 text-muted-foreground">
        This profile may have been removed or the link is incorrect.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">Browse attendants</Link>
      </Button>
    </main>
  );
}
