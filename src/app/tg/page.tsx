import { notFound } from "next/navigation";
import { TournamentView } from "@/components/TournamentView";
import { getAllTournamentsSummary, getTournamentFullView } from "@/db/queries";

export const dynamic = "force-dynamic";

export default function TelegramTournamentPage() {
  const data = getTournamentFullView("active");
  if (!data) {
    notFound();
  }

  const allTournaments = getAllTournamentsSummary().map((item) => ({
    slug: item.tournament.slug,
    title: item.tournament.title,
    subtitle: item.tournament.subtitle,
    editionNumber: item.tournament.editionNumber,
    status: item.tournament.status
  }));

  return <TournamentView data={data} allTournaments={allTournaments} />;
}
