import React from 'react';
import { SceneController } from './SceneController';
import { Scene01Opening } from './Scene01Opening';
import { Scene02Identity } from './Scene02Identity';
import { Scene03About } from './Scene03About';
import { Scene04Projects } from './Scene04Projects';
import { Scene05Skills } from './Scene05Skills';
import { Scene06Contact } from './Scene06Contact';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface CinematicPortfolioProps {
  onActiveSectionChange?: (section: string) => void;
  onViewProjectDetail?: (id: string) => void;
}

const clamp = (v: number, min = 0, max = 1): number => Math.max(min, Math.min(max, v));
const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

export const CinematicPortfolio: React.FC<CinematicPortfolioProps> = ({
  onViewProjectDetail,
}) => {
  const reducedMotion = useReducedMotion();

  return (
    <SceneController>
      {({ globalProgress, sceneProgress }) => {
        // Compute crossfade & spatially connected transforms for all 6 scenes
        const p = globalProgress;

        // 1. Scene 01 Opening (0.00 -> 0.14)
        const s1Active = p < 0.165;
        const s1Out = smoothstep(0.12, 0.155, p);
        const s1Opacity = 1 - s1Out;
        const s1Scale = reducedMotion ? 1 : 1 - s1Out * 0.05;

        // 2. Scene 02 Identity (0.14 -> 0.26)
        const s2Active = p >= 0.115 && p < 0.285;
        const s2In = smoothstep(0.115, 0.15, p);
        const s2Out = smoothstep(0.235, 0.28, p);
        const s2Opacity = p < 0.235 ? s2In : 1 - s2Out;
        const s2Y = reducedMotion ? 0 : p < 0.235 ? (1 - s2In) * 4 : -s2Out * 4;

        // 3. Scene 03 About (0.26 -> 0.40)
        // Enters smoothly from right, then glides left as Projects wipes across from the right
        const s3Active = p >= 0.235 && p < 0.43;
        const s3In = smoothstep(0.235, 0.285, p);
        const s3OutT = smoothstep(0.37, 0.425, p);
        const s3Opacity = p < 0.37 ? s3In : 1 - s3OutT * 0.65;
        const s3X = reducedMotion ? 0 : p < 0.37 ? (1 - s3In) * 6 : -s3OutT * 28;
        const s3Scale = reducedMotion ? 1 : p < 0.37 ? 1 : 1 - s3OutT * 0.04;

        // 4. Scene 04 Projects (0.40 -> 0.72)
        // Enters via a crisp right-to-left architectural wipe (no text ghosting or zIndex pop),
        // then recedes softly upward as Skills rises from below.
        const s4Active = p >= 0.368 && p < 0.752;
        const s4InT = smoothstep(0.372, 0.425, p);
        const s4OutT = smoothstep(0.695, 0.75, p);
        const s4LeftInset = (1 - s4InT) * 100;
        const s4ClipPath =
          reducedMotion || s4InT >= 0.999
            ? undefined
            : `inset(0% 0% 0% ${s4LeftInset}%)`;
        const s4Opacity = reducedMotion
          ? (p < 0.695 ? s4InT : 1 - s4OutT)
          : (p < 0.695 ? smoothstep(0.372, 0.39, p) : 1 - s4OutT * 0.55);
        const s4X = reducedMotion ? 0 : p < 0.695 ? (1 - s4InT) * 14 : 0;
        const s4Y = reducedMotion ? 0 : p < 0.695 ? 0 : -s4OutT * 7;
        const s4Scale = reducedMotion ? 1 : p < 0.695 ? 1 : 1 - s4OutT * 0.06;
        const showProjectsWipeEdge = !reducedMotion && s4InT > 0.01 && s4InT < 0.995;

        // 5. Scene 05 Skills (0.72 -> 0.86)
        // Sweeps upward as a clean vertical shutter over Projects (no text ghosting or zIndex pop),
        // then lifts inward as the Contact aperture opens.
        const s5Active = p >= 0.692 && p < 0.892;
        const s5InT = smoothstep(0.695, 0.75, p);
        const s5OutT = smoothstep(0.832, 0.886, p);
        const s5TopInset = (1 - s5InT) * 100;
        const s5ClipPath =
          reducedMotion || s5InT >= 0.999
            ? undefined
            : `inset(${s5TopInset}% 0% 0% 0%)`;
        const s5Opacity = reducedMotion
          ? (p < 0.832 ? s5InT : 1 - s5OutT)
          : (p < 0.832 ? smoothstep(0.695, 0.71, p) : 1 - smoothstep(0.838, 0.888, p));
        const s5Y = reducedMotion ? 0 : p < 0.832 ? (1 - s5InT) * 8 : -s5OutT * 10;
        const s5Scale = reducedMotion ? 1 : p < 0.832 ? 1 : 1 - s5OutT * 0.08;
        const showSkillsShutterEdge = !reducedMotion && s5InT > 0.01 && s5InT < 0.995;

        // 6. Scene 06 Contact (0.86 -> 1.00)
        // Opens from a crisp architectural center aperture over the dark Skills void.
        const s6Active = p >= 0.83;
        const s6Reveal = smoothstep(0.832, 0.892, p);
        const s6Opacity = reducedMotion ? smoothstep(0.835, 0.882, p) : smoothstep(0.832, 0.848, p);
        const s6Scale = reducedMotion ? 1 : 0.96 + s6Reveal * 0.04;
        const s6InsetY = (1 - s6Reveal) * 30;
        const s6InsetX = (1 - s6Reveal) * 16;
        const s6Radius = (1 - s6Reveal) * 20;
        const s6ClipPath =
          reducedMotion || s6Reveal >= 0.999
            ? undefined
            : `inset(${s6InsetY}% ${s6InsetX}% ${s6InsetY}% ${s6InsetX}% round ${s6Radius}px)`;
        const showApertureFrame = !reducedMotion && s6Reveal > 0.01 && s6Reveal < 0.995;

        return (
          <div className="relative w-full h-full">
            {/* ── Scene 01: Opening ── */}
            {s1Active && (
              <div
                id="home"
                className="absolute inset-0 w-full h-full will-change-transform"
                aria-hidden={p > 0.14}
                style={{
                  opacity: s1Opacity,
                  transform: `scale(${s1Scale})`,
                  pointerEvents: p <= 0.14 ? 'auto' : 'none',
                  zIndex: 10,
                }}
              >
                <Scene01Opening progress={sceneProgress('opening')} />
              </div>
            )}

            {/* ── Scene 02: Identity ── */}
            {s2Active && (
              <div
                className="absolute inset-0 w-full h-full will-change-transform"
                aria-hidden={!(p > 0.14 && p <= 0.26)}
                style={{
                  opacity: s2Opacity,
                  transform: `translate3d(0, ${s2Y}vh, 0)`,
                  pointerEvents: p > 0.14 && p <= 0.26 ? 'auto' : 'none',
                  zIndex: 12,
                }}
              >
                <Scene02Identity progress={sceneProgress('identity')} />
              </div>
            )}

            {/* ── Scene 03: About / Creative Thinking ── */}
            {s3Active && (
              <div
                id="about"
                className="absolute inset-0 w-full h-full will-change-transform"
                aria-hidden={!(p > 0.26 && p <= 0.40)}
                style={{
                  opacity: s3Opacity,
                  transform: `translate3d(${s3X}vw, 0, 0) scale(${s3Scale})`,
                  pointerEvents: p > 0.26 && p <= 0.40 ? 'auto' : 'none',
                  zIndex: 14,
                }}
              >
                <Scene03About progress={sceneProgress('about')} />
              </div>
            )}

            {/* ── Scene 04: Projects / Work Experience ── */}
            {s4Active && (
              <div
                id="projects"
                className="absolute inset-0 w-full h-full will-change-transform"
                aria-hidden={!(p > 0.40 && p <= 0.72)}
                style={{
                  opacity: s4Opacity,
                  transform: `translate3d(${s4X}vw, ${s4Y}vh, 0) scale(${s4Scale})`,
                  clipPath: s4ClipPath,
                  pointerEvents: p > 0.40 && p <= 0.72 ? 'auto' : 'none',
                  zIndex: 18,
                }}
              >
                <Scene04Projects
                  progress={sceneProgress('projects')}
                  onViewProjectDetail={onViewProjectDetail}
                />
                {showProjectsWipeEdge && (
                  <div
                    aria-hidden="true"
                    className="absolute top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#d4f522] to-transparent pointer-events-none z-40"
                    style={{ left: `${s4LeftInset}%` }}
                  />
                )}
              </div>
            )}

            {/* ── Scene 05: Technology / Skills ── */}
            {s5Active && (
              <div
                id="skills"
                className="absolute inset-0 w-full h-full will-change-transform"
                aria-hidden={!(p > 0.72 && p <= 0.86)}
                style={{
                  opacity: s5Opacity,
                  transform: `translate3d(0, ${s5Y}vh, 0) scale(${s5Scale})`,
                  clipPath: s5ClipPath,
                  pointerEvents: p > 0.72 && p <= 0.86 ? 'auto' : 'none',
                  zIndex: 22,
                }}
              >
                <Scene05Skills progress={sceneProgress('skills')} />
                {showSkillsShutterEdge && (
                  <div
                    aria-hidden="true"
                    className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-[#2563eb] via-[#d4f522] to-[#2563eb] pointer-events-none z-40"
                    style={{ top: `${s5TopInset}%` }}
                  />
                )}
              </div>
            )}

            {/* ── Scene 06: Contact / Final Scene ── */}
            {s6Active && (
              <div
                id="contact"
                className="absolute inset-0 w-full h-full will-change-transform"
                aria-hidden={p <= 0.86}
                style={{
                  opacity: s6Opacity,
                  transform: `scale(${s6Scale})`,
                  clipPath: s6ClipPath,
                  pointerEvents: p > 0.86 ? 'auto' : 'none',
                  zIndex: 26,
                }}
              >
                <Scene06Contact progress={sceneProgress('contact')} />
                {showApertureFrame && (
                  <div
                    aria-hidden="true"
                    className="absolute pointer-events-none border border-[#f54922]/55"
                    style={{
                      inset: `${s6InsetY}% ${s6InsetX}%`,
                      borderRadius: `${s6Radius}px`,
                    }}
                  />
                )}
              </div>
            )}
          </div>
        );
      }}
    </SceneController>
  );
};
