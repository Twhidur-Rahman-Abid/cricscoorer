"use client";

import {
  GradientBtn,
  Input,
  ModalWithTitle,
  Select,
  RadioGroup,
} from "@/app/_components/index.mjs";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

const ballsPerOver = [
  { label: "6 (Six)", value: 6 },
  { label: "5 (Five)", value: 5 },
  { label: "4 (Four)", value: 4 },
  { label: "8 (Eight)", value: 8 },
];

const tournamentStages = [
  { label: "Group Stage", value: "group" },
  { label: "Super 12", value: "super 12" },
  { label: "Super 10", value: "super 10" },
  { label: "Super 8", value: "super 8" },
  { label: "Super 4", value: "super 4" },
  { label: "Quarter Final", value: "quarter_final" },
  { label: "Semi Final", value: "semi_final" },
  { label: "Final", value: "final" },
];

const openedToOption = [
  {
    label: "Bat",
    value: "bat",
  },
  {
    label: "Bowl",
    value: "bowl",
  },
];
const matchTiedOption = [
  {
    label: "Yes",
    value: "yes",
  },
  {
    label: "No",
    value: "no",
  },
];

export function MatchForm({ editable }) {
  const [teamA, setTeamA] = useState("");
  const [teamB, setTeamB] = useState("");

  const router = useRouter();
  const searchParams = useSearchParams();
  const create = searchParams.get("create");

  if (!create) {
    return null;
  }
  return (
    <ModalWithTitle
      onClose={() => router.push("?tab=match")}
      title={editable ? "Edit Match" : "Create Match"}
    >
      <form className="space-y-6 mt-6 mb-3">
        <Input
          label={"(A) Team Name"}
          placeholder="Gulshan Cricket Club"
          value={teamA}
          onChange={(e) => setTeamA(e.target.value)}
        />
        <Input
          label={"(B) Team Name"}
          placeholder="Banani Cricket Club"
          value={teamB}
          onChange={(e) => setTeamB(e.target.value)}
        />
        {teamA && teamB && (
          <div className="p-[18px] bg-[#1D223F] rounded-[14px] space-y-6">
            <RadioGroup
              label={"Toss Win By"}
              name="toss_win"
              className={"grid grid-cols-2 gap-6 w-full "}
              radioOptions={[
                {
                  label: teamA,
                  value: teamA,
                },
                {
                  label: teamB,
                  value: teamB,
                },
              ]}
            />
            <RadioGroup
              label={"Opted To"}
              name="opted_to"
              className={"grid grid-cols-2 gap-6 w-full "}
              radioOptions={openedToOption}
            />
            <RadioGroup
              label={"Match Tied"}
              name="match_tied"
              className={"grid grid-cols-2 gap-6 w-full "}
              radioOptions={matchTiedOption}
            />
          </div>
        )}
        <div className="grid md:grid-cols-2 gap-6">
          <Select label={"Balls Per Over"} options={ballsPerOver} />
          <Select label={"Match Type"} options={tournamentStages} />
        </div>
        <GradientBtn className={"w-full btn-glow"}>Save</GradientBtn>
      </form>
      <p className="text-xs text-[#949494] text-center">
        <span className="text-red-600">Note:</span> Your data will be available
        on this device only,
      </p>
    </ModalWithTitle>
  );
}
