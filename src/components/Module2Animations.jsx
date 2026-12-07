import React, { useState } from 'react';
import { Dices, Scissors, Sparkles, Search, Calculator, ArrowRight, RotateCcw } from 'lucide-react';

export default function Module2Animations({ lessonId }) {
  switch (lessonId) {
    case 'data-types':
      return <DataTypesInspector />;
    case 'string-basics':
      return <StringTransformAnimator />;
    case 'indexing-slicing':
      return <IndexingSlicingVisualizer />;
    case 'search-case':
      return <SearchValidationLab />;
    case 'int-float-math':
      return <MathDivisionVisualizer />;
    case 'rounding-random':
      return <RoundingRandomLab />;
    default:
      return null;
  }
}

/* 1. Python Data Types Inspector */
function DataTypesInspector() {
  const [raw, setRaw] = useState('42');

  const presets = [
    { label: '42', desc: 'Whole number without decimal' },
    { label: '3.14159', desc: 'Floating-point decimal number' },
    { label: '"Python"', desc: 'Sequence of characters inside quotes' },
    { label: 'True', desc: 'Logical binary truth value' },
    { label: 'None', desc: 'Represents absence of a value' },
  ];

  const detectType = (val) => {
    const trimmed = val.trim();
    if (trimmed === 'True' || trimmed === 'False') return { type: 'bool', bytes: '28 bytes', mutable: 'Immutable', color: 'text-amber-400 border-amber-500/40 bg-amber-500/10' };
    if (trimmed === 'None') return { type: 'NoneType', bytes: '16 bytes', mutable: 'Immutable', color: 'text-slate-400 border-slate-500/40 bg-slate-500/10' };
    if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
      return { type: 'str', bytes: `${49 + trimmed.length - 2} bytes`, mutable: 'Immutable', color: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10' };
    }
    if (!isNaN(Number(trimmed)) && trimmed !== '') {
      if (trimmed.includes('.')) return { type: 'float', bytes: '24 bytes', mutable: 'Immutable', color: 'text-cyan-400 border-cyan-500/40 bg-cyan-500/10' };
      return { type: 'int', bytes: '28 bytes', mutable: 'Immutable', color: 'text-indigo-400 border-indigo-500/40 bg-indigo-500/10' };
    }
    return { type: 'str (unquoted text)', bytes: '—', mutable: 'Immutable', color: 'text-rose-400 border-rose-500/40 bg-rose-500/10' };
  };

  const info = detectType(raw);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {presets.map((p) => (
          <button
            key={p.label}
            onClick={() => setRaw(p.label)}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs border cursor-pointer transition ${
              raw === p.label ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
          <label className="text-xs text-slate-400 block mb-2">Type a Python literal value:</label>
          <input
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 font-mono text-sm text-white focus:outline-none focus:border-indigo-500"
          />
          <div className="mt-2 font-mono text-xs text-slate-500">
            &gt;&gt;&gt; type({raw || '""'})
          </div>
        </div>

        <div className={`p-5 rounded-xl border transition-all ${info.color}`}>
          <div className="text-xs uppercase tracking-wider font-bold opacity-80">Detected Object Header</div>
          <div className="text-2xl font-mono font-bold mt-1">&lt;class &apos;{info.type}&apos;&gt;</div>
          <div className="flex gap-4 mt-3 text-xs font-mono opacity-90">
            <span>Memory: {info.bytes}</span>
            <span>•</span>
            <span>State: {info.mutable}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. String Basics & Method Chaining Pipeline */
function StringTransformAnimator() {
  const [inputStr, setInputStr] = useState('   hello python world   ');
  const [useStrip, setUseStrip] = useState(true);
  const [caseMode, setCaseMode] = useState('title');
  const [replaceWord, setReplaceWord] = useState(true);

  let step1 = useStrip ? inputStr.trim() : inputStr;
  let step2 = step1;
  if (caseMode === 'upper') step2 = step1.toUpperCase();
  if (caseMode === 'lower') step2 = step1.toLowerCase();
  if (caseMode === 'title') step2 = step1.replace(/\b\w/g, (c) => c.toUpperCase());
  let step3 = replaceWord ? step2.replace(/python/i, 'Visual Python') : step2;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <div>
          <label className="text-xs text-slate-400 block mb-1">Original Raw String (with spaces)</label>
          <input
            value={inputStr}
            onChange={(e) => setInputStr(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 font-mono text-xs text-amber-300"
          />
        </div>
        <div className="flex flex-wrap items-end gap-2">
          <button
            onClick={() => setUseStrip(!useStrip)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono border cursor-pointer ${
              useStrip ? 'bg-indigo-600/30 border-indigo-500 text-indigo-200' : 'bg-slate-900 border-slate-700 text-slate-400'
            }`}
          >
            .strip()
          </button>
          {['none', 'title', 'upper', 'lower'].map((mode) => (
            <button
              key={mode}
              onClick={() => setCaseMode(mode)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono border cursor-pointer ${
                caseMode === mode ? 'bg-emerald-600/30 border-emerald-500 text-emerald-200' : 'bg-slate-900 border-slate-700 text-slate-400'
              }`}
            >
              {mode === 'none' ? 'no case' : `.${mode}()`}
            </button>
          ))}
          <button
            onClick={() => setReplaceWord(!replaceWord)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono border cursor-pointer ${
              replaceWord ? 'bg-cyan-600/30 border-cyan-500 text-cyan-200' : 'bg-slate-900 border-slate-700 text-slate-400'
            }`}
          >
            .replace()
          </button>
        </div>
      </div>

      {/* Pipeline Stages */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center font-mono text-xs">
        <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400 mb-1">1. After .strip()</div>
          <div className="text-white bg-slate-950 p-2 rounded truncate">&quot;{step1}&quot;</div>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400 mb-1">2. After Case Transform</div>
          <div className="text-emerald-300 bg-slate-950 p-2 rounded truncate">&quot;{step2}&quot;</div>
        </div>
        <div className="p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-500/40">
          <div className="text-indigo-300 mb-1">3. Final New String</div>
          <div className="text-white font-bold bg-slate-950 p-2 rounded truncate">&quot;{step3}&quot;</div>
        </div>
      </div>
    </div>
  );
}

/* 3. Interactive Indexing & Slicing [start:stop:step] */
function IndexingSlicingVisualizer() {
  const [word, setWord] = useState('PYTHON');
  const [start, setStart] = useState(1);
  const [stop, setStop] = useState(5);
  const [step, setStep] = useState(1);

  const chars = word.split('');
  const len = chars.length;

  // Compute selected indices in Python slice style
  const selectedIndices = [];
  if (step !== 0 && len > 0) {
    if (step > 0) {
      const s = Math.max(0, start < 0 ? len + start : start);
      const e = Math.min(len, stop < 0 ? len + stop : stop);
      for (let i = s; i < e; i += step) selectedIndices.push(i);
    } else {
      const s = Math.min(len - 1, start < 0 ? len + start : start);
      const e = Math.max(-1, stop < 0 ? len + stop : stop);
      for (let i = s; i > e; i += step) selectedIndices.push(i);
    }
  }

  const slicedResult = selectedIndices.map((idx) => chars[idx]).join('');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-4">
        <div>
          <label className="text-xs text-slate-400 block mb-1">Target String</label>
          <input
            maxLength={10}
            value={word}
            onChange={(e) => setWord(e.target.value || 'PYTHON')}
            className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 font-mono text-sm text-white w-36"
          />
        </div>
        <div>
          <label className="text-xs text-slate-400 block mb-1">start ({start})</label>
          <input type="range" min={-len} max={len} value={start} onChange={(e) => setStart(Number(e.target.value))} className="accent-indigo-500" />
        </div>
        <div>
          <label className="text-xs text-slate-400 block mb-1">stop ({stop})</label>
          <input type="range" min={-len} max={len} value={stop} onChange={(e) => setStop(Number(e.target.value))} className="accent-emerald-500" />
        </div>
        <div>
          <label className="text-xs text-slate-400 block mb-1">step ({step === 0 ? 1 : step})</label>
          <input
            type="range"
            min={-2}
            max={3}
            value={step}
            onChange={(e) => setStep(Number(e.target.value) === 0 ? 1 : Number(e.target.value))}
            className="accent-amber-500"
          />
        </div>
      </div>

      {/* Character Index Boxes */}
      <div className="overflow-x-auto pb-2">
        <div className="inline-flex gap-2 min-w-full justify-center py-4 px-2 bg-slate-950 rounded-xl border border-slate-800">
          {chars.map((ch, idx) => {
            const isSelected = selectedIndices.includes(idx);
            const orderNum = selectedIndices.indexOf(idx);
            return (
              <div key={idx} className="flex flex-col items-center">
                <span className="text-[11px] font-mono text-indigo-400 mb-1">+{idx}</span>
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center font-mono text-lg font-bold border-2 transition-all duration-200 relative ${
                    isSelected
                      ? 'bg-indigo-600/30 border-indigo-400 text-white scale-110 shadow-lg shadow-indigo-500/20'
                      : 'bg-slate-900 border-slate-800 text-slate-500'
                  }`}
                >
                  {ch}
                  {isSelected && (
                    <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-emerald-500 text-slate-950 text-[10px] flex items-center justify-center font-bold">
                      {orderNum + 1}
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-mono text-rose-400 mt-1">{idx - len}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Result Readout */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-sm">
        <div>
          <span className="text-slate-400">Expression: </span>
          <span className="text-indigo-300 font-bold">
            word[{start}:{stop}:{step}]
          </span>
        </div>
        <div>
          <span className="text-slate-400">Output: </span>
          <span className="text-emerald-400 font-bold text-base">&quot;{slicedResult}&quot;</span>
        </div>
      </div>
    </div>
  );
}

/* 4. Search, Validation & Case Conversion Lab */
function SearchValidationLab() {
  const [text, setText] = useState('Python313');
  const [query, setQuery] = useState('313');

  const foundIdx = text.indexOf(query);

  const checks = [
    { label: '.isalpha()', pass: /^[a-zA-Z]+$/.test(text) },
    { label: '.isdigit()', pass: /^[0-9]+$/.test(text) },
    { label: '.isalnum()', pass: /^[a-zA-Z0-9]+$/.test(text) },
    { label: '.startswith("Py")', pass: text.startsWith('Py') },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-400 block mb-1">Test String</label>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 font-mono text-sm text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-400 block mb-1">.find(substring)</label>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 font-mono text-sm text-amber-300"
          />
        </div>
      </div>

      {/* Character match highlight */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs flex items-center justify-between">
        <div>
          <span className="text-slate-400">text.find(&quot;{query}&quot;) → </span>
          <span className={`font-bold text-sm ${foundIdx !== -1 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {foundIdx} {foundIdx === -1 ? '(Not found)' : `(Matched at index ${foundIdx})`}
          </span>
        </div>
      </div>

      {/* Boolean Validation Badges */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {checks.map((c) => (
          <div
            key={c.label}
            className={`p-3 rounded-xl border font-mono text-xs flex flex-col justify-between ${
              c.pass ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300' : 'bg-slate-900 border-slate-800 text-slate-500'
            }`}
          >
            <span>{c.label}</span>
            <span className="font-bold text-sm mt-1">{c.pass ? 'True' : 'False'}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 5. Integer, Float, Floor Division (//) & Modulo (%) Visualizer */
function MathDivisionVisualizer() {
  const [dividend, setDividend] = useState(17);
  const [divisor, setDivisor] = useState(5);

  const exact = (dividend / divisor).toFixed(2);
  const quotient = Math.floor(dividend / divisor);
  const remainder = dividend % divisor;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <div>
          <label className="text-xs text-slate-400 flex justify-between mb-1">
            <span>Dividend (Items):</span>
            <span className="text-white font-mono font-bold">{dividend}</span>
          </label>
          <input type="range" min={1} max={30} value={dividend} onChange={(e) => setDividend(Number(e.target.value))} className="w-full accent-indigo-500" />
        </div>
        <div>
          <label className="text-xs text-slate-400 flex justify-between mb-1">
            <span>Divisor (Group Size):</span>
            <span className="text-white font-mono font-bold">{divisor}</span>
          </label>
          <input type="range" min={2} max={10} value={divisor} onChange={(e) => setDivisor(Number(e.target.value))} className="w-full accent-emerald-500" />
        </div>
      </div>

      {/* Visual Grouping Blocks */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
        <div className="text-xs text-slate-400">Visualizing {dividend} items packed into groups of {divisor}:</div>
        <div className="flex flex-wrap gap-3">
          {Array.from({ length: quotient }).map((_, gIdx) => (
            <div key={gIdx} className="p-2 rounded-lg bg-indigo-500/15 border border-indigo-500/40 flex gap-1">
              {Array.from({ length: divisor }).map((__, dotIdx) => (
                <span key={dotIdx} className="w-3 h-3 rounded-full bg-indigo-400 inline-block" />
              ))}
            </div>
          ))}
          {remainder > 0 && (
            <div className="p-2 rounded-lg bg-amber-500/15 border border-amber-500/40 flex gap-1 items-center">
              {Array.from({ length: remainder }).map((_, rIdx) => (
                <span key={rIdx} className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
              ))}
              <span className="text-[10px] font-mono text-amber-300 ml-1">leftover</span>
            </div>
          )}
        </div>
      </div>

      {/* Operator Comparison */}
      <div className="grid grid-cols-3 gap-3 font-mono text-xs">
        <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">True Division (/)</div>
          <div className="text-cyan-300 text-base font-bold mt-1">{dividend} / {divisor} = {exact}</div>
        </div>
        <div className="p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-500/40">
          <div className="text-indigo-300">Floor Division (//)</div>
          <div className="text-white text-base font-bold mt-1">{dividend} // {divisor} = {quotient}</div>
        </div>
        <div className="p-3.5 rounded-xl bg-amber-950/30 border border-amber-500/40">
          <div className="text-amber-300">Modulo Remainder (%)</div>
          <div className="text-white text-base font-bold mt-1">{dividend} % {divisor} = {remainder}</div>
        </div>
      </div>
    </div>
  );
}

/* 6. Rounding & Random Simulator */
function RoundingRandomLab() {
  const [val, setVal] = useState(3.6482);
  const [digits, setDigits] = useState(2);
  const [diceRoll, setDiceRoll] = useState(6);
  const [history, setHistory] = useState([6]);

  const rollDice = () => {
    const next = Math.floor(Math.random() * 6) + 1;
    setDiceRoll(next);
    setHistory((prev) => [next, ...prev].slice(0, 8));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {/* Rounding Visualizer */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
        <div className="text-xs font-bold uppercase text-indigo-400">round(number, ndigits)</div>
        <div className="space-y-2 text-xs">
          <label className="text-slate-400 flex justify-between">
            <span>Float Value:</span>
            <span className="font-mono text-white">{val}</span>
          </label>
          <input type="range" min={1.0} max={9.9999} step={0.0137} value={val} onChange={(e) => setVal(Number(e.target.value))} className="w-full accent-indigo-500" />
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400">Precision:</span>
          {[0, 1, 2, 3].map((d) => (
            <button
              key={d}
              onClick={() => setDigits(d)}
              className={`px-2.5 py-1 rounded font-mono cursor-pointer ${
                digits === d ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <div className="p-3 rounded-lg bg-slate-900 font-mono text-xs flex justify-between items-center">
          <span className="text-slate-300">round({val.toFixed(4)}, {digits})</span>
          <span className="text-emerald-400 font-bold text-base">{val.toFixed(digits)}</span>
        </div>
      </div>

      {/* Random Module Simulator */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase text-emerald-400">random.randint(1, 6)</span>
          <button
            onClick={rollDice}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer"
          >
            <Dices className="w-4 h-4" /> Roll Die
          </button>
        </div>

        <div className="flex items-center justify-center py-3">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center font-mono text-3xl font-bold text-white shadow-lg">
            {diceRoll}
          </div>
        </div>

        <div className="text-xs font-mono text-slate-400">
          Recent rolls: <span className="text-slate-200">[{history.join(', ')}]</span>
        </div>
      </div>
    </div>
  );
}