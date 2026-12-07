import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, ArrowRight, Terminal, Cpu, Box, CheckCircle2, Layers } from 'lucide-react';

export default function Module1Animations({ lessonId }) {
  switch (lessonId) {
    case 'intro':
    case 'roadmap':
      return <RoadmapAnimator />;
    case 'how-it-works':
      return <InterpreterPipeline />;
    case 'installing':
      return <InstallEnvironmentCheck />;
    case 'comments-print':
      return <PrintSandbox />;
    case 'variables':
      return <MemoryPointerVisualizer />;
    case 'user-input':
      return <InputPipelineAnimator />;
    default:
      return null;
  }
}

/* 1. Interactive Learning Roadmap */
function RoadmapAnimator() {
  const [activeStage, setActiveStage] = useState(0);
  const stages = [
    { name: 'Syntax & Memory', desc: 'Variables, types, and how Python stores references in memory.', badge: 'Foundation' },
    { name: 'Control & Logic', desc: 'Decision trees with if/elif/else, match-case, and boolean algebra.', badge: 'Logic' },
    { name: 'Iteration Engine', desc: 'Automating repetition using for/while loops and loop controls.', badge: 'Flow' },
    { name: 'Data Structures', desc: 'Organizing data using Lists, Tuples, Sets, and Hash Dictionaries.', badge: 'Structures' },
    { name: 'Modular Functions', desc: 'Reusable, clean code blocks with call stacks and return values.', badge: 'Architecture' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {stages.map((s, idx) => (
          <React.Fragment key={s.name}>
            <button
              onClick={() => setActiveStage(idx)}
              className={`px-4 py-3 rounded-xl border text-left transition-all cursor-pointer flex-1 min-w-[140px] ${
                activeStage === idx
                  ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg shadow-indigo-500/10 scale-[1.02]'
                  : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:border-slate-500'
              }`}
            >
              <span className="text-[10px] uppercase tracking-wider text-indigo-400 font-bold">{s.badge}</span>
              <div className="font-semibold text-sm mt-0.5">{idx + 1}. {s.name}</div>
            </button>
            {idx < stages.length - 1 && <ArrowRight className="w-4 h-4 text-slate-600 hidden md:block shrink-0" />}
          </React.Fragment>
        ))}
      </div>

      <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-700/80 flex items-center justify-between">
        <div>
          <h4 className="text-indigo-400 font-semibold text-sm">Stage {activeStage + 1}: {stages[activeStage].name}</h4>
          <p className="text-slate-300 text-sm mt-1">{stages[activeStage].desc}</p>
        </div>
        <button
          onClick={() => setActiveStage((prev) => (prev + 1) % stages.length)}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg transition cursor-pointer shrink-0"
        >
          Next Stage →
        </button>
      </div>
    </div>
  );
}

/* 2. How Python Works: Source -> Bytecode -> PVM */
function InterpreterPipeline() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const steps = [
    {
      title: '1. Source Code (.py)',
      detail: 'Human-readable Python instructions written by you.',
      artifact: 'x = 10\ny = 20\nprint(x + y)',
      color: 'border-emerald-500 bg-emerald-500/10 text-emerald-300',
    },
    {
      title: '2. Compiler → Bytecode (.pyc)',
      detail: 'Python compiles source code into low-level platform-independent bytecode.',
      artifact: 'LOAD_CONST 10\nLOAD_CONST 20\nBINARY_ADD\nCALL print',
      color: 'border-amber-500 bg-amber-500/10 text-amber-300',
    },
    {
      title: '3. Python Virtual Machine (PVM)',
      detail: 'The PVM runtime loop executes bytecode instructions line-by-line on your CPU.',
      artifact: 'CPU Register: 10 + 20\nMemory Alloc: int(30)',
      color: 'border-indigo-500 bg-indigo-500/10 text-indigo-300',
    },
    {
      title: '4. Standard Output',
      detail: 'Result is flushed to the console.',
      artifact: '>>> 30',
      color: 'border-cyan-500 bg-cyan-500/10 text-cyan-300',
    },
  ];

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % steps.length);
    }, 1600);
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setPlaying(!playing)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
        >
          {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {playing ? 'Pause Pipeline' : 'Animate Execution'}
        </button>
        <button
          onClick={() => { setPlaying(false); setStep((s) => (s + 1) % steps.length); }}
          className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium cursor-pointer"
        >
          Step Forward
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {steps.map((s, i) => (
          <div
            key={s.title}
            onClick={() => { setPlaying(false); setStep(i); }}
            className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
              step === i ? `${s.color} scale-[1.03] shadow-lg` : 'border-slate-800 bg-slate-900/50 opacity-55'
            }`}
          >
            <div className="text-xs font-bold mb-2">{s.title}</div>
            <pre className="text-[11px] font-mono bg-slate-950/80 p-2.5 rounded-lg overflow-x-auto">{s.artifact}</pre>
            <p className="text-xs text-slate-300 mt-2.5 leading-relaxed">{s.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 3. Installing Python Environment Visualizer */
function InstallEnvironmentCheck() {
  const [os, setOs] = useState('windows');
  const [checkedPath, setCheckedPath] = useState(true);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-700">
          {['windows', 'mac', 'linux'].map((platform) => (
            <button
              key={platform}
              onClick={() => setOs(platform)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold capitalize cursor-pointer ${
                os === platform ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {platform}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={checkedPath}
            onChange={(e) => setCheckedPath(e.target.checked)}
            className="accent-indigo-500 w-4 h-4"
          />
          Add Python to System PATH
        </label>
      </div>

      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-2">
        <div className="flex items-center gap-2 text-slate-400">
          <Terminal className="w-4 h-4 text-indigo-400" />
          <span>{os === 'windows' ? 'PowerShell' : 'zsh / bash'}</span>
        </div>
        <div className="text-emerald-400">$ {os === 'windows' ? 'python --version' : 'python3 --version'}</div>
        {checkedPath ? (
          <div className="text-slate-200">
            Python 3.13.0 <span className="text-emerald-400 ml-2">✓ Ready in PATH</span>
          </div>
        ) : (
          <div className="text-rose-400">
            Error: &apos;python&apos; is not recognized as an internal or external command. (Enable PATH!)
          </div>
        )}
      </div>
    </div>
  );
}

/* 4. Comments & print() Live Sandbox */
function PrintSandbox() {
  const [arg1, setArg1] = useState('Python');
  const [arg2, setArg2] = useState('Rocks');
  const [sep, setSep] = useState(' - ');
  const [end, setEnd] = useState('!');
  const [showComment, setShowComment] = useState(true);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="space-y-3 bg-slate-900/70 p-4 rounded-xl border border-slate-800">
        <div className="text-xs font-semibold text-indigo-400 uppercase">Interactive Parameters</div>
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div>
            <label className="text-slate-400 block mb-1">Argument 1</label>
            <input value={arg1} onChange={(e) => setArg1(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-white" />
          </div>
          <div>
            <label className="text-slate-400 block mb-1">Argument 2</label>
            <input value={arg2} onChange={(e) => setArg2(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-white" />
          </div>
          <div>
            <label className="text-slate-400 block mb-1">sep= (Separator)</label>
            <input value={sep} onChange={(e) => setSep(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-amber-300 font-mono" />
          </div>
          <div>
            <label className="text-slate-400 block mb-1">end= (Line Ending)</label>
            <input value={end} onChange={(e) => setEnd(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-cyan-300 font-mono" />
          </div>
        </div>
        <label className="flex items-center gap-2 text-xs text-slate-300 pt-1 cursor-pointer">
          <input type="checkbox" checked={showComment} onChange={(e) => setShowComment(e.target.checked)} className="accent-indigo-500" />
          Show ignored inline comment (# ...)
        </label>
      </div>

      <div className="flex flex-col justify-between bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs">
        <div>
          <div className="text-slate-500 mb-2">Generated Python Call:</div>
          <div className="text-slate-200 leading-relaxed">
            print(<span className="text-emerald-400">&quot;{arg1}&quot;</span>, <span className="text-emerald-400">&quot;{arg2}&quot;</span>, sep=<span className="text-amber-300">&quot;{sep}&quot;</span>, end=<span className="text-cyan-300">&quot;{end}&quot;</span>)
            {showComment && <span className="text-slate-500 italic">  # Ignored by Python</span>}
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-slate-800">
          <div className="text-slate-500 mb-1">Console Output:</div>
          <div className="text-base text-white bg-slate-900 px-3 py-2 rounded-lg border border-indigo-500/30">
            {arg1}<span className="text-amber-400">{sep}</span>{arg2}<span className="text-cyan-400">{end}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 5. Variables & Memory Reference Visualizer */
function MemoryPointerVisualizer() {
  const [step, setStep] = useState(0);

  const states = [
    {
      code: 'x = 10',
      desc: 'Python creates an integer object 10 at address 0x7f01 and binds label "x" to it.',
      labels: [{ name: 'x', target: 'obj1' }],
      objects: [{ id: 'obj1', val: '10', type: 'int', addr: '0x7f01', active: true }],
    },
    {
      code: 'y = x',
      desc: 'Python does NOT copy 10. Label "y" points to the exact same object (0x7f01).',
      labels: [
        { name: 'x', target: 'obj1' },
        { name: 'y', target: 'obj1' },
      ],
      objects: [{ id: 'obj1', val: '10', type: 'int', addr: '0x7f01', active: true }],
    },
    {
      code: 'x = 25',
      desc: 'Integers are immutable! A new object 25 is created at 0x7f09 and "x" rebinds to it. "y" still points to 10.',
      labels: [
        { name: 'x', target: 'obj2' },
        { name: 'y', target: 'obj1' },
      ],
      objects: [
        { id: 'obj1', val: '10', type: 'int', addr: '0x7f01', active: true },
        { id: 'obj2', val: '25', type: 'int', addr: '0x7f09', active: true },
      ],
    },
  ];

  const current = states[step];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex gap-2">
          {states.map((s, idx) => (
            <button
              key={s.code}
              onClick={() => setStep(idx)}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs cursor-pointer transition ${
                step === idx ? 'bg-indigo-600 text-white font-semibold' : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              Step {idx + 1}: {s.code}
            </button>
          ))}
        </div>
        <button onClick={() => setStep(0)} className="text-xs text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer">
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-5 rounded-xl bg-slate-950 border border-slate-800">
        {/* Stack / Variable Names */}
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-400">Namespace (Labels)</div>
          {current.labels.map((lbl) => (
            <div key={lbl.name} className="flex items-center justify-between p-3 rounded-lg bg-slate-900 border border-slate-700">
              <span className="font-mono font-bold text-indigo-300 text-sm">{lbl.name}</span>
              <span className="text-xs font-mono text-slate-400 flex items-center gap-2">
                points to <ArrowRight className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400 font-semibold">{lbl.target === 'obj1' ? '0x7f01' : '0x7f09'}</span>
              </span>
            </div>
          ))}
        </div>

        {/* Heap / Objects */}
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">Heap Memory (Objects)</div>
          {current.objects.map((obj) => (
            <div key={obj.id} className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/40 flex items-center justify-between transition-all">
              <div>
                <span className="text-[10px] font-mono text-emerald-400 block">{obj.addr} • {obj.type}</span>
                <span className="font-mono text-lg font-bold text-white">{obj.val}</span>
              </div>
              <Box className="w-6 h-6 text-emerald-400/70" />
            </div>
          ))}
        </div>
      </div>

      <div className="p-3.5 rounded-lg bg-indigo-950/30 border border-indigo-500/30 text-xs text-indigo-200">
        {current.desc}
      </div>
    </div>
  );
}

/* 6. User input() & Type Casting Pipeline */
function InputPipelineAnimator() {
  const [rawInput, setRawInput] = useState('21');
  const [castType, setCastType] = useState('int');

  const isNumeric = !isNaN(Number(rawInput)) && rawInput.trim() !== '';

  const getConverted = () => {
    if (castType === 'str') return `"${rawInput}"`;
    if (castType === 'int') return isNumeric ? parseInt(rawInput, 10) : 'ValueError: invalid literal for int()';
    if (castType === 'float') return isNumeric ? parseFloat(rawInput).toFixed(1) : 'ValueError: could not convert to float';
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4">
        <div>
          <label className="text-xs text-slate-400 block mb-1">Simulated Keyboard Input</label>
          <input
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-sm font-mono text-white"
            placeholder="Type anything..."
          />
        </div>
        <div>
          <label className="text-xs text-slate-400 block mb-1">Target Type Wrapper</label>
          <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-700">
            {['str', 'int', 'float'].map((t) => (
              <button
                key={t}
                onClick={() => setCastType(t)}
                className={`px-3 py-1 rounded text-xs font-mono cursor-pointer ${
                  castType === t ? 'bg-indigo-600 text-white' : 'text-slate-400'
                }`}
              >
                {t}()
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs">
        <div className="p-3 rounded-lg bg-slate-900 border border-slate-700">
          <div className="text-slate-400 mb-1">1. input() always returns str:</div>
          <div className="text-amber-300 text-sm">&quot;{rawInput}&quot; <span className="text-[10px] text-slate-500">(&lt;class &apos;str&apos;&gt;)</span></div>
        </div>
        <div className="p-3 rounded-lg bg-slate-900 border border-indigo-500/40 text-center">
          <div className="text-indigo-400 mb-1">2. Type Conversion:</div>
          <div className="text-white text-sm">{castType}(&quot;{rawInput}&quot;)</div>
        </div>
        <div className="p-3 rounded-lg bg-slate-900 border border-emerald-500/40">
          <div className="text-slate-400 mb-1">3. Stored Value:</div>
          <div className={`text-sm ${String(getConverted()).startsWith('ValueError') ? 'text-rose-400' : 'text-emerald-400'}`}>
            {getConverted()}
          </div>
        </div>
      </div>
    </div>
  );
}