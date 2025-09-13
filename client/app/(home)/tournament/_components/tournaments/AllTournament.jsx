import { Button, GradientBtn } from "@/app/_components/common/Button";
import Image from "next/image";
import React from "react";
import empty from "@/public/images/empty.png";

import Link from "next/link";
import { TournamentForm } from "./TournamentsClient";
import Heading from "../Heading";
import MoreBtn from "../MoreBtn";

const AllTournament = () => {
  const hasTournament = true;
  return (
    <section className="pb-20">
      <section className="container  ">
        <Heading>
          <Button className={"uppercase"}>Chose Your Themes</Button>
          <Button className={"uppercase"}>Football</Button>
          <Link href={"?create=true"}>
            <GradientBtn className={"uppercase"}>+ Add Tournament</GradientBtn>
          </Link>
        </Heading>
        {hasTournament ? (
          <div className="space-y-6 max-h-[75vh] overflow-y-auto">
            <Tournament />
            <Tournament />
            <Tournament />
            <Tournament />
            <Tournament />
          </div>
        ) : (
          <Empty />
        )}
      </section>

      <TournamentForm />
    </section>
  );
};

export default AllTournament;

function Tournament() {
  return (
    <Link
      href={`?tab=match`}
      className="border-[1.5px] border-stock rounded-[20px] py-5 px-7 flex justify-between gap-6 max-w-full"
    >
      <div className="truncate">
        <p className="text-xl font-medium truncate">
          Dhaka First Division Womens Cricket League 2024-2025
        </p>
        <p className="text-xs text-[#C6D8FF]">Mirpur Stadium</p>
      </div>
      <MoreBtn />
    </Link>
  );
}

function Empty() {
  return (
    <div className="w-full h-[60vh] grid place-items-center">
      <div className="text-center py-6">
        <Image src={empty} alt="empty" />
        <p className="text-xl font-bold mt-4">Empty Match</p>
        <p className="text-base text-c-blue-200">
          No Tournament here. Please Create Tournament.
        </p>
      </div>
    </div>
  );
}
