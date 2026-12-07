import React, { useState } from 'react';
import { Play, RotateCcw, ArrowRight, Layers, Sparkles, CheckCircle2, AlertCircle, Code2 } from 'lucide-react';

export default function Module7Animations({ lessonId }) {
  switch (lessonId) {
    case 'functions-intro':
      return <CallStackVisualizer />;
    case 'params-return':
      return <ParametersReturnLab />;
    case 'function-types':
      return <FunctionTypesExplorer />;
    case 'clean-functions':
      return <CleanFunctionsRefactorLab />;
    default:
      return null;
  }
}

/* 1. Functions Intro: Definition vs Call & Call Stack Push/Pop */
function CallStackVisualizer() {
  const [step, setStep] = useState(0);

  const trace = [
    {
      line: 'def greet(user): ...',
      stack: ['Global Frame (greet = <function>)'],
      note: 'Python reads "def" and stores the function blueprint in memory—nothing inside runs yet!',
    },
    {
      line: 'msg = greet("Mohith")',
      stack: ['Global Frame', 'greet(user="Mohith")  [ACTIVE]'],
      note: 'Calling greet() pushes a new local stack frame onto the Call Stack with user = "Mohith".',
    },
    {
      line: 'return f"Hello, {user}!"',
      stack: ['Global Frame (msg = "Hello, Mohith!")'],
      note: 'return sends the value back to the caller and immediately destroys (pops) the local frame.',
    },
  ];

  const current = trace[step];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <div className="flex gap-2">
          {trace.map((t, idx) => (
            <button
              key={t.line}
              onClick={() => setStep(idx)}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs cursor-pointer transition ${
                step === idx ? 'bg-indigo-600 text-white font-bold' : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              Step {idx + 1}
            </button>
          ))}
        </div>
        <button
          onClick={() => setStep((prev) => (prev + 1) % trace.length)}
          className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer"
        >
          Next Execution Step →
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-slate-950 p-5 rounded-xl border border-slate-800 font-mono text-xs">
        <div className="space-y-2">
          <div className="text-slate-400 font-bold uppercase text-[11px]">Active Code Statement</div>
          <div className="p-3.5 rounded-lg bg-slate-900 border border-indigo-500/40 text-indigo-300 text-sm font-bold">
            {current.line}
          </div>
          <p className="text-slate-300 font-sans text-xs leading-relaxed pt-2">{current.note}</p>
        </div>

        <div className="space-y-2">
          <div className="text-slate-400 font-bold uppercase text-[11px]">Python Call Stack (LIFO)</div>
          <div className="flex flex-col-reverse gap-2 p-3 rounded-lg bg-slate-900/70 border border-slate-800 min-h-[120px]">
            {current.stack.map((frame, i) => (
              <div
                key={frame}
                className={`p-2.5 rounded-lg border text-xs font-semibold ${
                  i === current.stack.length - 1 && step === 1
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                    : 'bg-slate-950 border-slate-700 text-slate-300'
                }`}
              >
                {frame}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. Parameters (*args, **kwargs, defaults) & Return vs Print */
function ParametersReturnLab() {
  const [price, setPrice] = useState(500);
  const [discount, setDiscount] = useState(10);
  const [useReturn, setUseReturn] = useState(true);

  const finalPrice = price - (price * discount) / 100;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
        <div>
          <label className="text-slate-400 flex justify-between mb-1">
            <span>Positional (price):</span>
            <span className="font-mono text-white font-bold">₹{price}</span>
          </label>
          <input type="range" min={100} max={2000} step={100} value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full accent-indigo-500" />
        </div>

        <div>
          <label className="text-slate-400 flex justify-between mb-1">
            <span>Default (discount=%):</span>
            <span className="font-mono text-amber-300 font-bold">{discount}%</span>
          </label>
          <input type="range" min={0} max={50} step={5} value={discount} onChange={(e) => setDiscount(Number(e.target.value))} className="w-full accent-amber-500" />
        </div>

        <div>
          <label className="text-slate-400 block mb-1.5">Output Mode:</label>
          <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-700 font-mono">
            <button
              onClick={() => setUseReturn(true)}
              className={`flex-1 py-1 rounded cursor-pointer ${useReturn ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400'}`}
            >
              return
            </button>
            <button
              onClick={() => setUseReturn(false)}
              className={`flex-1 py-1 rounded cursor-pointer ${!useReturn ? 'bg-rose-600 text-white font-bold' : 'text-slate-400'}`}
            >
              print() only
            </button>
          </div>
        </div>
      </div>

      {/* Machine Visualization */}
      <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-4">
        <div className="text-indigo-300">
          def calc_total(price, discount=10):<br />
          &nbsp;&nbsp;&nbsp;&nbsp;{useReturn ? 'return price - (price * discount / 100)' : 'print(price - (price * discount / 100))'}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800">
            <div className="text-slate-400 mb-1">Stored in variable: total = calc_total({price}, {discount})</div>
            <div className={`text-base font-bold ${useReturn ? 'text-emerald-400' : 'text-rose-400'}`}>
              total → {useReturn ? `₹${finalPrice}` : 'None (Nothing returned!)'}
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800">
            <div className="text-slate-400 mb-1">Can we do total + 50 (shipping)?</div>
            <div className={`text-sm font-bold ${useReturn ? 'text-cyan-300' : 'text-rose-400'}`}>
              {useReturn ? `Yes → ₹${finalPrice + 50}` : 'TypeError: unsupported operand for NoneType + int'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. Types of Python Functions Explorer */
function FunctionTypesExplorer() {
  const [selectedType, setSelectedType] = useState('lambda');
  const [inputNum, setInputNum] = useState(5);

  const types = {
    builtin: {
      title: '1. Built-in Functions',
      syntax: `len([10, 20, 30])  # Built into CPython`,
      output: '3',
      desc: 'Pre-installed functions available everywhere without importing (print, len, sum, max, type).',
    },
    user: {
      title: '2. User-Defined Functions',
      syntax: `def cube(n):\n    return n ** 3\ncube(${inputNum})`,
      output: String(inputNum ** 3),
      desc: 'Custom reusable logic defined using the def keyword with a clear name and return value.',
    },
    lambda: {
      title: '3. Anonymous (Lambda) Functions',
      syntax: `square = lambda x: x ** 2\nsquare(${inputNum})`,
      output: String(inputNum ** 2),
      desc: 'Single-expression inline functions often passed into map(), filter(), or sorted(key=...).',
    },
    recursive: {
      title: '4. Recursive Functions',
      syntax: `def fact(n):\n    return 1 if n <= 1 else n * fact(n - 1)\nfact(${inputNum})`,
      output: String([1, 1, 2, 6, 24, 120, 720][Math.min(6, Math.max(0, inputNum))]),
      desc: 'A function that calls itself on a smaller subproblem until hitting a base case.',
    },
  };

  const active = types[selectedType];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {Object.entries(types).map(([key, info]) => (
            <button
              key={key}
              onClick={() => setSelectedType(key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition ${
                selectedType === key ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              {info.title.split('. ')[1]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-slate-400">Input n:</span>
          {[2, 3, 4, 5, 6].map((n) => (
            <button
              key={n}
              onClick={() => setInputNum(n)}
              className={`px-2.5 py-1 rounded cursor-pointer ${
                inputNum === n ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-300'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
        <div className="text-sm font-bold text-indigo-400">{active.title}</div>
        <p className="text-xs text-slate-300">{active.desc}</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center font-mono text-xs">
          <pre className="md:col-span-2 p-3.5 rounded-lg bg-slate-900 text-slate-200 overflow-x-auto">{active.syntax}</pre>
          <div className="p-3.5 rounded-lg bg-emerald-950/30 border border-emerald-500/40 text-center">
            <div className="text-slate-400 mb-1">Evaluated Result</div>
            <div className="text-emerald-400 font-bold text-lg">{active.output}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 4. Writing Clean Functions Refactoring Toggle */
function CleanFunctionsRefactorLab() {
  const [cleanMode, setCleanMode] = useState(true);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between bg-slate-950 p-4 rounded-xl border border-slate-800">
        <span className="text-xs text-slate-300 font-medium">Compare Code Quality &amp; Readability:</span>
        <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-700 text-xs font-semibold">
          <button
            onClick={() => setCleanMode(false)}
            className={`px-3 py-1.5 rounded cursor-pointer ${!cleanMode ? 'bg-rose-600 text-white' : 'text-slate-400'}`}
          >
            Messy Function
          </button>
          <button
            onClick={() => setCleanMode(true)}
            className={`px-3 py-1.5 rounded cursor-pointer ${cleanMode ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
          >
            Clean Pythonic Function
          </button>
        </div>
      </div>

      {cleanMode ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <pre className="p-4 rounded-xl bg-slate-950 border border-emerald-500/40 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed">
{`def calculate_gst(amount: float, rate: float = 0.18) -> float:
    """Return rounded GST tax for a given amount."""
    if amount < 0:
        raise ValueError("Amount cannot be negative")
    return round(amount * rate, 2)`}
          </pre>
          <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-2 text-xs text-slate-200">
            <div className="font-bold text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Why This Is Clean:
            </div>
            <ul className="space-y-1.5 text-slate-300 list-disc pl-4">
              <li><strong>Verb-noun naming:</strong> <code className="text-emerald-300">calculate_gst</code> states exact intent.</li>
              <li><strong>Type hints &amp; docstring:</strong> Self-documenting inputs and return type.</li>
              <li><strong>Guard clause:</strong> Validates negative input early without deep nesting.</li>
              <li><strong>Pure calculation:</strong> Returns data instead of side-effect printing.</li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <pre className="p-4 rounded-xl bg-slate-950 border border-rose-500/40 font-mono text-xs text-rose-300 overflow-x-auto leading-relaxed">
{`def calc(x, r):
    # calculates tax and prints
    if x >= 0:
        t = x * r
        print("Tax is", t)
    else:
        print("bad input")`}
          </pre>
          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2 text-xs text-slate-200">
            <div className="font-bold text-rose-400 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4" /> Code Smells to Avoid:
            </div>
            <ul className="space-y-1.5 text-slate-300 list-disc pl-4">
              <li><strong>Cryptic names:</strong> <code className="text-rose-300">calc</code>, <code className="text-rose-300">x</code>, and <code className="text-rose-300">r</code> force readers to guess meaning.</li>
              <li><strong>No return statement:</strong> Printing inside a math helper prevents reusing the result.</li>
              <li><strong>Silent failure:</strong> Printing <code className="text-rose-300">&quot;bad input&quot;</code> instead of raising an error hides bugs.</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}