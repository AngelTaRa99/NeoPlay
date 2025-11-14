"use client"
import { ChevronDown, ChevronRight, ChevronLeft, ChevronUp, Play  } from "@deemlol/next-icons";

export default function CircularButton() {
    return (
        <div>
            <div className="flex flex-col items-center justify-center h-50 w-50 rounded-full shadow-[0.625rem_0.625rem_0.65rem_0_rgb(225,226,228),-0.5rem_-0.5rem_275rem_0_rgb(255,255,255)] ">
                <div >
                    <button className="px-4 py-2 h-12 place-items-center text-gray-500 rounded-full transition  active:shadow-inner">
                        <ChevronUp size={20} />
                    </button>
                </div>
                <div>
                    <button className="px-4 py-2 h-12 place-items-center  text-gray-500  rounded-full transition active:shadow-inner">
                        <ChevronLeft size={20} />
                    </button>
                    <button className="px-4 py-2 w-15 h-15 place-items-center text-gray-500  rounded-full transition border-gray-300 border active:shadow-inner m-3">
                        <Play size={20} />
                    </button>
                    <button className="px-4 py-2 h-12 place-items-center  text-gray-500  rounded-full transition  active:shadow-inner">
                        <ChevronRight size={20} />
                    </button>
                </div>
                <div>
                    <button className="px-4 py-2 h-12 place-items-center text-gray-500  rounded-full transition active:shadow-inner">
                        <ChevronDown size={20} />
                    </button>
                </div>

            </div>
        </div>
    );
}