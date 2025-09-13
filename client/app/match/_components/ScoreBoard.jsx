import React from "react";
import plag1 from "@/public/demo/plag1.png";
import scoreboardpng from "@/public/demo/scoreboard-png.png";
import { cn } from "@/app/_utils/cn.mjs";

const ScoreBoard = () => {
  return (
    <div className="absolute bottom-10 left-0 px-8 mx-auto flex items-center max-w-[1300px]">
      <img src={plag1} />
      <img src={scoreboardpng} />
      <div>
        <div className="flex items-end leading-none">
          <span className="font-bold text-xl mr-[.2vw]">de KOCK</span>
          <span className="font-bold text-xl ml-[.8vw]">101</span>
          <span className="font-bold text-lg ml-[.3vw]">60</span>
        </div>
        <div className="flex items-end leading-none">
          <span className="font-bold text-xl mr-[.2vw]">de KOCK</span>
          <span className="font-bold text-xl ml-[.8vw]">101</span>
          <span className="font-bold text-lg ml-[.3vw]">60</span>
        </div>
      </div>

      <div className="bg-[#320075] text-white py-1 px-4">
        <div className="flex items-center">
          <span>AUS V SA</span>
          <p className="bg-[#fa00a0] ">154 - 1</p>
          <span>0.1 Overs</span>
        </div>
        <p>MATCH 10 OF 45 - LUCKNOW - 0 V</p>
      </div>

      <div>
        <div className="flex items-end leading-none ">
          <span className="text-[32px] font-bold uppercase">Starc</span>
          <span className="text-3xl font-bold">0-1</span>
          <span className="text-2xl">-0.3</span>
        </div>
        <div className="flex gap-4 text-white">
          <Ball value={1} />

          <Ball value={"wd"} />

          <Ball value={3} />

          <Ball value={4} />

          <Ball value={5} />

          <Ball value={6} />
        </div>
      </div>
    </div>
  );
};

export default ScoreBoard;

function Ball({ className, value }) {
  return (
    <div
      className={cn(
        "size-6 rounded-full bg-[#320075] grid place-items-center",
        className,
        {
          "bg-[#FD02A3]": value == 4,
          "bg-[#4293F0]": value == 6,
        }
      )}
    >
      <span className="text-sm font-bold text-center">{value}</span>
    </div>
  );
}
