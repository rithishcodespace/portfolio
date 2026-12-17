import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { RithishLogo } from './Icons';

/**
 * Editorial GSAP Preloader Curtain (lenis.dev / Swiss grid style).
 * Waits for all DOM <img> elements + document.fonts.ready before exiting
 * via a 4-column staggered GSAP shutter wipe.
 */
const Preloader = ({ onComplete }) => {
  const containerRef = useRef(null);
  const shuttersRef = useRef([]);
  const contentRef = useRef(null);
  const counterRef = useRef(null);
  const barRef = useRef(null);
  const headlineLinesRef = useRef([]);

  const [done, setDone] = useState(false);
  const [assetStats, setAssetStats] = useState({ loaded: 0, total: 0 });
  const [currentAsset, setCurrentAsset] = useState('fonts');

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

    const introCtx = gsap.context(() => {
      gsap.fromTo(
        headlineLinesRef.current.filter(Boolean),
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.09,
          ease: 'expo.out',
        }
      );
    }, containerRef);

    const triggerExit = () => {
      if (!isMounted || hasExited) return;
      hasExited = true;

      gsap.to(progressObj, {
        val: 100,
        duration: 0.4,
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
              y: -20,
              duration: 0.3,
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

    const minTimer = new Promise((res) => setTimeout(res, 900));
    const fontPromise = document.fonts?.ready || Promise.resolve();

    const imagesPromise = new Promise((resolve) => {
      requestAnimationFrame(() => {
        const imgs = Array.from(document.querySelectorAll('img'));
        const total = imgs.length;
        let loaded = 0;

        if (isMounted) setAssetStats({ loaded: 0, total });

        if (total === 0) {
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
          if (loaded >= total) resolve();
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
      introCtx.revert();
    };
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[500] pointer-events-auto select-none overflow-hidden"
    >
      {/* 4-Column GSAP Exit Shutters with subtle architectural grid hairlines */}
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

      {/* Foreground Editorial Layer */}
      <div
        ref={contentRef}
        className="relative z-10 flex h-full w-full flex-col justify-between px-5 py-7 sm:px-10 sm:py-9 lg:px-12"
      >
        {/* Top Row: Brand & Location */}
        <div className="flex items-center justify-between font-mono text-xs text-slate-400">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#00ff9d] text-[#070e10]">
              <RithishLogo className="w-4 h-4" />
            </span>
            <span className="font-bold tracking-tight text-slate-100">
              Rithish.dev
            </span>
          </div>
          <span className="hidden sm:inline">Backend Engineer • India</span>
        </div>

        {/* Center Editorial Statement */}
        <div className="my-auto max-w-5xl">
          <div className="font-display text-6xl sm:text-8xl xl:text-[7.5rem] leading-[0.88] tracking-normal">
            <div className="overflow-hidden">
              <div
                ref={(el) => {
                  headlineLinesRef.current[0] = el;
                }}
                className="text-slate-100"
              >
                RITHISH S
              </div>
            </div>
            <div className="overflow-hidden">
              <div
                ref={(el) => {
                  headlineLinesRef.current[1] = el;
                }}
                className="text-[#00ff9d]"
              >
                SYSTEMS &amp; CODE
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Subtle Asset Counter + Giant Progress Percentage */}
        <div className="space-y-4">
          <div className="flex items-end justify-between gap-4">
            <div className="font-mono text-xs text-slate-400">
              <p className="text-slate-200">Loading portfolio</p>
              <p className="text-[11px] text-slate-500 mt-0.5 truncate max-w-[220px] sm:max-w-none">
                {assetStats.total > 0
                  ? `${assetStats.loaded}/${assetStats.total} — ${currentAsset}`
                  : 'Preparing view...'}
              </p>
            </div>

            <span
              ref={counterRef}
              className="font-display text-6xl sm:text-8xl text-[#00ff9d] leading-none tabular-nums"
            >
              00%
            </span>
          </div>

          <div className="h-[2px] w-full bg-slate-800/80 overflow-hidden">
            <div
              ref={barRef}
              style={{ transform: 'scaleX(0)' }}
              className="h-full w-full origin-left bg-[#00ff9d]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
