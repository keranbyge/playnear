import { GameDetailsPage } from "@/components/pages/game-details-page";

export default async function Page({ params }: { params: Promise<{ gameId: string }> }) {
  const { gameId } = await params;
  return <GameDetailsPage gameId={gameId} />;
}
