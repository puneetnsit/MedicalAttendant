import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { BookDialog } from "@/components/book-dialog";
import { getAttendantById } from "@/lib/attendants";

type PageProps = { params: { id: string } };

export default function AttendantPage({ params }: PageProps) {
  const attendant = getAttendantById(params.id);
  if (!attendant) notFound();

  const initials = attendant.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-6 py-12">
        {/* Back link */}
        <Link
          href="/"
          className="mb-8 inline-block text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          ← Back to attendants
        </Link>

        {/* Large header */}
        <header className="mb-10">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-muted text-3xl font-semibold text-muted-foreground">
              {initials}
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {attendant.name}
              </h1>
              <p className="text-lg text-primary">{attendant.specialization}</p>
              <p className="text-muted-foreground">{attendant.location}</p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                    attendant.available
                      ? "bg-green-500/15 text-green-700 dark:text-green-400"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {attendant.available ? "Available" : "Unavailable"}
                </span>
                <span className="text-sm font-medium text-foreground">
                  {attendant.hourlyRate}/hr
                </span>
              </div>
              <div className="pt-2">
                <BookDialog attendant={attendant} />
              </div>
            </div>
          </div>
        </header>

        {/* Experience */}
        <Card className="mb-6">
          <CardHeader>
            <h2 className="text-lg font-semibold">Experience</h2>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              <span className="font-medium text-foreground">
                {attendant.yearsExperience} years
              </span>{" "}
              of professional care experience.
            </p>
          </CardContent>
        </Card>

        {/* Specializations */}
        <Card className="mb-6">
          <CardHeader>
            <h2 className="text-lg font-semibold">Specializations</h2>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-wrap gap-2">
              {attendant.specializations.map((spec) => (
                <li
                  key={spec}
                  className="rounded-lg border border-border bg-muted/50 px-3 py-1.5 text-sm font-medium"
                >
                  {spec}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Bio */}
        <Card className="mb-6">
          <CardHeader>
            <h2 className="text-lg font-semibold">Bio</h2>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              {attendant.bio}
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
