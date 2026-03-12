import { Play, Pause, RotateCcw } from "lucide-react";
import { useState, useEffect } from "react";

export default function TimerWidget() {

  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {

    let interval: ReturnType<typeof setInterval>;

    if (running) {
      interval = setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);

  }, [running]);

  const formatTime = () => {

    const hrs = Math.floor(time / 3600);
    const mins = Math.floor((time % 3600) / 60);
    const secs = time % 60;

    return `${hrs}:${mins}:${secs}`;
  };

  return (
    <div className="bg-green-600 text-white p-6 rounded-xl shadow flex flex-col items-center">

      <p className="text-sm">Time Tracker</p>

      <div className="text-3xl my-3">
        {formatTime()}
      </div>

      <div className="flex gap-4">

        <button onClick={() => setRunning(true)}>
          <Play />
        </button>

        <button onClick={() => setRunning(false)}>
          <Pause />
        </button>

        <button
          onClick={() => {
            setRunning(false);
            setTime(0);
          }}
        >
          <RotateCcw />
        </button>

      </div>

    </div>
  );
}