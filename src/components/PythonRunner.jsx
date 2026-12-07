import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Terminal, Loader2 } from 'lucide-react';

let pyodideInstancePromise = null;

function getPyodide() {
  if (!pyodideInstancePromise) {
    pyodideInstancePromise = window.loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/',
    });
  }
  return pyodideInstancePromise;
}

export default function PythonRunner({ initialCode }) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [running, setRunning] = useState(false);
  const [engineReady, setEngineReady] = useState(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    setCode(initialCode);
    setOutput('');
    setError('');
  }, [initialCode]);

  useEffect(() => {
    mountedRef.current = true;
    if (window.loadPyodide) {
      getPyodide()
        .then(() => {
          if (mountedRef.current) setEngineReady(true);
        })
        .catch(() => {});
    }
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const runCode = async () => {
    setRunning(true);
    setOutput('');
    setError('');

    try {
      const pyodide = await getPyodide();
      setEngineReady(true);

      // Redirect stdout & stderr cleanly
      pyodide.runPython(`
import sys, io
sys.stdout = io.StringIO()
sys.stderr = io.StringIO()
      `);

      await pyodide.runPythonAsync(code);

      const stdout = pyodide.runPython('sys.stdout.getvalue()');
      const stderr = pyodide.runPython('sys.stderr.getvalue()');

      setOutput(stdout || '(Code executed with no console output)');
      if (stderr) setError(stderr);
    } catch (err) {
      setError(err.message || String(err));
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
          <Terminal className="w-4 h-4" />
          <span>Live Python Playground</span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 normal-case">
            {engineReady ? 'Python 3.12 Ready' : 'Loading Python Engine...'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setCode(initialCode);
              setOutput('');
              setError('');
            }}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Code
          </button>
          <button
            onClick={runCode}
            disabled={running}
            className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            {running ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
            {running ? 'Running...' : 'Run Python'}
          </button>
        </div>
      </div>

      {/* Editable Code Box */}
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        rows={Math.max(4, code.split('\n').length + 1)}
        spellCheck={false}
        className="w-full bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 focus:outline-none focus:border-emerald-500 leading-relaxed resize-y"
      />

      {/* Console Output */}
      {(output || error) && (
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-2">
          <div className="text-[11px] uppercase tracking-wider text-slate-500">Console Output</div>
          {output && <pre className="text-slate-100 whitespace-pre-wrap">{output}</pre>}
          {error && <pre className="text-rose-400 whitespace-pre-wrap">{error}</pre>}
        </div>
      )}
    </div>
  );
}