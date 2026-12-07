import React, { useState } from 'react';
import { Plus, Trash2, ArrowUpDown, Filter, Layers, RotateCcw, ArrowRight, Sparkles } from 'lucide-react';

export default function Module5Animations({ lessonId }) {
  switch (lessonId) {
    case 'lists-overview':
      return <ListsMemoryOverview />;
    case 'creating-accessing':
      return <MatrixAccessVisualizer />;
    case 'unpacking-analyzing':
      return <UnpackingAnalyzingLab />;
    case 'add-remove-update':
      return <ListMutationSandbox />;
    case 'sorting-combining':
      return <SortingCombiningLab />;
    case 'lambda-comprehension':
      return <ComprehensionConveyor />;
    default:
      return null;
  }
}

/* 1. Lists Overview: Dynamic Reference Array */
function ListsMemoryOverview() {
  const [selectedIdx, setSelectedIdx] = useState(1);

  const items = [
    { val: '10', type: 'int', addr: '0x3a01' },
    { val: '"Python"', type: 'str', addr: '0x3a48' },
    { val: '3.14', type: 'float', addr: '0x3a92' },
    { val: 'True', type: 'bool', addr: '0x3ad0' },
  ];

  return (
    <div className="space-y-5">
      <div className="text-xs text-slate-400">
        A Python <code className="text-indigo-300">list</code> is an ordered, mutable container holding pointers to objects of <strong>any data type</strong>. Click any slot:
      </div>

      <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
        <div className="flex flex-wrap justify-center gap-3">
          {items.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedIdx(idx)}
              className={`p-3.5 rounded-xl border-2 min-w-[110px] text-center transition cursor-pointer ${
                selectedIdx === idx
                  ? 'bg-indigo-600/25 border-indigo-400 scale-105 shadow-lg shadow-indigo-500/15'
                  : 'bg-slate-900 border-slate-800 hover:border-slate-600'
              }`}
            >
              <div className="text-[10px] font-mono text-indigo-400">Index [{idx}]</div>
              <div className="font-mono text-sm font-bold text-white my-1">{item.val}</div>
              <div className="text-[10px] font-mono text-slate-500">{item.type}</div>
            </button>
          ))}
        </div>

        <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs flex flex-wrap items-center justify-between gap-2">
          <span className="text-slate-300">
            mixed_list[{selectedIdx}] → <strong className="text-emerald-400">{items[selectedIdx].val}</strong>
          </span>
          <span className="text-slate-400">
            Pointer: <span className="text-amber-300">{items[selectedIdx].addr}</span> • Negative Index:{' '}
            <span className="text-rose-400">[{selectedIdx - items.length}]</span>
          </span>
        </div>
      </div>
    </div>
  );
}

/* 2. Creating & Accessing Nested 2D Lists */
function MatrixAccessVisualizer() {
  const matrix = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90],
  ];
  const [row, setRow] = useState(1);
  const [col, setCol] = useState(2);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <div className="flex items-center gap-4 text-xs font-mono">
          <div>
            <span className="text-slate-400 mr-2">Row [i]:</span>
            {[0, 1, 2].map((r) => (
              <button
                key={r}
                onClick={() => setRow(r)}
                className={`px-2.5 py-1 rounded mr-1 cursor-pointer ${
                  row === r ? 'bg-indigo-600 text-white font-bold' : 'bg-slate-900 text-slate-400'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <div>
            <span className="text-slate-400 mr-2">Col [j]:</span>
            {[0, 1, 2].map((c) => (
              <button
                key={c}
                onClick={() => setCol(c)}
                className={`px-2.5 py-1 rounded mr-1 cursor-pointer ${
                  col === c ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-900 text-slate-400'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="font-mono text-sm">
          <span className="text-indigo-300 font-bold">matrix[{row}][{col}]</span> ={' '}
          <span className="text-emerald-400 font-bold text-base">{matrix[row][col]}</span>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 max-w-md mx-auto">
        {matrix.map((rVals, rIdx) => (
          <div
            key={rIdx}
            className={`flex items-center gap-2 p-2 rounded-lg border transition ${
              rIdx === row ? 'border-indigo-500/60 bg-indigo-500/10' : 'border-transparent'
            }`}
          >
            <span className="text-[11px] font-mono text-indigo-400 w-14">Row {rIdx}:</span>
            <div className="grid grid-cols-3 gap-2 flex-1">
              {rVals.map((val, cIdx) => {
                const isTarget = rIdx === row && cIdx === col;
                return (
                  <button
                    key={cIdx}
                    onClick={() => { setRow(rIdx); setCol(cIdx); }}
                    className={`py-2.5 rounded-lg font-mono text-sm font-bold border cursor-pointer transition ${
                      isTarget
                        ? 'bg-emerald-500 text-slate-950 border-emerald-300 scale-105 shadow-lg'
                        : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    {val}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 3. Unpacking (*rest) & Built-in Analyzing */
function UnpackingAnalyzingLab() {
  const [nums, setNums] = useState([10, 25, 40, 15, 60]);

  const first = nums[0];
  const middle = nums.slice(1, nums.length - 1);
  const last = nums[nums.length - 1];

  const total = nums.reduce((a, b) => a + b, 0);
  const minVal = Math.min(...nums);
  const maxVal = Math.max(...nums);

  const randomize = () => {
    setNums(Array.from({ length: 5 }, () => Math.floor(Math.random() * 85) + 10));
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between bg-slate-950 p-4 rounded-xl border border-slate-800">
        <div className="font-mono text-xs text-slate-300">
          scores = <span className="text-white font-bold">[{nums.join(', ')}]</span>
        </div>
        <button
          onClick={randomize}
          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Shuffle Values
        </button>
      </div>

      {/* Starred Unpacking */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
        <div className="font-mono text-xs text-indigo-400">
          first, *middle, last = scores
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
          <div className="p-3 rounded-lg bg-indigo-950/40 border border-indigo-500/40">
            <div className="text-indigo-300 mb-1">first</div>
            <div className="text-white text-base font-bold">{first}</div>
          </div>
          <div className="p-3 rounded-lg bg-amber-950/30 border border-amber-500/40">
            <div className="text-amber-300 mb-1">*middle (packed list)</div>
            <div className="text-white text-base font-bold">[{middle.join(', ')}]</div>
          </div>
          <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/40">
            <div className="text-emerald-300 mb-1">last</div>
            <div className="text-white text-base font-bold">{last}</div>
          </div>
        </div>
      </div>

      {/* Built-in Analyzers */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">len(scores)</div>
          <div className="text-white font-bold text-sm mt-1">{nums.length}</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">min(scores)</div>
          <div className="text-cyan-400 font-bold text-sm mt-1">{minVal}</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">max(scores)</div>
          <div className="text-emerald-400 font-bold text-sm mt-1">{maxVal}</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">sum(scores)</div>
          <div className="text-amber-400 font-bold text-sm mt-1">{total}</div>
        </div>
      </div>
    </div>
  );
}

/* 4. Add, Remove & Update Mutations */
function ListMutationSandbox() {
  const [list, setList] = useState(['A', 'B', 'C']);
  const [newVal, setNewVal] = useState('X');
  const [insertIdx, setInsertIdx] = useState(1);
  const [lastOp, setLastOp] = useState('Initial list: ["A", "B", "C"]');

  const handleAppend = () => {
    if (list.length >= 7) return;
    setList([...list, newVal]);
    setLastOp(`list.append("${newVal}") → Added to end (O(1) fast)`);
  };

  const handleInsert = () => {
    if (list.length >= 7) return;
    const idx = Math.max(0, Math.min(list.length, insertIdx));
    const copy = [...list];
    copy.splice(idx, 0, newVal);
    setList(copy);
    setLastOp(`list.insert(${idx}, "${newVal}") → Shifted elements right`);
  };

  const handlePop = () => {
    if (list.length === 0) return;
    const popped = list[list.length - 1];
    setList(list.slice(0, -1));
    setLastOp(`list.pop() → Removed & returned "${popped}"`);
  };

  const handleReset = () => {
    setList(['A', 'B', 'C']);
    setLastOp('Reset to ["A", "B", "C"]');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
        <input
          maxLength={4}
          value={newVal}
          onChange={(e) => setNewVal(e.target.value || 'X')}
          className="w-16 bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 font-mono text-white"
          placeholder="Item"
        />
        <button onClick={handleAppend} className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-semibold cursor-pointer">
          .append(&quot;{newVal}&quot;)
        </button>
        <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-700">
          <span className="text-slate-400 pl-2 font-mono">idx:</span>
          <input
            type="number"
            min={0}
            max={list.length}
            value={insertIdx}
            onChange={(e) => setInsertIdx(Number(e.target.value))}
            className="w-12 bg-slate-950 rounded px-1.5 py-0.5 font-mono text-white"
          />
          <button onClick={handleInsert} className="px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-500 text-white font-mono font-semibold cursor-pointer">
            .insert()
          </button>
        </div>
        <button onClick={handlePop} className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-mono font-semibold cursor-pointer">
          .pop()
        </button>
        <button onClick={handleReset} className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-300 cursor-pointer ml-auto">
          Reset
        </button>
      </div>

      {/* Live Array Slots */}
      <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 flex flex-wrap justify-center gap-3 min-h-[110px] items-center">
        {list.length === 0 ? (
          <span className="text-xs font-mono text-slate-500">[] (Empty List)</span>
        ) : (
          list.map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex flex-col items-center">
              <span className="text-[10px] font-mono text-indigo-400 mb-1">[{idx}]</span>
              <div className="w-14 h-14 rounded-xl bg-slate-900 border-2 border-indigo-500/50 flex items-center justify-center font-mono text-base font-bold text-white shadow">
                &quot;{item}&quot;
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-3 rounded-lg bg-indigo-950/30 border border-indigo-500/30 font-mono text-xs text-indigo-200">
        {lastOp}
      </div>
    </div>
  );
}

/* 5. Sorting & Combining Lists */
function SortingCombiningLab() {
  const [rawNums, setRawNums] = useState([42, 12, 89, 5, 27]);
  const [reverse, setReverse] = useState(false);

  const sortedCopy = [...rawNums].sort((a, b) => (reverse ? b - a : a - b));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <div className="font-mono text-xs text-slate-300">
          Original list <code className="text-amber-300">nums</code>: [{rawNums.join(', ')}]
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setReverse(!reverse)}
            className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowUpDown className="w-3.5 h-3.5" /> reverse={reverse ? 'True' : 'False'}
          </button>
          <button
            onClick={() => setRawNums(Array.from({ length: 5 }, () => Math.floor(Math.random() * 90) + 5))}
            className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs cursor-pointer"
          >
            New Numbers
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="text-amber-400 font-bold">sorted(nums, reverse={reverse ? 'True' : 'False'})</div>
          <div className="text-slate-400">Returns a NEW sorted list; original stays untouched:</div>
          <div className="p-2.5 rounded bg-slate-950 text-emerald-400 font-bold text-sm">
            [{sortedCopy.join(', ')}]
          </div>
          <div className="text-[11px] text-slate-500">Original nums: [{rawNums.join(', ')}]</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="text-cyan-400 font-bold">Combining: + vs .extend()</div>
          <div className="p-2.5 rounded bg-slate-950 text-slate-200 space-y-1">
            <div>[1, 2] + [3, 4] → <span className="text-emerald-400">[1, 2, 3, 4]</span> (New list)</div>
            <div>a.extend([3, 4]) → <span className="text-indigo-300">Mutates a in-place</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 6. Lambda & List Comprehension Conveyor Belt */
function ComprehensionConveyor() {
  const [filterMode, setFilterMode] = useState('even');
  const [transformMode, setTransformMode] = useState('square');

  const source = [1, 2, 3, 4, 5, 6];

  const passesFilter = (x) => {
    if (filterMode === 'all') return true;
    if (filterMode === 'even') return x % 2 === 0;
    return x > 3;
  };

  const applyTransform = (x) => {
    if (transformMode === 'square') return x * x;
    if (transformMode === 'double') return x * 2;
    return x + 10;
  };

  const filterExpr = filterMode === 'all' ? '' : filterMode === 'even' ? ' if x % 2 == 0' : ' if x > 3';
  const transformExpr = transformMode === 'square' ? 'x ** 2' : transformMode === 'double' ? 'x * 2' : 'x + 10';

  const result = source.filter(passesFilter).map(applyTransform);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
        <div>
          <span className="text-slate-400 block mb-1">1. Filter Condition (if ...):</span>
          <div className="flex gap-1.5 font-mono">
            {[
              { id: 'all', label: 'No filter' },
              { id: 'even', label: 'x % 2 == 0' },
              { id: 'gt3', label: 'x > 3' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilterMode(f.id)}
                className={`px-2.5 py-1 rounded cursor-pointer ${
                  filterMode === f.id ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="text-slate-400 block mb-1">2. Output Expression:</span>
          <div className="flex gap-1.5 font-mono">
            {[
              { id: 'square', label: 'x ** 2' },
              { id: 'double', label: 'x * 2' },
              { id: 'plus10', label: 'x + 10' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTransformMode(t.id)}
                className={`px-2.5 py-1 rounded cursor-pointer ${
                  transformMode === t.id ? 'bg-indigo-600 text-white font-bold' : 'bg-slate-900 text-slate-400'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Conveyor Belt Pipeline */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs">
        <div className="text-indigo-300 font-bold text-sm">
          [{transformExpr} for x in [1, 2, 3, 4, 5, 6]{filterExpr}]
        </div>

        <div className="grid grid-cols-6 gap-2 pt-2">
          {source.map((x) => {
            const kept = passesFilter(x);
            return (
              <div
                key={x}
                className={`p-2.5 rounded-xl border text-center space-y-1.5 transition ${
                  kept
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-white'
                    : 'bg-slate-900/40 border-slate-800 text-slate-600 opacity-50'
                }`}
              >
                <div className="text-slate-400">in: {x}</div>
                <div className={`text-[10px] font-bold ${kept ? 'text-amber-300' : 'text-rose-400'}`}>
                  {kept ? 'PASS' : 'DROP'}
                </div>
                <div className="font-bold text-sm text-emerald-400">
                  {kept ? applyTransform(x) : '—'}
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-3 border-t border-slate-800 flex justify-between items-center">
          <span className="text-slate-400">Resulting List:</span>
          <span className="text-emerald-400 font-bold text-sm">[{result.join(', ')}]</span>
        </div>
      </div>
    </div>
  );
}