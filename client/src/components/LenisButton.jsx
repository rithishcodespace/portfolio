import React, { useRef, useState } from 'react';

/**
 * Signature lenis.dev split CTA button with left icon box,
 * sliding background curtain, dual-layer vertical text flip,
 * and subtle magnetic hover pull.
 */
const LenisButton = ({
  href,
  onClick,
  icon,
  label,
  variant = 'primary',
  target,
  rel,
  type = 'button',
  disabled = false,
  className = '',
}) => {
  const isPrimary = variant === 'primary';
  const btnRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (disabled || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseClasses = `group relative isolate inline-flex min-h-[48px] select-none items-center justify-between overflow-hidden rounded-xl border text-xs font-bold uppercase tracking-wider transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer ${
    isPrimary
      ? 'border-[#00ff9d] bg-[#00ff9d] text-[#070e10] hover:text-[#00ff9d]'
      : 'border-[#00ff9d]/35 bg-[#0c1618] text-[#00ff9d] hover:border-[#00ff9d] hover:text-[#070e10]'
  } ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`;

  const curtainClasses = `pointer-events-none absolute inset-0 z-0 origin-top scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-bottom group-hover:scale-y-100 ${
    isPrimary ? 'bg-[#070e10]' : 'bg-[#00ff9d]'
  }`;

  const style = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
  };

  const innerContent = (
    <>
      <span className={curtainClasses} />
      {icon && (
        <span
          className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isPrimary
              ? 'border-[#00ff9d] bg-[#070e10] text-[#00ff9d] group-hover:border-[#00ff9d]'
              : 'border-[#00ff9d]/40 bg-[#070e10] text-[#00ff9d] group-hover:border-[#070e10]'
          }`}
        >
          {icon}
        </span>
      )}
      <span className="relative z-10 flex-1 px-5 py-3 text-center">
        <span className="relative block overflow-hidden">
          <span className="flex items-center justify-center origin-bottom transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-top group-hover:scale-y-0 group-hover:opacity-0">
            {label}
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center origin-top scale-y-0 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-bottom group-hover:scale-y-100 group-hover:opacity-100"
          >
            {label}
          </span>
        </span>
      </span>
    </>
  );

  if (href) {
    return (
      <a
        ref={btnRef}
        href={href}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        target={target}
        rel={rel}
        className={baseClasses}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      ref={btnRef}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      disabled={disabled}
      className={baseClasses}
    >
      {innerContent}
    </button>
  );
};

export default LenisButton;
