import React, { useState, useMemo } from 'react';
import { Search, CheckCircle2, Circle, Sparkles, BookOpen, ChevronRight } from 'lucide-react';
import { SYLLABUS } from './data/syllabus';
import Module1Animations from './components/Module1Animations';
import Module2Animations from './components/Module2Animations';
import Module3Animations from './components/Module3Animations';
import Module4Animations from './components/Module4Animations';
import Module5Animations from './components/Module5Animations';
import Module6Animations from './components/Module6Animations';
import Module7Animations from './components/Module7Animations';
import PythonRunner from './components/PythonRunner';
import LessonQuiz from './components/LessonQuiz';

export default function App() {
  const [selectedLessonId, setSelectedLessonId] = useState('variables');
  const [search, setSearch] = useState('');
  const [completed, setCompleted] = useState(() => {
    const saved = localStorage.getItem('py_completed');
    return saved ? JSON.parse(saved) : [];
  });

  const markCompleted = (id) => {
    if (!completed.includes(id)) {
      const updated = [...completed, id];
      setCompleted(updated);
      localStorage.setItem('py_completed', JSON.stringify(updated));
    }
  };

  const toggleComplete = (id) => {
    const updated = completed.includes(id)
      ? completed.filter((item) => item !== id)
      : [...completed, id];
    setCompleted(updated);
    localStorage.setItem('py_completed', JSON.stringify(updated));
  };

  const filteredSyllabus = useMemo(() => {
    if (!search.trim()) return SYLLABUS;
    return SYLLABUS.map((mod) => ({
      ...mod,
      lessons: mod.lessons.filter((l) =>
        l.title.toLowerCase().includes(search.toLowerCase())
      ),
    })).filter((mod) => mod.lessons.length > 0);
  }, [search]);

  const activeModule = SYLLABUS.find((m) =>
    m.lessons.some((l) => l.id === selectedLessonId)
  );
  const activeLesson = activeModule?.lessons.find((l) => l.id === selectedLessonId);
  const totalLessons = SYLLABUS.reduce((acc, m) => acc + m.lessons.length, 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row font-sans">
      {/* Sidebar */}
      <aside className="w-full md:w-80 bg-slate-900/90 border-r border-slate-800 flex flex-col h-auto md:h-screen sticky top-0">
        <div className="p-5 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-indigo-600 text-white">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-base tracking-tight">Visual Python</h1>
              <p className="text-xs text-slate-400">
                {completed.length} / {totalLessons} topics completed
              </p>
            </div>
          </div>

          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
            <div
              className="bg-indigo-500 h-full transition-all duration-300"
              style={{ width: `${(completed.length / totalLessons) * 100}%` }}
            />
          </div>

          <div className="relative mt-4">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search 36 Python topics..."
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-5">
          {filteredSyllabus.map((mod) => (
            <div key={mod.id}>
              <div className="px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                {mod.title}
              </div>
              <div className="space-y-1">
                {mod.lessons.map((lesson) => {
                  const isSelected = lesson.id === selectedLessonId;
                  const isDone = completed.includes(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      onClick={() => setSelectedLessonId(lesson.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-xs transition cursor-pointer ${
                        isSelected
                          ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 font-medium'
                          : 'text-slate-300 hover:bg-slate-800/70'
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate pr-2">
                        {isDone ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        ) : (
                          <Circle className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                        )}
                        <span className="truncate">{lesson.title}</span>
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono shrink-0">{lesson.time}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content Stage */}
      <main className="flex-1 p-6 md:p-10 max-w-5xl mx-auto w-full space-y-7">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-indigo-400 font-medium mb-1">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{activeModule?.title}</span>
              <ChevronRight className="w-3.5 h-3.5" />
              <span>Timestamp {activeLesson?.time}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white">{activeLesson?.title}</h2>
          </div>

          <button
            onClick={() => toggleComplete(activeLesson.id)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 border transition cursor-pointer ${
              completed.includes(activeLesson?.id)
                ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {completed.includes(activeLesson?.id) ? 'Completed' : 'Mark as Completed'}
          </button>
        </div>

        {/* 1. Interactive Animation Canvas */}
        <section className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-5">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
              Interactive Visual Lab
            </span>
          </div>

          {activeModule?.id === 'mod-1' && <Module1Animations lessonId={activeLesson.id} />}
          {activeModule?.id === 'mod-2' && <Module2Animations lessonId={activeLesson.id} />}
          {activeModule?.id === 'mod-3' && <Module3Animations lessonId={activeLesson.id} />}
          {activeModule?.id === 'mod-4' && <Module4Animations lessonId={activeLesson.id} />}
          {activeModule?.id === 'mod-5' && <Module5Animations lessonId={activeLesson.id} />}
          {activeModule?.id === 'mod-6' && <Module6Animations lessonId={activeLesson.id} />}
          {activeModule?.id === 'mod-7' && <Module7Animations lessonId={activeLesson.id} />}
        </section>

        {/* 2. Live Editable Python Runner */}
        <PythonRunner initialCode={activeLesson?.code || ''} />

        {/* 3. Concept Check Quiz */}
        <LessonQuiz
          lessonId={activeLesson?.id}
          onPass={() => markCompleted(activeLesson?.id)}
        />
      </main>
    </div>
  );
}