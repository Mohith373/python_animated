import React, { useState } from 'react';
import { GitBranch, ShieldCheck, ShieldAlert, ArrowRight, Check, X, Layers } from 'lucide-react';

export default function Module3Animations({ lessonId }) {
  switch (lessonId) {
    case 'booleans':
      return <BooleanTruthLab />;
    case 'comparison-logical':
      return <ComparisonLogicalGates />;
    case 'membership-identity':
      return <MembershipIdentityVisualizer />;
    case 'if-else':
      return <IfElifElseFlow />;
    case 'nested-conditions':
      return <NestedSecurityTree />;
    case 'inline-match':
      return <InlineAndMatchLab />;
    default:
      return null;
  }
}

/* 1. Boolean Values (Truthy vs Falsy) */
function BooleanTruthLab() {
  const candidates = [
    { expr: '1', truthy: true, reason: 'Non-zero integer' },
    { expr: '0', truthy: false, reason: 'Zero is always Falsy' },
    { expr: '-5', truthy: true, reason: 'Negative non-zero numbers are Truthy' },
    { expr: '""', truthy: false, reason: 'Empty string has length 0' },
    { expr: '"False"', truthy: true, reason: 'Non-empty string (even the word "False"!)' },
    { expr: '[]', truthy: false, reason: 'Empty list is Falsy' },
    { expr: '[0]', truthy: true, reason: 'List with 1 element is Truthy' },
    { expr: 'None', truthy: false, reason: 'None always evaluates to False' },
  ];

  const [selected, setSelected] = useState(candidates[4]);

  return (
    <div className="space-y-5">
      <div className="text-xs text-slate-400">Click any Python value to evaluate <code className="text-indigo-300">bool(value)</code>:</div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {candidates.map((item) => (
          <button
            key={item.expr}
            onClick={() => setSelected(item)}
            className={`p-3 rounded-xl font-mono text-sm border text-center transition cursor-pointer ${
              selected.expr === item.expr
                ? 'bg-indigo-600/25 border-indigo-400 text-white scale-[1.03]'
                : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600'
            }`}
          >
            {item.expr}
          </button>
        ))}
      </div>

      <div
        className={`p-5 rounded-xl border flex flex-wrap items-center justify-between gap-4 transition-all ${
          selected.truthy
            ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
            : 'bg-rose-950/30 border-rose-500/40 text-rose-200'
        }`}
      >
        <div>
          <div className="font-mono text-xs opacity-80">bool({selected.expr})</div>
          <div className="text-2xl font-mono font-bold mt-0.5">
            {selected.truthy ? 'True (Truthy)' : 'False (Falsy)'}
          </div>
        </div>
        <div className="text-xs bg-slate-950/80 px-3.5 py-2 rounded-lg border border-slate-800 text-slate-200">
          Why: {selected.reason}
        </div>
      </div>
    </div>
  );
}

/* 2. Comparison & Logical Operators */
function ComparisonLogicalGates() {
  const [age, setAge] = useState(20);
  const [hasTicket, setHasTicket] = useState(true);
  const [operator, setOperator] = useState('and');

  const condA = age >= 18;
  const condB = hasTicket;

  const finalResult =
    operator === 'and' ? condA && condB : operator === 'or' ? condA || condB : !condA;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <div>
          <label className="text-xs text-slate-400 flex justify-between mb-1">
            <span>age =</span>
            <span className="font-mono text-white font-bold">{age}</span>
          </label>
          <input type="range" min={12} max={30} value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-full accent-indigo-500" />
          <div className="text-[11px] font-mono text-slate-400 mt-1">age &gt;= 18 → <span className={condA ? 'text-emerald-400' : 'text-rose-400'}>{String(condA)}</span></div>
        </div>

        <div>
          <label className="text-xs text-slate-400 block mb-2">has_ticket =</label>
          <button
            onClick={() => setHasTicket(!hasTicket)}
            className={`w-full py-1.5 rounded-lg font-mono text-xs font-bold border cursor-pointer ${
              hasTicket ? 'bg-emerald-600/20 border-emerald-500 text-emerald-300' : 'bg-rose-600/20 border-rose-500 text-rose-300'
            }`}
          >
            {hasTicket ? 'True' : 'False'} (Click to toggle)
          </button>
        </div>

        <div>
          <label className="text-xs text-slate-400 block mb-2">Logical Gate</label>
          <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-700">
            {['and', 'or', 'not'].map((op) => (
              <button
                key={op}
                onClick={() => setOperator(op)}
                className={`flex-1 py-1 rounded text-xs font-mono font-bold cursor-pointer ${
                  operator === op ? 'bg-indigo-600 text-white' : 'text-slate-400'
                }`}
              >
                {op}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Gate Flow */}
      <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-around gap-4 font-mono text-xs">
        <div className={`px-4 py-3 rounded-lg border ${condA ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300' : 'border-rose-500/50 bg-rose-500/10 text-rose-300'}`}>
          age &gt;= 18 : <strong>{condA ? 'True' : 'False'}</strong>
        </div>

        <div className="px-3 py-1.5 rounded-full bg-indigo-600 text-white font-bold uppercase">
          {operator}
        </div>

        {operator !== 'not' && (
          <div className={`px-4 py-3 rounded-lg border ${condB ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300' : 'border-rose-500/50 bg-rose-500/10 text-rose-300'}`}>
            has_ticket : <strong>{condB ? 'True' : 'False'}</strong>
          </div>
        )}

        <ArrowRight className="w-5 h-5 text-slate-500" />

        <div className={`px-5 py-3 rounded-xl border-2 text-sm font-bold ${finalResult ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300' : 'border-rose-400 bg-rose-500/20 text-rose-300'}`}>
          Result: {finalResult ? 'True' : 'False'}
        </div>
      </div>
    </div>
  );
}

/* 3. Membership (in) & Identity (is vs ==) */
function MembershipIdentityVisualizer() {
  const [aliasMode, setAliasMode] = useState(false);
  const [searchItem, setSearchItem] = useState(20);

  const listItems = [10, 20, 30];
  const isMember = listItems.includes(Number(searchItem));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <div className="flex gap-2">
          <button
            onClick={() => setAliasMode(false)}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs cursor-pointer ${
              !aliasMode ? 'bg-indigo-600 text-white font-semibold' : 'bg-slate-900 text-slate-400'
            }`}
          >
            b = [10, 20, 30] (Separate Copy)
          </button>
          <button
            onClick={() => setAliasMode(true)}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs cursor-pointer ${
              aliasMode ? 'bg-indigo-600 text-white font-semibold' : 'bg-slate-900 text-slate-400'
            }`}
          >
            b = a (Same Reference)
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-slate-400">Check item in a:</span>
          {[10, 20, 99].map((num) => (
            <button
              key={num}
              onClick={() => setSearchItem(num)}
              className={`px-2.5 py-1 rounded cursor-pointer ${
                searchItem === num ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      {/* Memory Diagram */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs">
        <div className="p-3.5 rounded-lg bg-slate-900 border border-indigo-500/40">
          <div className="text-indigo-400 font-bold mb-1">a → Memory Address 0x104A</div>
          <div className="text-white text-sm">[10, 20, 30]</div>
        </div>
        <div className={`p-3.5 rounded-lg bg-slate-900 border ${aliasMode ? 'border-indigo-500/40' : 'border-amber-500/40'}`}>
          <div className={`${aliasMode ? 'text-indigo-400' : 'text-amber-400'} font-bold mb-1`}>
            b → Memory Address {aliasMode ? '0x104A (Same!)' : '0x208B (New Object!)'}
          </div>
          <div className="text-white text-sm">[10, 20, 30]</div>
        </div>
      </div>

      {/* Operator Outcomes */}
      <div className="grid grid-cols-3 gap-3 font-mono text-xs">
        <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/40">
          <div className="text-slate-400">a == b (Value Equal)</div>
          <div className="text-emerald-400 font-bold text-base mt-1">True</div>
        </div>
        <div className={`p-3.5 rounded-xl border ${aliasMode ? 'bg-emerald-950/30 border-emerald-500/40' : 'bg-rose-950/30 border-rose-500/40'}`}>
          <div className="text-slate-400">a is b (Same Object)</div>
          <div className={`font-bold text-base mt-1 ${aliasMode ? 'text-emerald-400' : 'text-rose-400'}`}>
            {aliasMode ? 'True' : 'False'}
          </div>
        </div>
        <div className={`p-3.5 rounded-xl border ${isMember ? 'bg-emerald-950/30 border-emerald-500/40' : 'bg-rose-950/30 border-rose-500/40'}`}>
          <div className="text-slate-400">{searchItem} in a</div>
          <div className={`font-bold text-base mt-1 ${isMember ? 'text-emerald-400' : 'text-rose-400'}`}>
            {isMember ? 'True' : 'False'}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 4. If, Elif, Else Decision Highlighter */
function IfElifElseFlow() {
  const [score, setScore] = useState(82);

  const branches = [
    { cond: 'if score >= 90:', action: 'grade = "A"  # Excellent', active: score >= 90 },
    { cond: 'elif score >= 75:', action: 'grade = "B"  # Good Job', active: score < 90 && score >= 75 },
    { cond: 'elif score >= 50:', action: 'grade = "C"  # Passed', active: score < 75 && score >= 50 },
    { cond: 'else:', action: 'grade = "F"  # Try Again', active: score < 50 },
  ];

  return (
    <div className="space-y-5">
      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
        <div className="flex justify-between text-xs mb-2">
          <span className="text-slate-400">Drag slider to change <code className="text-indigo-300">score</code>:</span>
          <span className="font-mono font-bold text-indigo-400 text-sm">score = {score}</span>
        </div>
        <input type="range" min={20} max={100} value={score} onChange={(e) => setScore(Number(e.target.value))} className="w-full accent-indigo-500" />
      </div>

      <div className="space-y-2.5 font-mono text-xs">
        {branches.map((b) => (
          <div
            key={b.cond}
            className={`p-3.5 rounded-xl border transition-all duration-200 ${
              b.active
                ? 'bg-emerald-500/15 border-emerald-400 text-white scale-[1.01] shadow-lg shadow-emerald-500/10'
                : 'bg-slate-950/60 border-slate-800 text-slate-500 opacity-55'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className={b.active ? 'text-emerald-300 font-bold' : ''}>{b.cond}</span>
              {b.active && <span className="text-[10px] uppercase bg-emerald-500 text-slate-950 px-2 py-0.5 rounded font-bold">Executed</span>}
            </div>
            <div className="pl-6 mt-1 text-slate-200">{b.action}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 5. Nested Conditions Security Tree */
function NestedSecurityTree() {
  const [loggedIn, setLoggedIn] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => setLoggedIn(!loggedIn)}
          className={`px-4 py-2 rounded-lg font-mono text-xs font-semibold border cursor-pointer ${
            loggedIn ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-900 border-slate-700 text-slate-400'
          }`}
        >
          logged_in = {loggedIn ? 'True' : 'False'}
        </button>
        <button
          onClick={() => setIsAdmin(!isAdmin)}
          className={`px-4 py-2 rounded-lg font-mono text-xs font-semibold border cursor-pointer ${
            isAdmin ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-900 border-slate-700 text-slate-400'
          }`}
        >
          is_admin = {isAdmin ? 'True' : 'False'}
        </button>
      </div>

      <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-3">
        <div className={`p-3 rounded-lg border ${loggedIn ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-200' : 'border-rose-500/50 bg-rose-500/10 text-rose-200'}`}>
          Outer Check: <strong>if logged_in:</strong> → {loggedIn ? 'Entered Outer Block' : 'Skipped to Outer Else (Access Denied)'}
        </div>

        <div className={`ml-6 p-3 rounded-lg border transition-opacity ${!loggedIn ? 'opacity-30 border-slate-800' : isAdmin ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-200' : 'border-amber-500/50 bg-amber-500/10 text-amber-200'}`}>
          Inner Check: <strong>if is_admin:</strong> → {!loggedIn ? 'Never Reached' : isAdmin ? 'Full Admin Dashboard Unlocked' : 'Standard User View Only'}
        </div>
      </div>
    </div>
  );
}

/* 6. Inline If & Match-Case Dispatcher */
function InlineAndMatchLab() {
  const [command, setCommand] = useState('start');
  const [num, setNum] = useState(7);

  const cases = [
    { pattern: 'case "start":', output: 'System booting up...', match: command === 'start' },
    { pattern: 'case "pause" | "wait":', output: 'Process paused safely.', match: command === 'pause' || command === 'wait' },
    { pattern: 'case "stop":', output: 'Shutting down server.', match: command === 'stop' },
    { pattern: 'case _:', output: `Unknown command: "${command}" (Wildcard fallback)`, match: !['start', 'pause', 'wait', 'stop'].includes(command) },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {/* Inline Ternary */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
        <div className="text-xs font-bold uppercase text-indigo-400">1-Line Ternary Expression</div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400">n =</span>
          <input
            type="number"
            value={num}
            onChange={(e) => setNum(Number(e.target.value))}
            className="w-20 bg-slate-900 border border-slate-700 rounded px-2.5 py-1 font-mono text-xs text-white"
          />
        </div>
        <div className="p-3 rounded-lg bg-slate-900 font-mono text-xs text-slate-300 leading-relaxed">
          parity = <span className={num % 2 === 0 ? 'text-emerald-400 font-bold underline' : ''}>&quot;Even&quot;</span> if n % 2 == 0 else <span className={num % 2 !== 0 ? 'text-amber-400 font-bold underline' : ''}>&quot;Odd&quot;</span>
        </div>
        <div className="text-xs font-mono text-emerald-400">
          Result: &quot;{num % 2 === 0 ? 'Even' : 'Odd'}&quot;
        </div>
      </div>

      {/* Match-Case */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
        <div className="text-xs font-bold uppercase text-emerald-400">match command: (Structural Pattern Matching)</div>
        <div className="flex flex-wrap gap-1.5">
          {['start', 'pause', 'wait', 'stop', 'restart'].map((cmd) => (
            <button
              key={cmd}
              onClick={() => setCommand(cmd)}
              className={`px-2.5 py-1 rounded font-mono text-xs cursor-pointer ${
                command === cmd ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-900 text-slate-400'
              }`}
            >
              &quot;{cmd}&quot;
            </button>
          ))}
        </div>
        <div className="space-y-1.5 font-mono text-xs">
          {cases.map((c) => (
            <div
              key={c.pattern}
              className={`p-2 rounded border ${
                c.match ? 'bg-emerald-500/15 border-emerald-400 text-white' : 'bg-slate-900/50 border-slate-800 text-slate-500'
              }`}
            >
              <div>{c.pattern}</div>
              {c.match && <div className="text-emerald-300 pl-3 mt-0.5">→ {c.output}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}