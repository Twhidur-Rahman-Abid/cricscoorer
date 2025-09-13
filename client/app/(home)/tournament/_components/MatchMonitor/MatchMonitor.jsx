"use client";
import React, { useEffect, useState } from "react";
import Heading from "../Heading";
import { Button, GradientBtn } from "@/app/_components/common/Button";
import Link from "next/link";
import inningImage from "@/public/icon/inning.svg";
import Image from "next/image";
import CardWrapper, { CardBtn } from "./Card";
import { BatIcon, PlayerProfileIcon } from "@/app/_components/Svg";
import Left from "./Left";
import { Input, Select } from "@/app/_components/index.mjs";
import useSocket from "@/app/_hook/useSocket.mjs";
import { useSearchParams } from "next/navigation";
import { socket } from "@/app/socket";

const MatchMonitor = () => {
  const searchParams = useSearchParams();
  const matchId = searchParams.get("matchId");
  const { isConnected, transport } = useSocket();

  useEffect(() => {
    socket.emit("join_match", matchId);
    return () => socket.off("join_match");
  }, []);

  // six
  return (
    <section className="pb-10">
      <div className="w-[95%] max-[200px] mx-auto">
        <Heading title="A vs B" backUrl="?tab=match">
          <Button className={"uppercase"}>Matches</Button>
          <Button className={"uppercase"}>details</Button>
          <Link href={"?tab=monitor&create=true"}>
            <GradientBtn className={"uppercase p-1.5 pr-5 md:p-1.5 md:pr-5"}>
              <Image src={inningImage} alt="inning btn image" />
              {/* <InningsIcon /> */}
              Add Match
            </GradientBtn>
          </Link>
        </Heading>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-full lg:col-span-8 w-full  ">
            <div className="grid grid-cols-12 gap-x-5 gap-y-8">
              <CardWrapper className="col-span-full md:col-span-5  ">
                <div className="flex justify-between items-center gap-5 text-[#1FD163] text-2xl font-bold">
                  <p className="flex gap-2.5 items-center">
                    <BatIcon />
                    Rohim
                  </p>
                  <p className="flex gap-1 items-end">
                    0 <span className="text-lg font-medium">0</span>
                  </p>
                </div>
                <div className="border border-stock" />
                <div className="flex justify-between items-center gap-5  text-2xl font-bold">
                  <p className="ml-[34px]">Rohim</p>
                  <p className="flex gap-1 items-end">
                    0 <span className="text-lg font-medium">0</span>
                  </p>
                </div>
              </CardWrapper>
              <CardWrapper className={"col-span-full md:col-span-3 "}>
                <p className="text-[#1FD163] text-2xl font-bold text-center">
                  0 - 0
                </p>
                <div className="border border-stock" />
                <p className="text-center">1/4 OVR</p>
              </CardWrapper>
              <CardWrapper className={"col-span-full md:col-span-4 "}>
                <p className="text-[#1FD163] text-2xl font-bold text-center">
                  0 - 0
                </p>
                <div className="border border-stock" />
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="size-[48px] rounded-full bg-[#D9D9D9]" />
                  <div className="size-[48px] rounded-full bg-[#D9D9D9]" />
                  <div className="size-[48px] rounded-full bg-[#D9D9D9]" />
                  <div className="size-[48px] rounded-full bg-[#D9D9D9]" />
                  <div className="size-[48px] rounded-full bg-[#D9D9D9]" />
                  <div className="size-[48px] rounded-full bg-[#D9D9D9]" />
                </div>
              </CardWrapper>

              <CardWrapper
                className={"col-span-full md:col-span-5"}
                heading="Add Player"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-[#C6D8FF] font-medium">
                      Add - Gulshan Player
                    </p>
                    <span className="py-1 px-2.5 bg-[#1FD16333] rounded-[4px] text-[#1FD163] leading-none">
                      0 Players
                    </span>
                  </div>
                  <div className="flex gap-4 items-stretch mt-3 w-full ">
                    <PlayerProfileIcon />
                    <Input className={"w-full h-full"} />
                    <Button
                      className={
                        "w-[67px] rounded-[14px] py-3 px-[22px] bg-[#1FD1631A] hover:bg-[#1FD1631A] border-[#1FD163] text-[#1FD163]"
                      }
                    >
                      Save
                    </Button>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-[#C6D8FF] font-medium">
                      Add - Gulshan Player
                    </p>
                    <span className="py-1 px-2.5 bg-stock rounded-[4px] text-c-blue-100 leading-none">
                      0 Players
                    </span>
                  </div>
                  <div className="flex gap-4 items-stretch mt-3  justify-between">
                    <Input className={"flex-1 min-w-full"} />
                    <Button
                      className={
                        "w-[67px] rounded-[14px] py-3 px-[22px] bg-stock hover:bg-stock border-none text-[#1FD163]"
                      }
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={24}
                        height={24}
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M12 4.5C12.4142 4.5 12.75 4.83579 12.75 5.25V18.75C12.75 19.1642 12.4142 19.5 12 19.5C11.5858 19.5 11.25 19.1642 11.25 18.75V5.25C11.25 4.83579 11.5858 4.5 12 4.5Z"
                          fill="#C6D8FF"
                        />
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M4.5 12C4.5 11.5858 4.83579 11.25 5.25 11.25H18.75C19.1642 11.25 19.5 11.5858 19.5 12C19.5 12.4142 19.1642 12.75 18.75 12.75H5.25C4.83579 12.75 4.5 12.4142 4.5 12Z"
                          fill="#C6D8FF"
                        />
                      </svg>
                    </Button>
                  </div>
                </div>
              </CardWrapper>

              <CardWrapper
                className={"col-span-full md:col-span-7"}
                heading="Controller"
              >
                <div className="flex  flex-wrap justify-between gap-y-8 gap-x-10 md:gap-x-30">
                  <button className="controllers-btn">0</button>
                  <button className="controllers-btn">1</button>
                  <button className="controllers-btn">2</button>
                  <button className="controllers-btn">3</button>
                  <button className="controllers-btn">4</button>
                  <button className="controllers-btn">5</button>
                  <button className="controllers-btn">6</button>
                  <button className="controllers-btn">1D</button>
                  <button className="controllers-btn">?</button>
                  <button className="controllers-btn">...</button>
                </div>
              </CardWrapper>

              <CardWrapper heading="Decision" className={"col-span-12"}>
                <div className="grid grid-cols-3 gap-4">
                  <CardBtn className={"bg-[#FFBC38]"}>Pending</CardBtn>
                  <CardBtn className={"bg-[#DE3730]"}>Out</CardBtn>
                  <CardBtn className={"bg-[#1FD163]"}>NOt out</CardBtn>
                </div>
              </CardWrapper>

              <CardWrapper className={"col-span-12"}>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 gap-y-8">
                  <CardBtn className={"bg-[#1FD163]"}>Swap Batter</CardBtn>
                  <CardBtn className={"bg-[#309898]"}>Retire Batter</CardBtn>
                  <CardBtn className={"bg-[#FF9F00]"}>Change Bowler</CardBtn>
                  <CardBtn className={"bg-[#F05A7E]"}>Score</CardBtn>

                  <CardBtn className={"bg-[#226D6D]"}>Striker</CardBtn>
                  <CardBtn className={"bg-[#B26F00]"}>Non Striker</CardBtn>
                  <CardBtn className={"bg-[#EA23A1]"}>Bowler</CardBtn>
                  <CardBtn className={"bg-[#238AEA]"}>Batting</CardBtn>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <CardBtn className={"bg-[#BE73FFCC]"}>Bowling</CardBtn>
                  <CardBtn className={"bg-[#A9F200CC]"}>Power Play+</CardBtn>
                </div>
              </CardWrapper>

              <CardWrapper className={"col-span-12"}>
                <div className="grid md:grid-cols-3 gap-8">
                  <div>
                    <Input
                      label={"Custom Text"}
                      placeholder="Custom Input (use for Split text to text line)"
                    />
                    <GradientBtn className="w-full mt-4">
                      Display Input
                    </GradientBtn>
                  </div>
                  <div>
                    <Select
                      placeholder="Select MOM Player"
                      label={"Select MOM Player"}
                    />
                    <GradientBtn className="w-full mt-4">
                      Display MOM
                    </GradientBtn>
                  </div>
                  <div>
                    <Select
                      placeholder="Tournament Stats Player"
                      label={"Select Player"}
                    />
                    <GradientBtn className="w-full mt-4">
                      Display Player Stats
                    </GradientBtn>
                  </div>
                </div>
              </CardWrapper>

              <CardWrapper
                heading="Extra Controller "
                className={"col-span-12"}
              >
                <div className="grid md:grid-cols-4 gap-8">
                  <div>
                    <Input
                      placeholder=""
                      label={
                        "Change Inning 1 Runs (+1 run will added to Target)"
                      }
                    />
                    <Button className={"bg-[#1FD163] w-full mt-4"}>Save</Button>
                  </div>
                  <div>
                    <Input placeholder="" label={"Change Inning 1 Wickets"} />
                    <Button className={"bg-[#1FD163] w-full mt-4"}>Save</Button>
                  </div>
                  <div>
                    <Input placeholder="" label={"Change Inning 2 Runs"} />
                    <Button className={"bg-[#1FD163] w-full mt-4"}>Save</Button>
                  </div>
                  <div>
                    <Input placeholder="" label={"Change Inning 2 Wickets"} />
                    <Button className={"bg-[#1FD163] w-full mt-4"}>Save</Button>
                  </div>
                </div>
              </CardWrapper>
            </div>
          </div>

          <Left />
        </div>
      </div>

      <Link href={`/match/${matchId}`}>
        <GradientBtn>Go Live</GradientBtn>
      </Link>
    </section>
  );
};

export default MatchMonitor;
