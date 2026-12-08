import React from 'react';
import { BeeVracCrest } from './BrandElements';

export type TransitionPhase = 'idle' | 'covering' | 'revealing';

interface PageTransitionFlapProps {
  phase: TransitionPhase;
  targetLabel?: string;
}

/**
 * Replicates beevrac.fr's signature Swup dual-flap curtain page slide:
 * An amber leading sheet + warm apricot main sheet sweep upward across the viewport,
 * swap the route at peak coverage, and slide upward off-screen to reveal the new page.
 */
export function PageTransitionFlap({ phase, targetLabel }: PageTransitionFlapProps) {
  if (phase === 'idle') return null;

  const isCovering = phase === 'covering';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] pointer-events-none overflow-hidden"
    >
      {/* Secondary honey-amber accent sheet trailing slightly behind */}
      <div
        className={`absolute inset-0 bg-[#F6A01A] ${
          isCovering ? 'animate-flap-in' : 'animate-flap-out'
        }`}
        style={{ animationDelay: isCovering ? '0ms' : '65ms' }}
      />

      {/* Primary warm apricot curtain sheet with centered BeeVrac seal */}
      <div
        className={`absolute inset-0 bg-[#FED6A2] border-y-2 border-[#262322] flex flex-col items-center justify-center gap-4 ${
          isCovering ? 'animate-flap-in' : 'animate-flap-out'
        }`}
        style={{ animationDelay: isCovering ? '55ms' : '0ms' }}
      >
        <BeeVracCrest variant="circle" className="scale-95" />
        {targetLabel && (
          <span className="font-script-beevrac text-[32px] font-bold text-[#262322] leading-none">
            {targetLabel}
          </span>
        )}
      </div>
    </div>
  );
}
