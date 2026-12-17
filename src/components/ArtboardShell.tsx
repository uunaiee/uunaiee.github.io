import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { NavigateFn, RouteId } from '../types';

export const ARTBOARD_WIDTH = 1512;
export const MOBILE_BREAKPOINT = 768;
export const ASSET_PREFIX = '/assets';

const imgHome = `${ASSET_PREFIX}/3fa517a785ea643e.png`;
const imgFabric = `${ASSET_PREFIX}/61076195c52e95d9.png`;
const imgSketch = `${ASSET_PREFIX}/1223cde1bcf9e56b.png`;
// Hidden on devices that can't hover (phones, tablets), where a tap could otherwise leave a tooltip stuck open
const NAV_TOOLTIP_CLASS =
  "pointer-events-none absolute left-0 top-full z-50 mt-[6px] whitespace-nowrap rounded-[5px] border-[2px] border-[#8A38F5] bg-white px-[8px] py-[4px] font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal] tracking-normal text-[#8A38F5] opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:hidden";

interface ArtboardContextValue {
  scale: number;
  isMobile: boolean;
  viewportWidth: number;
  scrollToArtboardY: (y: number, behavior?: ScrollBehavior) => void;
  scrollToElementId: (id: string, topOffset?: number, behavior?: ScrollBehavior) => void;
}

const ArtboardContext = createContext<ArtboardContextValue>({
  scale: 1,
  isMobile: false,
  viewportWidth: ARTBOARD_WIDTH,
  scrollToArtboardY: (y, behavior = 'smooth') => {
    window.scrollTo({ top: y, behavior });
  },
  scrollToElementId: (id, topOffset = 64, behavior = 'smooth') => {
    const el = document.getElementById(id);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    window.scrollTo({
      top: Math.max(0, Math.round(window.scrollY + rect.top - topOffset)),
      behavior,
    });
  },
});

export function useArtboard() {
  return useContext(ArtboardContext);
}

interface FixedNavConfig {
  showHome?: boolean;
  homeTop?: number;
  backTarget?: {
    route: RouteId;
    icon: 'fabric' | 'sketch';
    label: string;
  };
  showTop?: boolean;
  topLeft?: number;
  topWidth?: number;
  topHeight?: number;
  topCentered?: boolean;
  /** Whether the nav icons stay fixed to the viewport while scrolling (matches Figma fixedCount) */
  fixed?: boolean;
}

interface ArtboardShellProps {
  height: number;
  nodeId: string;
  name: string;
  onNavigate: NavigateFn;
  nav?: FixedNavConfig;
  mobileContent?: ReactNode;
  /** Let sticky colored gradient bars sit behind the mobile nav bar instead of a white bar */
  mobileNavTransparent?: boolean;
  children: ReactNode;
}

export default function ArtboardShell({
  height,
  nodeId,
  name,
  onNavigate,
  nav,
  mobileContent,
  mobileNavTransparent = false,
  children,
}: ArtboardShellProps) {
  const [viewportWidth, setViewportWidth] = useState<number>(() => {
    if (typeof window === 'undefined') return ARTBOARD_WIDTH;
    return document.documentElement.clientWidth || window.innerWidth;
  });

  useEffect(() => {
    const update = () => {
      const w = document.documentElement.clientWidth || window.innerWidth;
      setViewportWidth(w);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const isMobile = viewportWidth < MOBILE_BREAKPOINT;
  const scale = viewportWidth < ARTBOARD_WIDTH ? viewportWidth / ARTBOARD_WIDTH : 1;

  const scrollToArtboardY = (y: number, behavior: ScrollBehavior = 'smooth') => {
    window.scrollTo({
      top: Math.max(0, Math.round(y * scale)),
      behavior,
    });
  };

  const scrollToElementId = (
    id: string,
    topOffset = 64,
    behavior: ScrollBehavior = 'smooth'
  ) => {
    const el = document.getElementById(id);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    window.scrollTo({
      top: Math.max(0, Math.round(window.scrollY + rect.top - topOffset)),
      behavior,
    });
  };

  const renderNavControls = () => {
    if (!nav) return null;
    return (
      <>
        {nav.showHome && (
          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="Home"
            className="group pointer-events-auto absolute left-0 size-[33px] cursor-pointer border-0 bg-transparent p-0"
            style={{ top: nav.homeTop ?? 0 }}
            data-node-id="104:307"
          >
            <img
              alt=""
              className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
              src={imgHome}
            />
            <span
              role="tooltip"
              className={NAV_TOOLTIP_CLASS}
            >
              Home
            </span>
          </button>
        )}

        {nav.backTarget && nav.backTarget.icon === 'fabric' && (
          <button
            type="button"
            onClick={() => onNavigate(nav.backTarget!.route)}
            aria-label="Textile development"
            className="group pointer-events-auto absolute left-[42px] top-[3px] size-[27px] cursor-pointer border-0 bg-transparent p-0"
            data-node-id="630:184"
          >
            <img
              alt=""
              className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
              src={imgFabric}
            />
            <span
              role="tooltip"
              className={NAV_TOOLTIP_CLASS}
            >
              Textile development
            </span>
          </button>
        )}

        {nav.backTarget && nav.backTarget.icon === 'sketch' && (
          <button
            type="button"
            onClick={() => onNavigate(nav.backTarget!.route)}
            aria-label="Design"
            className="group pointer-events-auto absolute left-[42px] top-[4px] size-[29px] cursor-pointer border-0 bg-transparent p-0"
            data-node-id="765:1743"
          >
            <img
              alt=""
              className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
              src={imgSketch}
            />
            <span
              role="tooltip"
              className={NAV_TOOLTIP_CLASS}
            >
              Design
            </span>
          </button>
        )}

        {nav.showTop && (
          <button
            type="button"
            onClick={() => scrollToArtboardY(0, 'smooth')}
            aria-label="Back to top"
            className="pointer-events-auto absolute top-0 cursor-pointer bg-transparent p-0 border-0"
            style={{
              left: nav.topLeft ?? 1473,
              width: nav.topWidth ?? 39,
              height: nav.topHeight ?? 22,
            }}
            data-node-id="377:690"
          >
            <span
              className={`block size-full font-['Helvetica:Regular'] text-[20px] leading-[normal] not-italic text-black underline decoration-solid [text-underline-position:from-font] ${
                nav.topCentered ? 'text-center' : 'text-left'
              }`}
            >
              Top
            </span>
          </button>
        )}
      </>
    );
  };

  const renderMobileNavBar = () => {
    if (!nav) return null;
    return (
      <header
        className={`fixed inset-x-0 top-0 z-50 flex h-[56px] items-center justify-between px-[10px] ${
          mobileNavTransparent
            ? 'pointer-events-none bg-transparent'
            : 'bg-white/92 backdrop-blur-[4px]'
        }`}
      >
        <div className="flex items-center gap-[6px]">
          {nav.showHome && (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="Home"
              className="pointer-events-auto flex size-[44px] cursor-pointer items-center justify-center border-0 bg-transparent p-0"
              data-node-id="104:307"
            >
              <img
                alt=""
                className="pointer-events-none size-[34px] object-contain"
                src={imgHome}
              />
            </button>
          )}

          {nav.backTarget && nav.backTarget.icon === 'fabric' && (
            <button
              type="button"
              onClick={() => onNavigate(nav.backTarget!.route)}
              aria-label="Textile development"
              className="pointer-events-auto flex size-[44px] cursor-pointer items-center justify-center border-0 bg-transparent p-0"
              data-node-id="630:184"
            >
              <img
                alt=""
                className="pointer-events-none size-[30px] object-contain"
                src={imgFabric}
              />
            </button>
          )}

          {nav.backTarget && nav.backTarget.icon === 'sketch' && (
            <button
              type="button"
              onClick={() => onNavigate(nav.backTarget!.route)}
              aria-label="Design"
              className="pointer-events-auto flex size-[44px] cursor-pointer items-center justify-center border-0 bg-transparent p-0"
              data-node-id="765:1743"
            >
              <img
                alt=""
                className="pointer-events-none size-[32px] object-contain"
                src={imgSketch}
              />
            </button>
          )}
        </div>

        {nav.showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="pointer-events-auto flex h-[44px] min-w-[48px] cursor-pointer items-center justify-end border-0 bg-transparent px-[6px] font-['Helvetica:Regular'] text-[18px] not-italic leading-none text-black underline decoration-solid [text-underline-position:from-font]"
            data-node-id="377:690"
          >
            Top
          </button>
        )}
      </header>
    );
  };

  if (isMobile && mobileContent) {
    return (
      <ArtboardContext.Provider
        value={{ scale, isMobile, viewportWidth, scrollToArtboardY, scrollToElementId }}
      >
        <div
          className="relative min-h-dvh w-full bg-white text-black"
          data-node-id={nodeId}
          data-name={name}
        >
          {renderMobileNavBar()}
          {mobileContent}
        </div>
      </ArtboardContext.Provider>
    );
  }

  return (
    <ArtboardContext.Provider
      value={{ scale, isMobile, viewportWidth, scrollToArtboardY, scrollToElementId }}
    >
      <div className="min-h-screen w-full bg-white">
        <div
          className="relative mx-auto bg-white"
          style={{
            width: ARTBOARD_WIDTH,
            height,
            zoom: scale,
          }}
          data-node-id={nodeId}
          data-name={name}
        >
          {children}
          {nav && !nav.fixed && (
            <div className="pointer-events-none absolute inset-x-0 top-0 z-40 h-[40px]">
              {renderNavControls()}
            </div>
          )}
        </div>

        {nav && nav.fixed && (
          <div
            className="pointer-events-none fixed top-0 left-1/2 z-50 h-[44px] -translate-x-1/2"
            style={{
              width: ARTBOARD_WIDTH,
              zoom: scale,
            }}
          >
            {renderNavControls()}
          </div>
        )}
      </div>
    </ArtboardContext.Provider>
  );
}