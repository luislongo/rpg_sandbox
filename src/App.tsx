import { useEffect, useRef } from "react";
import { Orchestrator } from "./engine/Orchestrator";

function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const orchestrator = new Orchestrator(canvas);

    return () => {
      orchestrator.dispose();
    };
  }, [canvasRef]);

  return (
    <>
      <canvas id="three-canvas" className="w-screen h-screen" ref={canvasRef} />
    </>
  );
}

export default App;
