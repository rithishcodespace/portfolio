import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolioData';
import {
  Award,
  GraduationCap,
  Briefcase,
  MapPin,
  Cpu,
  Target,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/**
 * Circular SVG telemetry gauge for academic metrics
 */
const RadialMetric = ({ percent, value, label, accent = '#00ff9d' }) => {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="flex items-center gap-3.5 rounded-xl border border-slate-800/90 bg-[#071113]/90 px-4 py-3">
      <div className="relative h-16 w-16 shrink-0 flex items-center justify-center">
        <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="rgba(148, 163, 184, 0.15)"
            strokeWidth="4"
          />
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke={accent}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ filter: `drop-shadow(0 0 6px ${accent})` }}
          />
        </svg>
        <span className="absolute font-mono text-[11px] font-extrabold text-slate-100">
          {percent}%
        </span>
      </div>
      <div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block">
          {label}
        </span>
        <span className="font-display text-3xl leading-none" style={{ color: accent }}>
          {value}
        </span>
      </div>
    </div>
  );
};

const Education = () => {
  const { headingCommand, school, college, career } = portfolioData.education;
  const [careerTab, setCareerTab] = useState('roles'); // 'roles' | 'seeking' | 'gate'
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      // 1. GSAP ScrollTrigger SVG Trajectory Curve Draw
      if (pathRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'center 40%',
            scrub: 0.8,
          },
        });
      }

      // 2. Staggered Ascending Elevation Reveal
      gsap.fromTo(
        cardsRef.current.filter(Boolean),
        { y: 48, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.16,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="edu"
      ref={sectionRef}
      className="relative z-10 py-24 sm:py-36 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto overflow-hidden"
    >
      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
        <div className="lg:col-span-7">
          <span className="font-mono text-xs uppercase tracking-widest text-[#00ff9d] block mb-2">
            $ {headingCommand}
          </span>
          <h2 className="font-display text-5xl sm:text-7xl text-slate-100">
            CAREER <span className="text-[#00ff9d]">TRAJECTORY</span>
          </h2>
        </div>
        <div className="lg:col-span-4 lg:col-start-9 font-mono text-xs sm:text-sm text-slate-400 lg:text-right">
          Ascending engineering elevation from foundational CS to production systems
        </div>
      </div>

      {/* Ascending Trajectory Canvas (SVG Curve + 3 Elevated Nodes) */}
      <div className="relative">
        {/* Desktop GSAP-Drawn Ascending SVG Bezier Arc */}
        <svg
          className="hidden lg:block pointer-events-none absolute inset-0 h-full w-full z-0"
          viewBox="0 0 1200 520"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <linearGradient id="trajectoryGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="50%" stopColor="#00ff9d" />
              <stop offset="100%" stopColor="#00e5ff" />
            </linearGradient>
          </defs>
          {/* Dim Track */}
          <path
            d="M 80 430 C 320 430, 360 270, 600 250 C 840 230, 880 90, 1120 90"
            stroke="rgba(0, 255, 157, 0.12)"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          {/* Live Glowing GSAP Drawn Curve */}
          <path
            ref={pathRef}
            d="M 80 430 C 320 430, 360 270, 600 250 C 840 230, 880 90, 1120 90"
            stroke="url(#trajectoryGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            style={{ filter: 'drop-shadow(0 0 10px rgba(0, 255, 157, 0.6))' }}
          />
        </svg>

        {/* 3-Column Ascending Staircase Grid */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {/* STAGE 01: FOUNDATION (Base Elevation) */}
          <div
            ref={(el) => {
              cardsRef.current[0] = el;
            }}
            className="lg:mt-36 rounded-2xl bg-[#0c1618]/95 border border-[#00ff9d]/25 hover:border-[#00ff9d]/70 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-2xl hover:-translate-y-1.5"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="font-display text-5xl text-emerald-400 leading-none">
                  01
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-bold text-emerald-400">
                  <Award className="w-3.5 h-3.5" />
                  <span>{school.status}</span>
                </span>
              </div>

              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#00e5ff] block mb-1.5">
                {school.tag}
              </span>
              <h3 className="font-mono text-lg sm:text-xl font-extrabold text-slate-100 leading-snug mb-2">
                {school.name}
              </h3>
              <p className="font-mono text-xs text-slate-400 flex items-center gap-1.5 mb-6">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{school.location}</span>
              </p>
            </div>

            <RadialMetric
              percent={91}
              value={school.metricValue}
              label={school.metricLabel}
              accent="#34d399"
            />
          </div>

          {/* STAGE 02: CURRENT (Mid Elevation) */}
          <div
            ref={(el) => {
              cardsRef.current[1] = el;
            }}
            className="lg:mt-16 rounded-2xl bg-[#0e1a1d]/95 border-2 border-[#00ff9d] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-[0_0_35px_rgba(0,255,157,0.2)] hover:-translate-y-1.5"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="font-display text-5xl text-[#00ff9d] leading-none">
                  02
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00ff9d]/50 bg-[#00ff9d]/15 px-3 py-1 font-mono text-[10px] font-bold text-[#00ff9d] animate-pulse">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>● {college.status}</span>
                </span>
              </div>

              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#00e5ff] block mb-1.5">
                {college.tag} • {college.period}
              </span>
              <h3 className="font-mono text-lg sm:text-xl font-extrabold text-slate-100 leading-snug mb-1.5">
                {college.name}
              </h3>
              <p className="font-mono text-xs sm:text-sm font-semibold text-[#00ff9d] mb-2">
                {college.degree}
              </p>
              <p className="font-mono text-xs text-slate-400 flex items-center gap-1.5 mb-6">
                <MapPin className="w-3.5 h-3.5 text-[#00ff9d] shrink-0" />
                <span>{college.location}</span>
              </p>
            </div>

            <RadialMetric
              percent={83}
              value={college.metricValue}
              label={college.metricLabel}
              accent="#00ff9d"
            />
          </div>

          {/* STAGE 03: NEXT / PRODUCTION (Summit Elevation + Interactive Tabs) */}
          <div
            ref={(el) => {
              cardsRef.current[2] = el;
            }}
            className="rounded-2xl bg-[#0a1619]/95 border border-[#00e5ff]/60 hover:border-[#00e5ff] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-[0_0_35px_rgba(0,229,255,0.16)] hover:-translate-y-1.5"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="font-display text-5xl text-[#00e5ff] leading-none">
                  03
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00e5ff]/40 bg-[#00e5ff]/10 px-3 py-1 font-mono text-[10px] font-bold text-[#00e5ff]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{career.tag}</span>
                </span>
              </div>

              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#00ff9d] block mb-1.5">
                {career.status}
              </span>
              <h3 className="font-mono text-lg sm:text-xl font-extrabold text-slate-100 leading-snug mb-2">
                {career.title}
              </h3>
              <p className="font-mono text-xs text-slate-300 italic mb-5">
                &ldquo;{career.objective}&rdquo;
              </p>

              {/* Interactive Micro-Tabs inside Stage 03 */}
              <div className="flex gap-1.5 mb-4 border-b border-slate-800 pb-3">
                {[
                  { id: 'roles', label: 'ROLES' },
                  { id: 'seeking', label: 'SEEKING' },
                  { id: 'gate', label: 'GATE / CS' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCareerTab(tab.id)}
                    className={`rounded-md px-2.5 py-1 font-mono text-[10px] font-bold transition-colors cursor-pointer ${
                      careerTab === tab.id
                        ? 'bg-[#00e5ff] text-[#070e10]'
                        : 'bg-[#071113] text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="min-h-[120px] font-mono">
                {careerTab === 'roles' && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#00ff9d]">
                      <Target className="w-4 h-4 shrink-0" />
                      <span>
                        {career.targetPrimary} &amp; {career.targetSecondary}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {career.interests?.map((item, i) => (
                        <span
                          key={i}
                          className="rounded border border-[#00ff9d]/25 bg-[#071113] px-2 py-1 text-[11px] text-slate-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {careerTab === 'seeking' && (
                  <ul className="space-y-2 text-xs text-slate-300">
                    {career.lookingForBullets?.map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <ChevronRight className="w-3.5 h-3.5 text-[#00e5ff] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {careerTab === 'gate' && career.gatePrep && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#00e5ff]">
                      <Cpu className="w-4 h-4 shrink-0" />
                      <span>{career.gatePrep.title} CORE TRACK</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {career.gatePrep.topics?.map((topic, i) => (
                        <span
                          key={i}
                          className="rounded border border-[#00e5ff]/35 bg-[#00e5ff]/10 px-2.5 py-1 text-xs font-bold text-[#00e5ff]"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between font-mono text-[11px] text-[#00e5ff] font-bold">
              <span className="flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" />
                <span>OPEN TO OPPORTUNITIES</span>
              </span>
              <span>2026+</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
