import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers, Lock, Search, Shield, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const FEATURES = [
  {
    icon: Layers,
    title: 'Structured Learning CRUD',
    desc: 'Organize study tracks, difficulty tiers, estimated hours, and real-time completion percentages in one workspace.'
  },
  {
    icon: Search,
    title: 'Instant Search & Filtering',
    desc: 'Query modules by keyword, category, difficulty, or progress status with MongoDB-backed pagination.'
  },
  {
    icon: Lock,
    title: 'JWT Authentication & Validation',
    desc: 'Stateless Bearer JWT sessions, bcrypt password hashing, and strict Zod request validation.'
  },
  {
    icon: Shield,
    title: 'Role-Based Access Control',
    desc: 'Fine-grained permissions across Learner, Instructor, and Admin roles with dedicated governance controls.'
  }
];

export const LandingPage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center blur-3xl">
        <div className="h-72 w-[42rem] rounded-full bg-gradient-to-tr from-indigo-600/30 via-cyan-500/20 to-violet-500/30" />
      </div>

      <section className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            Full-Stack Learning Intelligence Platform
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Master engineering skills with{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
              LUMORA
            </span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-400">
            A modern full-stack workspace built with React, TypeScript, Tailwind CSS, Express, and MongoDB.
            Track technical courses, manage learning roadmaps, and govern cohort access with role-based security.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to={user ? '/dashboard' : '/register'}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-indigo-500/25 transition hover:bg-indigo-400"
            >
              {user ? 'Open Dashboard' : 'Create Free Workspace'}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-800"
            >
              Demo Sign In
            </Link>
          </div>
        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-indigo-500/40"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-xl font-bold text-white">Production-Ready Full-Stack Architecture</h2>
              <p className="mt-1 text-sm text-slate-400">
                Engineered for reliability, clean separation of concerns, and effortless local or cloud deployment.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm text-slate-300 sm:grid-cols-3">
              {['React 18 + TS', 'Vite + Tailwind', 'Express REST API', 'MongoDB + Mongoose', 'JWT + bcrypt', 'RBAC Admin Panel'].map(
                (item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    {item}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
