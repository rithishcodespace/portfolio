import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { RithishLogo } from './Icons';

/**
 * Asset-aware GSAP Preloader Curtain.
 * Tracks real DOM <img> elements + document.fonts.ready + window load,
 * fills the viewport with live boot telemetry & kinetic GSAP typography,
 * and exits with a 4-column staggered GSAP shutter wipe once 100% ready.
 */
const Preloader = ({ onComplete }) => {
  const containerRef = useRef(null);
  const shuttersRef = useRef([]);
  const contentRef = useRef(null);
  const counterRef = useRef(null);
  const barRef = useRef(null);
  const headlineLinesRef = useRef([]);
  const ringRef = useRef(null);
  const bootStepsRef = useRef([]);

  const [done, setDone] = useState(false);
  const [assetStats, setAssetStats] = useState({ loaded: 0, total: 1 });
  const [currentAsset, setCurrentAsset] = useState('initializing_dom...');
  const [fontsReady, setFontsReady] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setDone(true);
      if (onComplete) onComplete();
      return;
    }

    let isMounted = true;
    let hasExited = false;
    const progressObj = { val: 0 };

    // Continuous GSAP rotation on the geometric emblem
    const ringTween = ringRef.current
      ? gsap.to(ringRef.current, {
          rotation: 360,
          duration: 10,
          repeat: -1,
          ease: 'none',
        })
      : null;

    // Entrance stagger for headlines & boot steps
    const introCtx = gsap.context(() => {
      gsap.fromTo(
        headlineLinesRef.current.filter(Boolean),
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'expo.out',
        }
      );

      gsap.fromTo(
        bootStepsRef.current.filter(Boolean),
        { x: 20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.12,
          ease: 'power3.out',
          delay: 0.15,
        }
      );
    }, containerRef);

    const triggerExit = () => {
      if (!isMounted || hasExited) return;
      hasExited = true;

      gsap.to(progressObj, {
        val: 100,
        duration: 0.45,
        ease: 'power2.out',
        onUpdate: () => {
          const v = Math.round(progressObj.val);
          if (counterRef.current) {
            counterRef.current.textContent = `${String(v).padStart(2, '0')}%`;
          }
          if (barRef.current) {
            barRef.current.style.transform = `scaleX(${progressObj.val / 100})`;
          }
        },
        onComplete: () => {
          if (!isMounted) return;
          const exitTl = gsap.timeline({
            onComplete: () => {
              if (isMounted) {
                setDone(true);
                if (onComplete) onComplete();
              }
            },
          });

          exitTl
            .to(contentRef.current, {
              opacity: 0,
              y: -24,
              duration: 0.35,
              ease: 'power2.in',
            })
            .to(
              shuttersRef.current.filter(Boolean),
              {
                yPercent: -100,
                duration: 0.75,
                stagger: 0.06,
                ease: 'expo.inOut',
              },
              '-=0.1'
            );
        },
      });
    };

    const updateProgressTo = (pct) => {
      if (hasExited) return;
      gsap.to(progressObj, {
        val: Math.min(99, Math.max(progressObj.val, pct)),
        duration: 0.35,
        ease: 'power2.out',
        onUpdate: () => {
          const v = Math.round(progressObj.val);
          if (counterRef.current) {
            counterRef.current.textContent = `${String(v).padStart(2, '0')}%`;
          }
          if (barRef.current) {
            barRef.current.style.transform = `scaleX(${progressObj.val / 100})`;
          }
        },
      });
    };

    // Wait for DOM images + fonts + minimum visual beat
    const minTimer = new Promise((res) => setTimeout(res, 950));

    const fontPromise = (document.fonts?.ready || Promise.resolve()).then(() => {
      if (isMounted) setFontsReady(true);
    });

    const imagesPromise = new Promise((resolve) => {
      // Allow React one frame to mount all <img> tags in the DOM
      requestAnimationFrame(() => {
        const imgs = Array.from(document.querySelectorAll('img'));
        const total = Math.max(1, imgs.length);
        let loaded = 0;

        if (isMounted) setAssetStats({ loaded: 0, total });

        if (imgs.length === 0) {
          resolve();
          return;
        }

        const markOne = (img) => {
          loaded += 1;
          const srcName = (img.getAttribute('src') || 'asset')
            .split('/')
            .pop()
            ?.split('?')[0];
          if (isMounted) {
            setAssetStats({ loaded, total });
            if (srcName) setCurrentAsset(srcName);
          }
          updateProgressTo(Math.round((loaded / total) * 95));
          if (loaded >= imgs.length) resolve();
        };

        imgs.forEach((img) => {
          if (img.complete && img.naturalWidth !== 0) {
            markOne(img);
          } else {
            const onFinish = () => {
              img.removeEventListener('load', onFinish);
              img.removeEventListener('error', onFinish);
              markOne(img);
            };
            img.addEventListener('load', onFinish);
            img.addEventListener('error', onFinish);
          }
        });
      });
    });

    // Safety fallback so a slow/blocked external image never locks the screen
    const maxTimeout = setTimeout(() => {
      triggerExit();
    }, 6500);

    Promise.all([minTimer, fontPromise, imagesPromise]).then(() => {
      clearTimeout(maxTimeout);
      triggerExit();
    });

    return () => {
      isMounted = false;
      clearTimeout(maxTimeout);
      ringTween?.kill();
      introCtx.revert();
    };
  }, [onComplete]);

  if (done) return null;

  const bootItems = [
    { label: 'Lenis Inertial Scroll Engine', status: 'ACTIVE' },
    { label: 'GSAP ScrollTrigger Pipeline', status: 'SYNCED' },
    { label: 'Interactive AI LLM Terminal', status: 'READY' },
    {
      label: 'Typography & Display Fonts',
      status: fontsReady ? 'LOADED' : 'LOADING...',
    },
    {
      label: `Visual Assets (${assetStats.loaded}/${assetStats.total})`,
      status: assetStats.loaded >= assetStats.total ? 'VERIFIED' : 'FETCHING',
    },
  ];

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[500] pointer-events-auto select-none overflow-hidden"
    >
      {/* 4-Column GSAP Exit Shutters */}
      <div className="absolute inset-0 grid grid-cols-4 pointer-events-none">
        {[0, 1, 2, 3].map((col) => (
          <div
            key={col}
            ref={(el) => {
              shuttersRef.current[col] = el;
            }}
            className="h-full w-full bg-[#070e10] border-r border-[#00ff9d]/10 last:border-r-0"
          />
        ))}
      </div>

      {/* Foreground Content Layer */}
      <div
        ref={contentRef}
        className="relative z-10 flex h-full w-full flex-col justify-between px-5 py-6 sm:px-10 sm:py-8 lg:px-12"
      >
        {/* Subtle Radial Glow */}
        <div
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            background:
              'radial-gradient(80vw 60vh at 50% 50%, rgba(0, 255, 157, 0.08), transparent 70%)',
          }}
        />

        {/* Top Header Telemetry */}
        <div className="relative z-10 flex items-center justify-between border-b border-[#00ff9d]/15 pb-4 font-mono text-xs">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#00ff9d] text-[#070e10] shadow-[0_0_15px_rgba(0,255,157,0.4)]">
              <RithishLogo className="w-4 h-4" />
            </span>
            <span className="font-bold tracking-wider text-slate-100">
              RITHISH.DEV
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="hidden sm:inline text-slate-400">
              ASSETS:{' '}
              <span className="text-[#00e5ff] font-bold">
                {assetStats.loaded}/{assetStats.total}
              </span>
            </span>
            <span className="rounded border border-[#00ff9d]/30 bg-[#00ff9d]/10 px-2.5 py-0.5 text-[#00ff9d] font-bold">
              ● SYSTEM_BOOT
            </span>
          </div>
        </div>

        {/* Center Rich Split Composition (Fills space cleanly with zero blank void) */}
        <div className="relative z-10 my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center max-w-[1440px] w-full mx-auto">
          {/* Left: Kinetic Display Typography + Rotating Emblem */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3 font-mono text-xs text-[#00e5ff] uppercase tracking-widest">
              <svg
                ref={ringRef}
                className="w-5 h-5 text-[#00ff9d]"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                />
                <circle cx="12" cy="12" r="3" fill="currentColor" />
              </svg>
              <span>$ ./init_portfolio.sh --mode=production</span>
            </div>

            <div className="font-display text-5xl sm:text-7xl xl:text-8xl leading-[0.9] overflow-hidden">
              <div
                ref={(el) => {
                  headlineLinesRef.current[0] = el;
                }}
                className="text-slate-100"
              >
                SCALABLE BACKEND
              </div>
              <div
                ref={(el) => {
                  headlineLinesRef.current[1] = el;
                }}
                className="text-[#00ff9d]"
              >
                DISTRIBUTED
              </div>
              <div
                ref={(el) => {
                  headlineLinesRef.current[2] = el;
                }}
                className="text-slate-100"
              >
                &amp; <span className="text-[#00e5ff]">AI SYSTEMS</span>
              </div>
            </div>
          </div>

          {/* Right: Live Boot Telemetry Panel */}
          <div className="lg:col-span-5 rounded-2xl border border-[#00ff9d]/25 bg-[#0c1618]/90 p-5 sm:p-6 shadow-[0_0_30px_rgba(0,255,157,0.1)] font-mono">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-4 text-[11px] text-slate-400">
              <span>BOOT_SEQUENCE.LOG</span>
              <span className="text-[#00ff9d] truncate max-w-[180px]">
                {currentAsset}
              </span>
            </div>

            <div className="space-y-3">
              {bootItems.map((item, idx) => (
                <div
                  key={idx}
                  ref={(el) => {
                    bootStepsRef.current[idx] = el;
                  }}
                  className="flex items-center justify-between gap-3 text-xs"
                >
                  <span className="text-slate-300 truncate">{item.label}</span>
                  <span className="shrink-0 rounded bg-[#00ff9d]/10 border border-[#00ff9d]/25 px-2 py-0.5 text-[10px] font-bold text-[#00ff9d]">
                    [ {item.status} ]
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Progress & Giant Counter */}
        <div className="relative z-10 space-y-3 pt-4 border-t border-[#00ff9d]/15">
          <div className="flex items-end justify-between gap-4">
            <div className="font-mono text-xs text-slate-400 space-y-1">
              <p className="text-slate-200 font-semibold">
                WAITING FOR ALL IMAGES &amp; CONTENT TO RENDER
              </p>
              <p className="text-[11px]">
                Rithish S • Backend Engineer &amp; Systems Architect
              </p>
            </div>
            <span
              ref={counterRef}
              className="font-display text-6xl sm:text-8xl text-[#00ff9d] leading-none tabular-nums"
            >
              00%
            </span>
          </div>
          <div className="h-[3px] w-full bg-slate-800/80 overflow-hidden rounded-full">
            <div
              ref={barRef}
              style={{ transform: 'scaleX(0)' }}
              className="h-full w-full origin-left bg-gradient-to-r from-[#00ff9d] to-[#00e5ff] shadow-[0_0_15px_rgba(0,255,157,0.8)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
