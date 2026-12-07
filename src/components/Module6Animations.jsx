import React, { useState } from 'react';
import { Lock, Unlock, Hash, KeyRound, Plus, Trash2, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function Module6Animations({ lessonId }) {
  switch (lessonId) {
    case 'tuples':
      return <TupleImmutabilityLab />;
    case 'sets':
      return <SetDeduplicationVennLab />;
    case 'dictionaries':
      return <DictionaryHashLab />;
    default:
      return null;
  }
}

/* 1. Tuples: Immutability Lock & Tuple Unpacking */
function TupleImmutabilityLab() {
  const [coords] = useState([17.6868, 83.2185]);
  const [errorMsg, setErrorMsg] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const attemptMutation = (op) => {
    setErrorMsg(`TypeError: 'tuple' object does not support ${op}`);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <div className="flex items-center gap-2 font-mono text-xs text-amber-300">
          <Lock className="w-4 h-4 text-amber-400" />
          <span>coords = (17.6868, 83.2185)  # Fixed &amp; Hashable</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => attemptMutation('item assignment (coords[0] = 20.0)')}
            className="px-3 py-1.5 rounded-lg bg-rose-600/20 border border-rose-500/40 text-rose-300 font-mono text-xs hover:bg-rose-600/30 cursor-pointer"
          >
            Try coords[0] = 20.0
          </button>
          <button
            onClick={() => attemptMutation('method .append()')}
            className="px-3 py-1.5 rounded-lg bg-rose-600/20 border border-rose-500/40 text-rose-300 font-mono text-xs hover:bg-rose-600/30 cursor-pointer"
          >
            Try .append()
          </button>
        </div>
      </div>

      {/* Sealed Tuple Slots */}
      <div className="p-5 rounded-xl bg-slate-950 border border-amber-500/30 space-y-4">
        <div className="flex justify-center gap-4">
          {coords.map((val, idx) => (
            <button
              key={idx}
              onClick={() => { setSelectedIndex(idx); setErrorMsg(''); }}
              className={`p-4 rounded-xl border-2 min-w-[140px] text-center transition cursor-pointer relative ${
                selectedIndex === idx
                  ? 'bg-amber-500/15 border-amber-400 scale-105'
                  : 'bg-slate-900 border-slate-800 hover:border-slate-600'
              }`}
            >
              <Lock className="w-3.5 h-3.5 text-amber-400 absolute top-2.5 right-2.5" />
              <div className="text-[10px] font-mono text-slate-400">Index [{idx}]</div>
              <div className="font-mono text-base font-bold text-white mt-1">{val}</div>
              <div className="text-[10px] font-mono text-amber-300 mt-0.5">
                {idx === 0 ? 'lat' : 'lon'}
              </div>
            </button>
          ))}
        </div>

        <div className="p-3 rounded-lg bg-slate-900 font-mono text-xs flex justify-between items-center">
          <span className="text-slate-300">
            Unpacking: <code className="text-emerald-400">lat, lon = coords</code> → lat = {coords[0]}, lon = {coords[1]}
          </span>
          <span className="text-slate-400">Read coords[{selectedIndex}] → {coords[selectedIndex]}</span>
        </div>
      </div>

      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-rose-950/40 border border-rose-500/50 text-rose-300 font-mono text-xs flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}
    </div>
  );
}

/* 2. Sets: Deduplication & Set Math Operations */
function SetDeduplicationVennLab() {
  const [setA, setSetA] = useState(['python', 'ai', 'ml']);
  const [setB] = useState(['ml', 'react', 'docker']);
  const [inputTag, setInputTag] = useState('python');
  const [lastStatus, setLastStatus] = useState('Sets automatically drop duplicate hashes!');
  const [op, setOp] = useState('union');

  const addTag = () => {
    const clean = inputTag.trim().toLowerCase();
    if (!clean) return;
    if (setA.includes(clean)) {
      setLastStatus(`Ignored "${clean}" — hash already exists in set A (O(1) lookup)!`);
    } else {
      setSetA([...setA, clean]);
      setLastStatus(`Added "${clean}" to set A.`);
    }
    setInputTag('');
  };

  const computeSetOp = () => {
    if (op === 'union') return Array.from(new Set([...setA, ...setB]));
    if (op === 'intersection') return setA.filter((x) => setB.includes(x));
    return setA.filter((x) => !setB.includes(x)); // difference A - B
  };

  const opSymbol = op === 'union' ? 'A | B (Union)' : op === 'intersection' ? 'A & B (Intersection)' : 'A - B (Difference)';

  return (
    <div className="space-y-5">
      {/* Add Item with Duplicate Check */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
        <div className="flex items-center gap-2">
          <input
            value={inputTag}
            onChange={(e) => setInputTag(e.target.value)}
            placeholder="Try 'python' or 'sql'"
            className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 font-mono text-white"
          />
          <button
            onClick={addTag}
            className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-mono font-semibold cursor-pointer"
          >
            A.add()
          </button>
        </div>
        <span className="font-mono text-amber-300">{lastStatus}</span>
      </div>

      {/* Set A vs Set B Buckets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        <div className="p-4 rounded-xl bg-slate-950 border border-indigo-500/40">
          <div className="text-indigo-400 font-bold mb-2">Set A (Unique Hash Buckets)</div>
          <div className="flex flex-wrap gap-2">
            {setA.map((item) => (
              <span key={item} className="px-2.5 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-indigo-200">
                &quot;{item}&quot;
              </span>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/40">
          <div className="text-emerald-400 font-bold mb-2">Set B (Fixed Reference Set)</div>
          <div className="flex flex-wrap gap-2">
            {setB.map((item) => (
              <span key={item} className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-200">
                &quot;{item}&quot;
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Set Algebra Selector */}
      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3 font-mono text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-slate-400">Set Math Operation:</span>
          <div className="flex gap-1.5">
            {['union', 'intersection', 'difference'].map((m) => (
              <button
                key={m}
                onClick={() => setOp(m)}
                className={`px-3 py-1 rounded capitalize cursor-pointer ${
                  op === m ? 'bg-indigo-600 text-white font-bold' : 'bg-slate-950 text-slate-400'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="p-3 rounded-lg bg-slate-950 flex justify-between items-center">
          <span className="text-indigo-300 font-bold">{opSymbol}</span>
          <span className="text-emerald-400 font-bold">
            {'{' + computeSetOp().map((v) => `"${v}"`).join(', ') + '}'}
          </span>
        </div>
      </div>
    </div>
  );
}

/* 3. Dictionaries: Key -> Hash -> Value Lookup */
function DictionaryHashLab() {
  const [student, setStudent] = useState({
    name: '"Mohith"',
    branch: '"CSM"',
    year: '3',
  });
  const [lookupKey, setLookupKey] = useState('branch');
  const [newKey, setNewKey] = useState('cgpa');
  const [newVal, setNewVal] = useState('9.2');

  const upsertPair = () => {
    const k = newKey.trim();
    if (!k) return;
    setStudent((prev) => ({ ...prev, [k]: newVal }));
    setLookupKey(k);
  };

  const simpleHash = (str) => {
    let h = 0;
    for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 899 + 100;
    return `0x${h.toString(16)}`;
  };

  const keyExists = Object.prototype.hasOwnProperty.call(student, lookupKey);

  return (
    <div className="space-y-5">
      {/* Add / Update Key-Value */}
      <div className="flex flex-wrap items-center gap-2 bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono">
        <span className="text-slate-400">student[</span>
        <input
          value={newKey}
          onChange={(e) => setNewKey(e.target.value)}
          className="w-24 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-amber-300"
          placeholder="key"
        />
        <span className="text-slate-400">] =</span>
        <input
          value={newVal}
          onChange={(e) => setNewVal(e.target.value)}
          className="w-24 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-emerald-300"
          placeholder="value"
        />
        <button
          onClick={upsertPair}
          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold cursor-pointer"
        >
          Insert / Update
        </button>
      </div>

      {/* Hash Table Rows */}
      <div className="space-y-2 font-mono text-xs">
        {Object.entries(student).map(([k, v]) => {
          const active = lookupKey === k;
          return (
            <div
              key={k}
              onClick={() => setLookupKey(k)}
              className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                active
                  ? 'bg-indigo-600/20 border-indigo-400 text-white'
                  : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center gap-2">
                <KeyRound className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-amber-300 font-bold">&quot;{k}&quot;</span>
              </div>
              <span className="text-[11px] text-slate-500">hash(&quot;{k}&quot;) → {simpleHash(k)}</span>
              <span className="text-emerald-400 font-bold">{v}</span>
            </div>
          );
        })}
      </div>

      {/* Safe .get() Lookup Readout */}
      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-slate-400">student.get(&quot;{lookupKey}&quot;, &quot;N/A&quot;) → </span>
          <span className="text-emerald-400 font-bold text-sm">
            {keyExists ? student[lookupKey] : '"N/A"'}
          </span>
        </div>
        <span className="text-[11px] text-indigo-300">O(1) Instant Hash Lookup</span>
      </div>
    </div>
  );
}