"use client";
import React from "react";
import CardWrapper, { CardBtn } from "./Card";
import { Button } from "@/app/_components/common/Button";
import { socket } from "@/app/socket";
import { useSearchParams } from "next/navigation";

const Left = () => {
  const searchParams = useSearchParams();
  const matchId = searchParams.get("matchId");
  const onSix = () => socket.emit("six", { matchId });
  return (
    <div className="col-span-full lg:col-span-4 w-full  space-y-8">
      <CardWrapper className={""} heading="Animation">
        <div className="grid grid-cols-3 gap-4">
          <CardBtn className="bg-[#EA23A1] aspect-square">Four</CardBtn>
          <CardBtn onClick={onSix} className="bg-[#238AEA] aspect-square">
            Six
          </CardBtn>
          <CardBtn className="bg-[#EA2323] aspect-square">Wicket</CardBtn>
        </div>
        <div className="grid grid-cols-2 gap-y-8 gap-x-4">
          <CardBtn borderTextColor={"#1FD163 "} className={"h-[70px]"}>
            Free Hit
          </CardBtn>
          <CardBtn borderTextColor={"#FFBC38 "} className={"h-[70px]"}>
            HaT-Tick ball
          </CardBtn>
          <CardBtn borderTextColor={"#9C55F3 "} className={"h-[70px]"}>
            Tour Boundaries
          </CardBtn>
          <CardBtn borderTextColor={"##FFFFFF "} className={"h-[70px]"}>
            Stop
          </CardBtn>
        </div>
      </CardWrapper>

      <CardWrapper heading="DISPLAY CONTROLLER">
        <div className="grid grid-cols-3 gap-4">
          <CardBtn className={"bg-[#1FD163] h-[70px]"}>Default</CardBtn>
          <CardBtn className={"bg-[#309898] h-[70px]"}>Inns. 1 Bat</CardBtn>
          <CardBtn className={"bg-[#FF9F00] h-[70px]"}>|1 ball</CardBtn>
          <CardBtn className={"bg-[#F05A7E] h-[70px]"}>Match Summary</CardBtn>
          <CardBtn className={"bg-[#226D6D] h-[70px]"}>Inns. 2 Bat</CardBtn>
          <CardBtn className={"bg-[#B26F00] h-[70px]"}>|2 ball</CardBtn>
          <CardBtn className={"bg-[#EA23A1] h-[70px]"}>B1</CardBtn>
          <CardBtn className={"bg-[#238AEA] h-[70px]"}>B2</CardBtn>
          <CardBtn className={"bg-[#EA2323] h-[70px]"}>Bowler</CardBtn>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <CardBtn className={"bg-[#1FD163] h-[70px]"}>Target</CardBtn>
          <CardBtn className={"bg-[#FFBC38] h-[70px]"}>Partnership</CardBtn>
          <CardBtn className={"bg-[#A18468] h-[70px]"}>FLw</CardBtn>
          <CardBtn className={"bg-[#A85BBD] h-[70px]"}>Teams Players</CardBtn>
        </div>
      </CardWrapper>

      <CardWrapper heading="Select Team Color">
        <div className="h-[310px] rounded-[20px] w-full p-6 grid grid-cols-2 bg-gradient-1 gap-6 justify-between place-content-center">
          <CardBtn className={"bg-optional px-6 py-4"}>Pick Color</CardBtn>
          <CardBtn className={"bg-optional px-6 py-4"}>Pick Color</CardBtn>
        </div>
        <Button className={"w-full"}>Save</Button>
      </CardWrapper>
    </div>
  );
};

export default Left;
