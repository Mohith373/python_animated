import React, { useState, useEffect } from 'react';
import { HelpCircle, CheckCircle2, XCircle, Sparkles } from 'lucide-react';

const QUIZZES = {
  'how-it-works': {
    q: 'What does Python compile your .py source code into before the PVM executes it?',
    options: ['Pure machine binary (.exe)', 'Platform-independent Bytecode (.pyc)', 'JavaScript'],
    answer: 1,
    explanation: 'Python compiles source code into bytecode (.pyc), which the Python Virtual Machine (PVM) then executes.',
  },
  'comments-print': {
    q: 'What does print("A", "B", sep="-", end="!") output?',
    options: ['A B!', 'A-B!', 'A-B'],
    answer: 1,
    explanation: 'sep="-" joins arguments with a hyphen, and end="!" replaces the default newline with an exclamation mark.',
  },
  'variables': {
    q: 'If x = 10, y = x, and then x = 25, what is the value of y?',
    options: ['25', '10', 'None'],
    answer: 1,
    explanation: 'Integers are immutable. Reassigning x points x to a new object (25) while y still points to 10.',
  },
  'user-input': {
    q: 'What data type does input("Enter age: ") ALWAYS return before conversion?',
    options: ['int', 'float', 'str'],
    answer: 2,
    explanation: 'input() always returns a string (str), which is why you wrap it in int() or float() for math.',
  },
  'indexing-slicing': {
    q: 'For word = "PYTHON", what does word[1:4] return?',
    options: ['"PYTH"', '"YTH"', '"YTHO"'],
    answer: 1,
    explanation: 'Slicing starts at index 1 ("Y") and stops BEFORE index 4 ("O"), returning indices 1, 2, and 3 ("YTH").',
  },
  'int-float-math': {
    q: 'What is the result of 17 // 5 in Python?',
    options: ['3.4', '3', '2'],
    answer: 1,
    explanation: '// is floor division, which discards the decimal remainder and returns the whole quotient (3).',
  },
  'membership-identity': {
    q: 'If a = [1, 2] and b = [1, 2], what does (a == b, a is b) evaluate to?',
    options: ['(True, True)', '(True, False)', '(False, False)'],
    answer: 1,
    explanation: 'a == b is True because their contents match, but a is b is False because they are two separate list objects in memory.',
  },
  'break-continue': {
    q: 'Which statement skips ONLY the current iteration and jumps to the next item in a loop?',
    options: ['break', 'continue', 'pass'],
    answer: 1,
    explanation: 'continue skips the rest of the current loop body and moves to the next iteration, whereas break exits the loop completely.',
  },
  'for-else-nested': {
    q: 'When does the else block attached to a Python for-loop execute?',
    options: ['Only when the loop hits a break statement', 'Only when the loop finishes normally without hitting break', 'Always'],
    answer: 1,
    explanation: 'A loop’s else block runs if and only if the loop completes all iterations without encountering a break.',
  },
  'add-remove-update': {
    q: 'Which list method adds a single item to the very end of a list in O(1) time?',
    options: ['.insert()', '.append()', '.extend()'],
    answer: 1,
    explanation: '.append(item) adds one element to the end of the list without shifting existing elements.',
  },
  'lambda-comprehension': {
    q: 'What does [x * 2 for x in [1, 2, 3, 4] if x > 2] produce?',
    options: ['[2, 4, 6, 8]', '[6, 8]', '[3, 4]'],
    answer: 1,
    explanation: 'First it filters numbers greater than 2 ([3, 4]), then doubles each one to produce [6, 8].',
  },
  'tuples': {
    q: 'Why would you choose a tuple over a list for fixed coordinates like (17.68, 83.21)?',
    options: ['Tuples can be sorted in-place', 'Tuples are immutable, faster, and hashable', 'Tuples hold more data types'],
    answer: 1,
    explanation: 'Tuples cannot be modified after creation, protecting fixed data and allowing them to be used as dictionary keys.',
  },
  'sets': {
    q: 'What happens if you create a set as s = {1, 2, 2, 3, 3}?',
    options: ['Raises a DuplicateError', 'Stores {1, 2, 3} automatically', 'Keeps all 5 elements'],
    answer: 1,
    explanation: 'Sets store unique hashable elements and automatically discard duplicates.',
  },
  'dictionaries': {
    q: 'Which dictionary method safely returns None (or a fallback) instead of crashing if a key is missing?',
    options: ['dict[key]', 'dict.get(key)', 'dict.pop()'],
    answer: 1,
    explanation: 'dict.get(key) avoids a KeyError when the key does not exist.',
  },
  'params-return': {
    q: 'If a function prints a result using print() but has no return statement, what value does it return to the caller?',
    options: ['0', 'The printed text', 'None'],
    answer: 2,
    explanation: 'Every Python function without an explicit return statement automatically returns None.',
  },
};

export default function LessonQuiz({ lessonId, onPass }) {
  const quiz = QUIZZES[lessonId] || {
    q: 'Quick Check: Does Python use indentation (whitespace) to define code blocks instead of curly braces {}?',
    options: ['Yes, consistent indentation defines blocks', 'No, Python uses { } like C++', 'Indentation is optional'],
    answer: 0,
    explanation: 'Python enforces indentation (typically 4 spaces) to structure blocks inside functions, loops, and conditionals.',
  };

  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setSelected(null);
  }, [lessonId]);

  const handleSelect = (idx) => {
    setSelected(idx);
    if (idx === quiz.answer && onPass) {
      onPass();
    }
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 space-y-4">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
        <HelpCircle className="w-4 h-4" />
        <span>Interactive Concept Check</span>
      </div>

      <p className="text-sm font-medium text-slate-100">{quiz.q}</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {quiz.options.map((opt, idx) => {
          const isChosen = selected === idx;
          const isCorrect = idx === quiz.answer;
          let style = 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600';

          if (selected !== null) {
            if (isCorrect) style = 'bg-emerald-500/15 border-emerald-500 text-emerald-200 font-semibold';
            else if (isChosen) style = 'bg-rose-500/15 border-rose-500 text-rose-200';
          }

          return (
            <button
              key={opt}
              onClick={() => handleSelect(idx)}
              className={`p-3 rounded-xl border text-left text-xs transition cursor-pointer flex items-center justify-between gap-2 ${style}`}
            >
              <span>{opt}</span>
              {selected !== null && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
              {selected !== null && isChosen && !isCorrect && <XCircle className="w-4 h-4 text-rose-400 shrink-0" />}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div
          className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
            selected === quiz.answer
              ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
              : 'bg-amber-950/30 border-amber-500/40 text-amber-200'
          }`}
        >
          <strong>{selected === quiz.answer ? 'Correct! (+Marked Completed) ' : 'Not quite: '}</strong>
          {quiz.explanation}
        </div>
      )}
    </div>
  );
}