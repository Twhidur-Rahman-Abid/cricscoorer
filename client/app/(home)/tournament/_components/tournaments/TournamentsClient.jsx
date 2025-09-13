"use client";
import {
  GradientBtn,
  Input,
  ModalWithTitle,
} from "@/app/_components/index.mjs";
import { useRouter, useSearchParams } from "next/navigation";

export function TournamentForm({ editable }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const create = searchParams.get("create");

  if (!create) {
    return null;
  }
  return (
    <ModalWithTitle
      onClose={() => router.push("/tournament")}
      title={editable ? "Edit Tournament" : "Create Tournament"}
    >
      <form className="space-y-6 mt-6 mb-3">
        <Input label={"Tournament Name"} placeholder="T20 World Cup" />
        <Input label={"Location"} placeholder="Bangladesh Cricket Stadium" />
        <GradientBtn className={"w-full btn-glow"}>Save</GradientBtn>
      </form>
      <p className="text-xs text-[#949494] text-center">
        <span className="text-red-600">Note:</span> Your data will be available
        on this device only,
      </p>
    </ModalWithTitle>
  );
}
