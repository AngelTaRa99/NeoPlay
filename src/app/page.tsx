import CircularButton from "@/components/CircularButton";
import NeoButton from "@/components/NeoButton";
import Screen from "@/components/Screen";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-100 font-sans">
      <Screen />
      <div className="flex flex-row gap-5 mb-5">
        <NeoButton>E</NeoButton>
        <NeoButton>E</NeoButton>
        <NeoButton>E</NeoButton>
        <NeoButton>E</NeoButton>
      </div>
      <CircularButton />
    </div>
  );
}
