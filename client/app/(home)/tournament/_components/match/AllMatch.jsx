import React from "react";

import { MatchForm } from "./MatchClient";
import Heading from "../Heading";
import { Button, GradientBtn } from "@/app/_components/common/Button";
import MoreBtn from "../MoreBtn";
import Link from "next/link";

const matches = [
  {
    id: "12345abcd@#",
  },
  {
    id: "67890efgh@#",
  },
];

const AllMatch = () => {
  return (
    <section className="container">
      <Heading title="All Match" backUrl="?tab=tournament">
        <Button className={"uppercase"}>Matches</Button>
        <Button className={"uppercase"}>details</Button>
        <Link href={"?tab=match&create=true"}>
          <GradientBtn className={"uppercase"}>+ Add Match</GradientBtn>
        </Link>
      </Heading>
      <div>
        {matches.map((match) => (
          <Match
            key={match.id}
            match={match}
            bg={"rgba(245,38,126,0.80)"}
            textColor=""
          />
        ))}
      </div>
      <MatchForm />
    </section>
  );
};

export default AllMatch;

function Match({ bg, btnBg, gradient2, text, match }) {
  return (
    <Link
      href={"?tab=monitor&matchId=" + match.id}
      className={`px-[30px]  py-[22px] rounded-[20px] border border-stock flex flex-col md:flex-row justify-between gap-6 bg-[linear-gradient(92deg,_${bg}_0%,_#222B45_61.72%)]`}
    >
      <div className="flex-1">
        <span className="py-1 px-2 bg-[#F5267E] rounded-[22px] uppercase">
          GROUP STAGE
        </span>
        <p className="mt-3 text-xl font-bold">
          Gulshan Cricket Club Vs Banani Cricket Club
        </p>
        <p className="text-base font-medium">Overs: 5</p>
        <p className="text-base font-medium">Winner : Match Not Finish Yet </p>
      </div>
      <div className="flex flex-1 justify-between gap-6 items-center border-l-2 border-stock pl-6">
        <div className="text-base font-medium">
          <p className="mb-3">Gulshan win toss </p>
          <p>Choose to BAT</p>
        </div>
        <MoreBtn />
      </div>
    </Link>
  );
}
