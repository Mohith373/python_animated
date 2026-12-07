import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, StepForward, Repeat, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function Module4Animations({ lessonId }) {
  switch (lessonId) {
    case 'for-loops':
      return <ForLoopAnimator />;
    case 'break-continue':
      return <BreakContinuePassLab />;
    case 'for-else-nested':
      return <NestedAndForElseLab />;
    case 'while-loops':
      return <WhileLoopSimulator />;
    default:
      return null;
  }
}

/* 1. For Loop & range() Iterator Pointer */
function ForLoopAnimator() {
  const [stopVal, setStopVal] = useState(5);
  const [stepVal, setStepVal] = useState(1);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const sequence = [];
  for (let i = 0; i < stopVal; i += stepVal) {
    sequence.push(i);
  }

  useEffect(() => {
    setCurrentIdx(0);
    setPlaying(false);
  }, [stopVal, stepVal]);

  useEffect(() => {
    if (!playing || sequence.length === 0) return;
    const timer = setInterval(() => {
      setCurrentIdx((prev) => {
        if (prev + 1 >= sequence.length) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 900);
    return () => clearInterval(timer);
  }, [playing, sequence.length]);

  const printedSoFar = sequence.slice(0, currentIdx + 1);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div>
            <label className="text-slate-400 block mb-1">stop ({stopVal})</label>
            <input type="range" min={3} max={8} value={stopVal} onChange={(e) => setStopVal(Number(e.target.value))} className="accent-indigo-500" />
          </div>
          <div>
            <label className="text-slate-400 block mb-1">step ({stepVal})</label>
            <div className="flex gap-1.5">
              {[1, 2, 3].map((s) => (
                <button
                  key={s}
                  onClick={() => setStepVal(s)}
                  className={`px-2.5 py-1 rounded font-mono cursor-pointer ${
                    stepVal === s ? 'bg-indigo-600 text-white font-bold' : 'bg-slate-900 text-slate-400'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (currentIdx >= sequence.length - 1) setCurrentIdx(0);
              setPlaying(!playing);
            }}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause' : 'Play Loop'}
          </button>
          <button
            onClick={() => {
              setPlaying(false);
              setCurrentIdx((prev) => (prev + 1) % sequence.length);
            }}
            className="flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs cursor-pointer"
          >
            <StepForward className="w-3.5 h-3.5" /> Step
          </button>
        </div>
      </div>

      {/* Sequence Pointer Boxes */}
      <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
        <div className="font-mono text-xs text-indigo-300">
          for i in range(0, {stopVal}, {stepVal}):
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          {sequence.map((val, idx) => {
            const isCurrent = idx === currentIdx;
            const isVisited = idx < currentIdx;
            return (
              <div key={val} className="flex flex-col items-center">
                <span className={`text-[10px] font-mono mb-1 h-4 ${isCurrent ? 'text-amber-400 font-bold' : 'text-transparent'}`}>
                  i = {val} ↓
                </span>
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center font-mono text-base font-bold border-2 transition-all ${
                    isCurrent
                      ? 'bg-indigo-600/30 border-amber-400 text-white scale-110 shadow-lg'
                      : isVisited
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                      : 'bg-slate-900 border-slate-800 text-slate-500'
                  }`}
                >
                  {val}
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-3 border-t border-slate-800 font-mono text-xs flex items-center justify-between">
          <span className="text-slate-400">Console Output:</span>
          <span className="text-emerald-400 font-bold">{printedSoFar.join('  ')}</span>
        </div>
      </div>
    </div>
  );
}

/* 2. Break, Continue, Pass Flow Controller */
function BreakContinuePassLab() {
  const [controlType, setControlType] = useState('continue');
  const [triggerNum, setTriggerNum] = useState(3);

  const items = [1, 2, 3, 4, 5];

  const getItemStatus = (num) => {
    if (controlType === 'break') {
      if (num < triggerNum) return { state: 'printed', label: 'Printed' };
      if (num === triggerNum) return { state: 'stopped', label: 'BREAK (Exit Loop)' };
      return { state: 'unreached', label: 'Never Reached' };
    }
    if (controlType === 'continue') {
      if (num === triggerNum) return { state: 'skipped', label: 'CONTINUE (Skipped)' };
      return { state: 'printed', label: 'Printed' };
    }
    // pass
    if (num === triggerNum) return { state: 'passed', label: 'PASS (No-op) + Printed' };
    return { state: 'printed', label: 'Printed' };
  };

  const outputs = items.filter((n) => {
    const status = getItemStatus(n).state;
    return status === 'printed' || status === 'passed';
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <div className="flex gap-2">
          {['continue', 'break', 'pass'].map((ctrl) => (
            <button
              key={ctrl}
              onClick={() => setControlType(ctrl)}
              className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold cursor-pointer transition ${
                controlType === ctrl ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              {ctrl}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-slate-400">Trigger when i ==</span>
          {[2, 3, 4].map((n) => (
            <button
              key={n}
              onClick={() => setTriggerNum(n)}
              className={`px-2.5 py-1 rounded cursor-pointer ${
                triggerNum === n ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-300'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      {/* Track Visualizer */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 font-mono text-xs">
        {items.map((num) => {
          const { state, label } = getItemStatus(num);
          const styles = {
            printed: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200',
            passed: 'bg-cyan-500/15 border-cyan-500/40 text-cyan-200',
            skipped: 'bg-amber-500/15 border-amber-400 text-amber-300',
            stopped: 'bg-rose-500/20 border-rose-500 text-rose-300',
            unreached: 'bg-slate-900/40 border-slate-800 text-slate-600 opacity-50',
          };

          return (
            <div key={num} className={`p-3.5 rounded-xl border text-center space-y-1.5 ${styles[state]}`}>
              <div className="text-base font-bold">i = {num}</div>
              <div className="text-[10px] leading-tight">{label}</div>
            </div>
          );
        })}
      </div>

      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs flex items-center justify-between">
        <span className="text-slate-400">
          Code: <code className="text-indigo-300">if i == {triggerNum}: {controlType}</code>
        </span>
        <span className="text-emerald-400 font-bold">Output: [{outputs.join(', ')}]</span>
      </div>
    </div>
  );
}

/* 3. Nested Loops 2D Grid & For-Else Search */
function NestedAndForElseLab() {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(4);
  const [activeCell, setActiveCell] = useState({ r: 0, c: 0 });
  const [searchTarget, setSearchTarget] = useState(7);

  const nums = [2, 4, 6, 8];
  const foundIndex = nums.indexOf(searchTarget);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {/* 2D Nested Loop Grid */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase text-indigo-400">Nested Loop Matrix (r, c)</span>
          <span className="font-mono text-xs text-amber-300">
            Active: ({activeCell.r}, {activeCell.c})
          </span>
        </div>

        <div className="space-y-1.5">
          {Array.from({ length: rows }).map((_, r) => (
            <div key={r} className="flex gap-1.5">
              {Array.from({ length: cols }).map((__, c) => {
                const isSelected = activeCell.r === r && activeCell.c === c;
                return (
                  <button
                    key={c}
                    onMouseEnter={() => setActiveCell({ r, c })}
                    onClick={() => setActiveCell({ r, c })}
                    className={`flex-1 py-2 rounded font-mono text-xs border cursor-pointer transition ${
                      isSelected
                        ? 'bg-indigo-600 border-indigo-300 text-white font-bold scale-105'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-600'
                    }`}
                  >
                    ({r},{c})
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        <div className="text-[11px] text-slate-400">
          Hover or click any cell: outer loop picks row <code className="text-indigo-300">r</code>, inner loop sweeps all columns <code className="text-indigo-300">c</code>.
        </div>
      </div>

      {/* For-Else Search Pattern */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between space-y-3">
        <div>
          <div className="text-xs font-bold uppercase text-emerald-400 mb-2">for ... else (No-Break Clause)</div>
          <div className="flex items-center gap-2 text-xs font-mono mb-3">
            <span className="text-slate-400">Search in [2, 4, 6, 8]:</span>
            {[4, 7].map((t) => (
              <button
                key={t}
                onClick={() => setSearchTarget(t)}
                className={`px-2.5 py-1 rounded cursor-pointer ${
                  searchTarget === t ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-900 text-slate-400'
                }`}
              >
                target = {t}
              </button>
            ))}
          </div>

          <pre className="bg-slate-900 p-3 rounded-lg font-mono text-[11px] text-slate-300 leading-relaxed">
{`for n in [2, 4, 6, 8]:
    if n == ${searchTarget}:
        print("Found!")
        break
else:
    print("Not found (no break)")`}
          </pre>
        </div>

        <div
          className={`p-3 rounded-lg border font-mono text-xs ${
            foundIndex !== -1
              ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
              : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
          }`}
        >
          {foundIndex !== -1
            ? 'Hit break at n = 4 → else block is SKIPPED!'
            : 'Loop finished without break → else block EXECUTED!'}
        </div>
      </div>
    </div>
  );
}

/* 4. While Loop Condition Simulator */
function WhileLoopSimulator() {
  const [count, setCount] = useState(3);
  const [logs, setLogs] = useState(['Initial: count = 3']);

  const stepWhile = () => {
    if (count > 0) {
      const next = count - 1;
      setLogs((prev) => [
        ...prev,
        `Check (${count} > 0) is True → print(${count}), then count becomes ${next}`,
      ]);
      setCount(next);
    } else {
      setLogs((prev) => [...prev, 'Check (0 > 0) is False → Loop Terminated!']);
    }
  };

  const resetWhile = () => {
    setCount(3);
    setLogs(['Initial: count = 3']);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <div className="font-mono text-sm">
          Current State: <span className="text-indigo-400 font-bold">count = {count}</span>{' '}
          <span className={`ml-2 text-xs px-2 py-0.5 rounded ${count > 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
            while count &gt; 0 → {count > 0 ? 'True' : 'False'}
          </span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={stepWhile}
            className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
          >
            Execute 1 Iteration
          </button>
          <button
            onClick={resetWhile}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-1.5 max-h-48 overflow-y-auto">
        {logs.map((entry, idx) => (
          <div key={idx} className={entry.includes('False') ? 'text-rose-400 font-bold' : 'text-slate-300'}>
            {idx + 1}. {entry}
          </div>
        ))}
      </div>
    </div>
  );
}