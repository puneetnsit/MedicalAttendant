import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ATTENDANTS } from "@/lib/attendants";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 py-20">
        <div className="mx-auto w-full max-w-2xl space-y-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Find Trusted Medical Attendants in Minutes
          </h1>
          <p className="text-lg text-muted-foreground sm:text-xl">
            AI-powered matching for post-hospital and elderly care.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-3">
            <Input
              type="text"
              placeholder="Describe your care requirement…"
              className="h-12 flex-1 rounded-xl border-border bg-card px-4 text-base shadow-card"
            />
            <Button size="lg" className="h-12 shrink-0 rounded-xl px-8">
              Find Matches
            </Button>
          </div>
        </div>
      </section>

      {/* Attendant Grid */}
      <section className="border-t border-border bg-muted/30 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-10 text-center text-2xl font-semibold tracking-tight text-foreground">
            Available Attendants
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ATTENDANTS.map((attendant) => (
              <Card key={attendant.id} className="flex flex-col overflow-hidden">
                <CardHeader className="items-center text-center">
                  {/* Profile photo placeholder */}
                  <div className="mx-auto mb-3 flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-muted text-2xl font-medium text-muted-foreground">
                    {attendant.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <h3 className="text-lg font-semibold">{attendant.name}</h3>
                  <p className="text-sm font-medium text-primary">
                    {attendant.specialization}
                  </p>
                </CardHeader>
                <CardContent className="flex-1 space-y-2 text-sm">
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">
                      {attendant.yearsExperience} years
                    </span>{" "}
                    experience
                  </p>
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">Location:</span>{" "}
                    {attendant.location}
                  </p>
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">Rate:</span>{" "}
                    {attendant.hourlyRate}
                    <span className="text-muted-foreground">/hr</span>
                  </p>
                </CardContent>
                <CardFooter>
                  <Button
                    variant="outline"
                    className="w-full rounded-lg"
                    asChild
                  >
                    <Link href={`/attendant/${attendant.id}`}>View Profile</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
