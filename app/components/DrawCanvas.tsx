"use client";

import { useState, useRef } from "react";
import { ReactSketchCanvas, ReactSketchCanvasRef } from "react-sketch-canvas";

export function DrawingCanvas() {
    const canvasRef = useRef<ReactSketchCanvasRef>(null);

    const [isLoading, setIsLoading] = useState(false);
    const [prediction, setPrediction] = useState("");

    const handlePredict = async () => {
        setIsLoading(true);
        setPrediction("");

        await new Promise((resolve) => setTimeout(resolve, 1500));
        const mockChars = ["A", "7", "G", "Z", "0"];
        const randomPrediction = mockChars[Math.floor(Math.random() * mockChars.length)];
        setPrediction(randomPrediction);

        setIsLoading(false);
    };

    const handleClear = () => {
        canvasRef.current?.clearCanvas();
        setPrediction("");
    };

    const getImageData = async () => {
        if (!canvasRef.current) return;

        const imageData = await canvasRef.current.exportImage("png");
        return imageData;
    };

    return (
        <div className="grid grid-cols-1 w-[300px] items-center gap-6">

            <ReactSketchCanvas
                ref={canvasRef}
                width="300px"
                height="300px"
                strokeWidth={12}
                strokeColor="black"
                className="rounded-sm border-[5px] border-orange-400"
            />

            <div className="flex justify-around gap-4">
                <button onClick={handleClear} className="rounded-sm font-mono bg-white px-4 py-2 text-sm font-bold text-gray-800 transition hover:bg-gray-300">
                    Clear
                </button>
                <button
                    onClick={handlePredict} disabled={isLoading}
                    className="rounded-sm bg-orange-400 px-4 py-2 font-mono text-sm font-bold text-white transition hover:bg-orange-500 disabled:opacity-50"
                >
                    {isLoading ? "Thinking" : "Predict"}
                </button>
            </div>

            {prediction && !isLoading && (
                <div className="mt-4">
                    <p className="text-lg font-sans text-center">I think you drew a :&nbsp;
                        <span className="font-bold font-mono text-lg text-blue-600">{prediction}</span>
                    </p>
                </div>
            )}
        </div>
    );
}