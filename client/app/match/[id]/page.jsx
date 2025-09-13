"use client";
import { GradientBtn } from "@/app/_components/index.mjs";
import useSocket from "@/app/_hook/useSocket.mjs";
import { socket } from "@/app/socket";
import { useParams, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import ScoreBoard from "../_components/ScoreBoard";

const MatchPage = () => {
  const searchParams = useSearchParams();

  // const matchId = searchParams.get("matchId");
  const { id: matchId } = useParams() || {};

  useEffect(() => socket.emit("join_match", decodeURIComponent(matchId)), []);
  const [six, setSix] = useState(false);

  console.log("MatchId:", decodeURIComponent(matchId));

  useEffect(() => {
    const handleSix = (data) => {
      console.log("🔥 Six event received:", data);
      setSix(true);

      // 3 সেকেন্ড পরে আবার false
      const timeoutId = setTimeout(() => setSix(false), 3000);

      // cleanup এর সময় clear করো
      return () => clearTimeout(timeoutId);
    };

    socket.on("get-six", handleSix);

    return () => {
      socket.off("get-six", handleSix);
    };
  }, [socket]);

  return (
    <div className="flex">
      <ScoreBoard />
    </div>
  );
};

export default MatchPage;
