import React, { use } from "react";
import AllTournament from "./_components/tournaments/AllTournament";
import AllMatch from "./_components/match/AllMatch";
import MatchMonitor from "./_components/MatchMonitor/MatchMonitor";

const TournamentPage = ({ searchParams }) => {
  const { tab = "tournament" } = use(searchParams);

  switch (tab) {
    case "match":
      return <AllMatch />;

    case "monitor":
      return <MatchMonitor />;

    default:
      return <AllTournament />;
  }
};

export default TournamentPage;
