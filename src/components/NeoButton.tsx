"use client"
interface NeoButtonProps {
  className?: string;
  onClick?: () => void;
}
export default function NeoButton({ children, className = "", onClick }: React.PropsWithChildren<NeoButtonProps>) {
  return (
    <button 
    onClick={onClick}
    className="px-4 py-2 text-black shadow-[0.625rem_0.625rem_0.875rem_0_rgb(225,226,228),-0.5rem_-0.5rem_1.125rem_0_rgb(255,255,255)] active:shadow-inner rounded-2xl transition duration-1000">
      {children || "Neo Button"}
    </button>
  );
}