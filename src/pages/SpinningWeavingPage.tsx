import { useState } from 'react';
import ArtboardShell, { ASSET_PREFIX } from '../components/ArtboardShell';
import type { NavigateFn } from '../types';

const imgImg73922 = `${ASSET_PREFIX}/f8a0b159a83689df.webp`;
const imgImg71852 = `${ASSET_PREFIX}/4330efcd2a38f78a.webp`;
const imgImg96801 = `${ASSET_PREFIX}/e4424c4b9e562543.webp`;
const imgImg71051 = `${ASSET_PREFIX}/6e1f3595cc3f08f0.webp`;
const imgImg75882 = `${ASSET_PREFIX}/bf19308441d1b7de.webp`;
const imgRectangle3 = `${ASSET_PREFIX}/bdf79c8a489ca913.png`;
const imgImg96771 = `${ASSET_PREFIX}/bf959ace96ae61ef.webp`;
const imgImg71011 = `${ASSET_PREFIX}/6c95c0456ceff1ed.webp`;
const imgRectangle4 = `${ASSET_PREFIX}/a2d3c4e762edcf1c.png`;
const imgImg74092 = `${ASSET_PREFIX}/947a70a2864aa16b.webp`;
const imgImg75892 = `${ASSET_PREFIX}/afdfb7b210cf189c.webp`;

interface SpinningWeavingPageProps {
  onNavigate: NavigateFn;
}

export default function SpinningWeavingPage({ onNavigate }: SpinningWeavingPageProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const bindHover = (id: string) => ({
    onMouseEnter: () => setHoveredId(id),
    onMouseLeave: () => setHoveredId((prev) => (prev === id ? null : prev)),
    onFocus: () => setHoveredId(id),
    onBlur: () => setHoveredId((prev) => (prev === id ? null : prev)),
  });

  const mobileContent = (
    <main className="w-full bg-white pb-[52px]">
      {/* SPINNING + WEAVING SECTION */}
      <section className="relative">
        <div className="sticky top-0 z-30 h-[56px] w-full">
          <img alt="" className="pointer-events-none size-full object-cover" src={imgRectangle3} />
        </div>

        <div className="mx-auto max-w-[430px] px-[16px] pt-[12px]">
          <h1
            className="font-['Doto:SemiBold'] text-[44px] font-semibold leading-[44px] text-black"
            style={{ fontVariationSettings: '"ROND" 0' }}
          >
            Spinning +<br />
            Weaving
          </h1>
          <p className="mt-[10px] font-['Helvetica:Regular'] text-[15px] not-italic text-black">
            10.24.2024 – present
          </p>

          <div className="mt-[14px] space-y-[12px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
            <p>
              Since October 2024, I’ve been spinning yarn with intention of weaving it in the future.
            </p>
            <p>
              As of October 2026, I’ve begun weaving test samples at the Kala Art Institute in Berkeley, CA
            </p>
          </div>

          <p className="mt-[14px] font-['Helvetica:Regular'] text-[13px] not-italic text-black/65">
            (Tap images for details &amp; zoom)
          </p>

          <div className="mt-[12px] grid grid-cols-2 gap-[12px]">
            {/* 1. Drop spindle */}
            <button
              type="button"
              onClick={() => setHoveredId((prev) => (prev === '82:229' ? null : '82:229'))}
              className="block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
            >
              <span className="mb-[4px] block font-['Helvetica:Regular'] text-[18px] text-black">1.</span>
              <div className="relative aspect-[296/390] w-full overflow-hidden">
                <img
                  loading="lazy"
                  decoding="async"
                  alt="Spinning cashmere fiber with a drop spindle"
                  className="pointer-events-none absolute left-[-11.8%] top-[-13.21%] h-[113.21%] w-[111.8%] max-w-none"
                  src={imgImg96771}
                />
                {hoveredId === '82:229' && (
                  <div className="absolute inset-0 flex items-end bg-black/45 p-[10px]">
                    <p className="font-['Helvetica:Regular'] text-[13px] not-italic leading-[1.35] text-white">
                      Spinning of the cashmere fiber with a drop spindle
                    </p>
                  </div>
                )}
              </div>
            </button>

            {/* 2. Unwound yarn (macro-zoom) */}
            <button
              type="button"
              onClick={() => toggleExpand('172:248')}
              aria-pressed={!!expanded['172:248']}
              className="block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
            >
              <span className="mb-[4px] block font-['Helvetica:Regular'] text-[18px] text-black">2.</span>
              <div className="relative aspect-[296/394] w-full overflow-hidden bg-white">
                <img
                  loading="lazy"
                  decoding="async"
                  alt="Unwound handspun yarn"
                  className="pointer-events-none absolute max-w-none transition-all duration-300 ease-in"
                  style={
                    expanded['172:248']
                      ? { width: '235.21%', height: '238%', left: '-63.12%', top: '-72.83%' }
                      : { width: '122.37%', height: '123.82%', left: '0%', top: '-23.39%' }
                  }
                  src={imgImg96801}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-[8px]">
                  <p className="font-['Helvetica:Regular'] text-[12px] not-italic leading-[1.3] text-white">
                    Unwound yarn {expanded['172:248'] ? '(Tap to reset)' : '(Tap to expand)'}
                  </p>
                </div>
              </div>
            </button>

            {/* 3. Creating warp */}
            <button
              type="button"
              onClick={() => setHoveredId((prev) => (prev === '82:232' ? null : '82:232'))}
              className="block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
            >
              <span className="mb-[4px] block font-['Helvetica:Regular'] text-[18px] text-black">3.</span>
              <div className="relative aspect-[296/394] w-full overflow-hidden">
                <img
                  loading="lazy"
                  decoding="async"
                  alt="Creating the warp before weaving"
                  className="pointer-events-none size-full object-cover"
                  src={imgImg71011}
                />
                {hoveredId === '82:232' && (
                  <div className="absolute inset-0 flex items-end bg-black/45 p-[10px]">
                    <p className="font-['Helvetica:Regular'] text-[13px] not-italic leading-[1.35] text-white">
                      Creating the warp before weaving
                    </p>
                  </div>
                )}
              </div>
            </button>

            {/* 4. In progress weaving sample (macro-zoom) */}
            <button
              type="button"
              onClick={() => toggleExpand('160:199')}
              aria-pressed={!!expanded['160:199']}
              className="block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
            >
              <span className="mb-[4px] block font-['Helvetica:Regular'] text-[18px] text-black">4.</span>
              <div className="relative aspect-[296/394] w-full overflow-hidden bg-white">
                <img
                  loading="lazy"
                  decoding="async"
                  alt="In progress weaving sample on loom"
                  className="pointer-events-none absolute max-w-none transition-all duration-300 ease-out"
                  style={
                    expanded['160:199']
                      ? { width: '340%', height: '340%', left: '-99.69%', top: '-174.73%' }
                      : { width: '100%', height: '100%', left: '0%', top: '0%' }
                  }
                  src={imgImg71051}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-[8px]">
                  <p className="font-['Helvetica:Regular'] text-[12px] not-italic leading-[1.3] text-white">
                    In progress weaving sample {expanded['160:199'] ? '(Tap to reset)' : '(Tap to expand)'}
                  </p>
                </div>
              </div>
            </button>
          </div>

          {/* 5. First weaving sample (macro-zoom, rotated 90deg matching desktop) */}
          <div className="mt-[14px]">
            <span className="mb-[4px] block font-['Helvetica:Regular'] text-[18px] text-black">5.</span>
            <button
              type="button"
              onClick={() => toggleExpand('144:146')}
              aria-pressed={!!expanded['144:146']}
              className="relative mx-auto block w-[230px] cursor-pointer overflow-hidden border-0 bg-white p-0 text-left"
              style={{ height: 306 }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex-none rotate-90">
                  <div className="relative overflow-hidden" style={{ width: 306, height: 230 }}>
                    <img
                      loading="lazy"
                      decoding="async"
                      alt="My first weaving sample using various handspun yarns"
                      className="pointer-events-none absolute max-w-none transition-all duration-300 ease-in"
                      style={
                        expanded['144:146']
                          ? { width: '161%', height: '161%', left: '-42.75%', top: '-36.95%' }
                          : { width: '102.83%', height: '103%', left: '-1.13%', top: '-1.96%' }
                      }
                      src={imgImg75882}
                    />
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-[10px]">
                <p className="font-['Helvetica:Regular'] text-[13px] not-italic leading-[1.35] text-white">
                  My first weaving sample using various handspun yarns{' '}
                  {expanded['144:146'] ? '(Tap to reset)' : '(Tap to expand)'}
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* SHIFU SECTION */}
      <section className="relative mt-[44px]">
        <div className="sticky top-0 z-[31] h-[56px] w-full">
          <img alt="" className="pointer-events-none size-full object-cover" src={imgRectangle4} />
        </div>

        <div className="mx-auto max-w-[430px] px-[16px] pt-[12px]">
          <h2
            className="font-['Doto:SemiBold'] text-[52px] font-semibold leading-[52px] text-black"
            style={{ fontVariationSettings: '"ROND" 0' }}
          >
            Shifu
          </h2>
          <p className="mt-[8px] font-['Helvetica:Regular'] text-[15px] not-italic text-black">
            09.14.2026 – present
          </p>
          <p className="mt-[14px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
            Shifu (紙布) is a fabric from Japan woven using washi paper thread as the weft. Since September 2026, I’ve been weaving various shifu samples using Japanese paper yarn in order to explore texture and structure variances.
          </p>

          <div className="mt-[18px] grid grid-cols-2 gap-[12px]">
            {/* Washi yarn cone */}
            <button
              type="button"
              onClick={() => setHoveredId((prev) => (prev === '100:275' ? null : '100:275'))}
              className="relative block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
            >
              <div className="relative aspect-[331/441] w-full overflow-hidden">
                <img loading="lazy" decoding="async" alt="Washi paper yarn spool" className="pointer-events-none size-full object-cover" src={imgImg75892} />
                {hoveredId === '100:275' && (
                  <div className="absolute inset-0 flex items-end bg-black/50 p-[10px]">
                    <p className="font-['Helvetica:Regular'] text-[13px] not-italic leading-[1.35] text-white">
                      Washi yarn from Eisuke Matsuhisa paper house in Gifu, Japan
                    </p>
                  </div>
                )}
              </div>
            </button>

            {/* Preparing warp */}
            <button
              type="button"
              onClick={() => setHoveredId((prev) => (prev === '100:273' ? null : '100:273'))}
              className="relative block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
            >
              <div className="relative aspect-[250/326] w-full overflow-hidden">
                <img loading="lazy" decoding="async" alt="Preparing the warp for shifu" className="pointer-events-none size-full object-cover" src={imgImg74092} />
                {hoveredId === '100:273' && (
                  <div className="absolute inset-0 flex items-end bg-black/50 p-[10px]">
                    <p className="font-['Helvetica:Regular'] text-[13px] not-italic leading-[1.35] text-white">
                      Preparing the warp
                    </p>
                  </div>
                )}
              </div>
            </button>

            {/* Silk warp + washi weft (macro-zoom) */}
            <button
              type="button"
              onClick={() => toggleExpand('172:300')}
              aria-pressed={!!expanded['172:300']}
              className="relative block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
            >
              <div className="relative aspect-[317/422] w-full overflow-hidden bg-white">
                <img
                  loading="lazy"
                  decoding="async"
                  alt="Sample woven with a silk warp and washi weft"
                  className="pointer-events-none absolute max-w-none transition-all duration-300 ease-in"
                  style={
                    expanded['172:300']
                      ? { width: '300%', height: '299.84%', left: '-136.82%', top: '-99.98%' }
                      : { width: '124.14%', height: '124.07%', left: '-23.42%', top: '-16.02%' }
                  }
                  src={imgImg71852}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-[8px]">
                  <p className="font-['Helvetica:Regular'] text-[12px] not-italic leading-[1.3] text-white">
                    Sample woven with a silk warp and washi weft{' '}
                    {expanded['172:300'] ? '(Tap to reset)' : '(Tap to expand)'}
                  </p>
                </div>
              </div>
            </button>

            {/* 100% washi sample (macro-zoom) */}
            <button
              type="button"
              onClick={() => toggleExpand('172:302')}
              aria-pressed={!!expanded['172:302']}
              className="relative block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
            >
              <div className="relative aspect-[316/422] w-full overflow-hidden bg-white">
                <img
                  loading="lazy"
                  decoding="async"
                  alt="100% washi fabric sample"
                  className="pointer-events-none absolute max-w-none transition-all duration-300 ease-in"
                  style={
                    expanded['172:302']
                      ? { width: '260%', height: '260%', left: '-107.04%', top: '-121.33%' }
                      : { width: '100%', height: '100%', left: '0%', top: '0%' }
                  }
                  src={imgImg73922}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-[8px]">
                  <p className="font-['Helvetica:Regular'] text-[12px] not-italic leading-[1.3] text-white">
                    100% washi fabric sample{' '}
                    {expanded['172:302'] ? '(Tap to reset)' : '(Tap to expand)'}
                  </p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </section>
    </main>
  );

  return (
    <ArtboardShell
      height={3274}
      nodeId="82:221"
      name="Spinning + weaving"
      onNavigate={onNavigate}
      nav={{
        showHome: true,
        backTarget: {
          route: 'textile',
          icon: 'fabric',
          label: 'Back to Textile Development',
        },
        fixed: true,
      }}
      mobileNavTransparent
      mobileContent={mobileContent}
    >
      {/* Sticky gradient bar: Spinning + Weaving */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 top-0 z-30 h-[3274px]"
        data-node-id="82:266"
      >
        <div className="sticky top-0 h-[83px] w-[1512px]">
          <img
            alt=""
            className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
            src={imgRectangle3}
          />
        </div>
      </div>

      <div
        className="absolute left-[34px] top-[107px] h-[188px] w-[1034px] [word-break:break-word] font-['Doto:SemiBold'] text-[96px] font-semibold leading-[0] text-black"
        data-node-id="82:223"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        <p className="mb-0 leading-[96px]">Spinning +</p>
        <p className="leading-[96px]">Weaving</p>
      </div>

      <p
        className="absolute left-[34px] top-[336px] h-[36px] w-[444px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black"
        data-node-id="82:224"
      >
        10.24.2024 – present
      </p>

      {/* 1. Drop spindle (82:229) + Overlay 127:392 at (11, 239) */}
      <div
        className="absolute left-[84px] top-[490px] h-[390px] w-[296px] cursor-default outline-none"
        data-node-id="82:229"
        data-name="IMG_9677 1"
        tabIndex={0}
        onClick={() => setHoveredId((prev) => (prev === '82:229' ? null : '82:229'))}
        {...bindHover('82:229')}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            loading="lazy"
            decoding="async"
            alt="Spinning cashmere fiber with a drop spindle"
            className="absolute left-[-11.8%] top-[-13.21%] h-[113.21%] w-[111.8%] max-w-none"
            src={imgImg96771}
          />
        </div>
        {hoveredId === '82:229' && (
          <div
            className="pointer-events-none absolute left-[11px] top-[239px] z-20 h-[141px] w-[194px]"
            data-node-id="127:392"
          >
            <p className="absolute left-0 top-0 w-[182px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-white">
              Spinning of the cashmere fiber with a drop spindle
            </p>
          </div>
        )}
      </div>

      {/* 3. Creating warp (82:232) + Overlay 127:395 at (117, 197) */}
      <div
        className="absolute left-[1152px] top-[673px] h-[394px] w-[296px] cursor-default outline-none"
        data-node-id="82:232"
        data-name="IMG_7101 1"
        tabIndex={0}
        onClick={() => setHoveredId((prev) => (prev === '82:232' ? null : '82:232'))}
        {...bindHover('82:232')}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            loading="lazy"
            decoding="async"
            alt="Creating the warp before weaving"
            className="absolute left-0 top-0 size-full max-w-none"
            src={imgImg71011}
          />
        </div>
        {hoveredId === '82:232' && (
          <div
            className="pointer-events-none absolute left-[117px] top-[197px] z-20 h-[141px] w-[194px]"
            data-node-id="127:395"
          >
            <p className="absolute left-0 top-0 w-[208px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-white">
              Creating the warp before weaving
            </p>
          </div>
        )}
      </div>

      {/* Numbers 1–5 */}
      <p
        className="absolute left-[20px] top-[490px] h-[54px] w-[48px] [word-break:break-word] font-['Helvetica:Regular'] text-[32px] not-italic leading-[normal] text-black"
        data-node-id="82:257"
      >
        1.
      </p>
      <p
        className="absolute left-[563px] top-[513px] h-[45px] w-[39px] [word-break:break-word] font-['Helvetica:Regular'] text-[32px] not-italic leading-[normal] text-black"
        data-node-id="82:258"
      >
        2.
      </p>
      <p
        className="absolute left-[202px] top-[1041px] h-[54px] w-[47px] [word-break:break-word] font-['Helvetica:Regular'] text-[32px] not-italic leading-[normal] text-black"
        data-node-id="82:262"
      >
        4.
      </p>
      <p
        className="absolute left-[966px] top-[1355px] h-[53px] w-[46px] [word-break:break-word] font-['Helvetica:Regular'] text-[32px] not-italic leading-[normal] text-black"
        data-node-id="82:264"
      >
        5.
      </p>
      <p
        className="absolute left-[1088px] top-[673px] h-[53px] w-[48px] [word-break:break-word] font-['Helvetica:Regular'] text-[32px] not-italic leading-[normal] text-black"
        data-node-id="82:260"
      >
        3.
      </p>

      <div
        className="absolute left-[811px] top-[221px] w-[568px] whitespace-pre-wrap [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[0] text-black"
        data-node-id="82:251"
      >
        <p className="mb-0 leading-[normal]">
          Since October 2024, I’ve been spinning yarn with the end goal of with weaving it in the future.
        </p>
        <p className="mb-0 leading-[normal]">&#8203;</p>
        <p className="leading-[normal]">
          As of October 2026, I’ve woven various test samples at the Kala Art Institute in Berkeley, CA
        </p>
      </div>

      <div
        className="animate-figma-hint-fade pointer-events-none absolute left-[1152px] top-[536px] h-[86px] w-[360px]"
        data-node-id="82:254"
        data-name="blah jdhgsukjghb"
      >
        <p
          className="absolute inset-0 [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black"
          data-node-id="I82:254;58:163"
        >
          (Hover images for details)
        </p>
      </div>

      {/* Sticky gradient bar: Shifu */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 top-[1876px] z-[31] h-[1398px]"
        data-node-id="100:270"
      >
        <div className="sticky top-0 h-[83px] w-[1512px]">
          <img
            alt=""
            className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
            src={imgRectangle4}
          />
        </div>
      </div>

      {/* Shifu Preparing the warp (100:273) + Overlay 172:308 at (28, 59) */}
      <div
        className="absolute left-[669px] top-[2269px] h-[326px] w-[250px] cursor-default outline-none"
        data-node-id="100:273"
        data-name="IMG_7409 2"
        tabIndex={0}
        onClick={() => setHoveredId((prev) => (prev === '100:273' ? null : '100:273'))}
        {...bindHover('100:273')}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            loading="lazy"
            decoding="async"
            alt="Preparing the warp for shifu"
            className="absolute left-0 top-0 size-full max-w-none"
            src={imgImg74092}
          />
        </div>
        {hoveredId === '100:273' && (
          <div
            className="pointer-events-none absolute left-[28px] top-[59px] z-20 h-[25px] w-[171px]"
            data-node-id="172:308"
          >
            <p className="absolute left-0 top-0 w-[208px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-white">
              Preparing the warp
            </p>
          </div>
        )}
      </div>

      {/* Shifu Washi yarn cone (100:275) + Overlay 172:270 at (-54, 0) */}
      <div
        className="absolute left-[140px] top-[2197px] h-[441px] w-[331px] cursor-default outline-none"
        data-node-id="100:275"
        data-name="IMG_7589 2"
        tabIndex={0}
        onClick={() => setHoveredId((prev) => (prev === '100:275' ? null : '100:275'))}
        {...bindHover('100:275')}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            loading="lazy"
            decoding="async"
            alt="Washi paper yarn spool"
            className="absolute left-0 top-0 size-full max-w-none"
            src={imgImg75892}
          />
        </div>
        {hoveredId === '100:275' && (
          <div
            className="pointer-events-none absolute left-[-54px] top-0 z-20 h-[257px] w-[391px]"
            data-node-id="172:270"
          >
            <p className="absolute left-[75px] top-[23px] w-[173px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-white">
              Washi yarn from Eisuke Matsuhisa paper house in Gifu, Japan
            </p>
          </div>
        )}
      </div>

      <p
        className="absolute left-[62px] top-[1959px] h-[158px] w-[615px] [word-break:break-word] font-['Doto:SemiBold'] text-[96px] font-semibold leading-[96px] text-black"
        data-node-id="104:300"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        Shifu
      </p>

      {/* 5. First weaving sample (Frame3: 144:146) — hover dissolve + click macro-zoom */}
      <div
        className="absolute left-[1032px] top-[1358px] h-[394px] w-[296px] overflow-clip"
        data-node-id="144:146"
        {...bindHover('144:146')}
      >
        <button
          type="button"
          onClick={() => toggleExpand('144:146')}
          aria-label="My first weaving sample using various handspun yarns — click to expand"
          aria-pressed={!!expanded['144:146']}
          className="absolute left-0 top-0 block h-[394px] w-[296px] cursor-pointer overflow-clip border-0 bg-white p-0"
          data-node-id="133:402"
        >
          <div className="absolute left-0 top-0 flex h-[394px] w-[295px] items-center justify-center">
            <div className="flex-none rotate-90">
              <div className="relative h-[295px] w-[394px]" data-name="IMG_7588 2">
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt="My first weaving sample using various handspun yarns"
                    className="absolute max-w-none transition-all duration-300 ease-in"
                    style={
                      expanded['144:146']
                        ? { width: '161%', height: '161%', left: '-42.75%', top: '-36.95%' }
                        : { width: '102.83%', height: '103%', left: '-1.13%', top: '-1.96%' }
                    }
                    src={imgImg75882}
                  />
                </div>
              </div>
            </div>
          </div>
        </button>
        <div
          className="pointer-events-none absolute left-[24px] top-[22px] h-[328px] w-[249px] overflow-clip transition-opacity duration-500 ease-out"
          style={{ opacity: hoveredId === '144:146' ? 1 : 0 }}
          data-node-id="133:415"
        >
          <div className="absolute left-0 top-0 h-[201px] w-[208px] whitespace-pre-wrap [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[0] text-white">
            <p className="mb-0 leading-[normal]">{`My first weaving `}</p>
            <p className="mb-0 leading-[normal]">sample using various handspun yarns</p>
            <p className="mb-0 leading-[normal]">&#8203;</p>
            <p className="leading-[normal]">(Click to expand)</p>
          </div>
        </div>
      </div>

      {/* 4. In progress weaving sample (160:199) — hover dissolve + click macro-zoom */}
      <div
        className="absolute left-[249px] top-[1022px] h-[431px] w-[340px] overflow-clip"
        data-node-id="160:199"
        {...bindHover('160:199')}
      >
        <button
          type="button"
          onClick={() => toggleExpand('160:199')}
          aria-label="In progress weaving sample — click to expand"
          aria-pressed={!!expanded['160:199']}
          className="absolute left-[17px] top-[19px] block h-[394px] w-[296px] cursor-pointer overflow-hidden border-0 bg-transparent p-0"
          data-node-id="160:200"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              loading="lazy"
              decoding="async"
              alt="In progress weaving sample on loom"
              className="absolute max-w-none transition-all duration-300 ease-out"
              style={
                expanded['160:199']
                  ? { width: '340%', height: '340%', left: '-99.69%', top: '-174.73%' }
                  : { width: '100%', height: '100%', left: '0%', top: '0%' }
              }
              src={imgImg71051}
            />
          </div>
        </button>
        <div
          className="pointer-events-none absolute left-[27px] top-[35px] h-[378px] w-[276px] overflow-clip transition-opacity duration-500 ease-out"
          style={{ opacity: hoveredId === '160:199' ? 1 : 0 }}
          data-node-id="160:201"
        >
          <div className="absolute left-0 top-0 h-[201px] w-[208px] whitespace-pre-wrap [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[0] text-white">
            <p className="mb-0 leading-[normal]">&#8203;</p>
            <p className="mb-0 leading-[normal]">In progress weaving sample</p>
            <p className="mb-0 leading-[normal]">&#8203;</p>
            <p className="leading-[normal]">(Click to expand)</p>
          </div>
        </div>
      </div>

      {/* 2. Unwound yarn (172:248 + 172:259) — hover dissolve + click macro-zoom */}
      <div
        className="absolute left-[619px] top-[513px] h-[394px] w-[296px]"
        {...bindHover('172:248')}
      >
        <button
          type="button"
          onClick={() => toggleExpand('172:248')}
          aria-label="Unwound yarn — click to expand"
          aria-pressed={!!expanded['172:248']}
          className="absolute inset-0 block cursor-pointer overflow-clip border-0 bg-white p-0"
          data-node-id="172:248"
        >
          <div className="absolute left-0 top-0 h-[390px] w-[297px]" data-name="IMG_9680 1">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <img
                loading="lazy"
                decoding="async"
                alt="Unwound handspun yarn"
                className="absolute max-w-none transition-all duration-300 ease-in"
                style={
                  expanded['172:248']
                    ? { width: '235.21%', height: '238%', left: '-63.12%', top: '-72.83%' }
                    : { width: '122.37%', height: '123.82%', left: '0%', top: '-23.39%' }
                }
                src={imgImg96801}
              />
            </div>
          </div>
        </button>
        <div
          className="pointer-events-none absolute left-[17px] top-[17px] h-[350px] w-[262px] overflow-clip transition-opacity duration-500 ease-out"
          style={{ opacity: hoveredId === '172:248' ? 1 : 0 }}
          data-node-id="172:259"
        >
          <div className="absolute left-0 top-0 h-[201px] w-[208px] whitespace-pre-wrap [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[0] text-white">
            <p className="mb-0 leading-[normal]">&#8203;</p>
            <p className="mb-0 leading-[normal]">&#8203;</p>
            <p className="mb-0 leading-[normal]">&#8203;</p>
            <p className="mb-0 leading-[normal]">&#8203;</p>
            <p className="mb-0 leading-[normal]">&#8203;</p>
            <p className="mb-0 leading-[normal]">
              Unwound yarn
              <br aria-hidden="true" />
              <br aria-hidden="true" />
            </p>
            <p className="leading-[normal]">(Click to expand)</p>
          </div>
        </div>
      </div>

      <p
        className="absolute left-[794px] top-[2091px] w-[450px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black"
        data-node-id="172:266"
      >
        Shifu (紙布) is a fabric from Japan woven using washi paper thread as the weft. Since September 2026, I’ve been weaving various shifu samples using Japanese paper yarn in order to explore texture and structure variances.
      </p>

      <p
        className="absolute left-[62px] top-[2094px] h-[29px] w-[466px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black"
        data-node-id="172:267"
      >
        09.14.2026 – present
      </p>

      {/* Shifu silk warp + washi weft (172:300 + 172:304) */}
      <div
        className="absolute left-[343px] top-[2746px] h-[514px] w-[334px]"
        {...bindHover('172:300')}
      >
        <button
          type="button"
          onClick={() => toggleExpand('172:300')}
          aria-label="Sample woven with a silk warp and washi weft — click to expand"
          aria-pressed={!!expanded['172:300']}
          className="absolute inset-0 block cursor-pointer overflow-clip border-0 bg-white p-0"
          data-node-id="172:300"
        >
          <div className="absolute left-0 top-0 h-[422px] w-[317px]" data-name="IMG_7185 2">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <img
                loading="lazy"
                decoding="async"
                alt="Sample woven with a silk warp and washi weft"
                className="absolute max-w-none transition-all duration-300 ease-in"
                style={
                  expanded['172:300']
                    ? { width: '300%', height: '299.84%', left: '-136.82%', top: '-99.98%' }
                    : { width: '124.14%', height: '124.07%', left: '-23.42%', top: '-16.02%' }
                }
                src={imgImg71852}
              />
            </div>
          </div>
        </button>
        <div
          className="pointer-events-none absolute left-[18px] top-[21px] h-[379px] w-[282px] overflow-clip transition-opacity duration-500 ease-out"
          style={{ opacity: hoveredId === '172:300' ? 1 : 0 }}
          data-node-id="172:304"
        >
          <div className="absolute left-0 top-0 h-[201px] w-[208px] whitespace-pre-wrap [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[0] text-white">
            <p className="mb-0 leading-[normal]">Sample woven with a silk warp and washi weft</p>
            <p className="mb-0 leading-[normal]">&#8203;</p>
            <p className="leading-[normal]">(Click to expand)</p>
          </div>
        </div>
      </div>

      {/* Shifu 100% washi sample (172:302 + 172:306) */}
      <div
        className="absolute left-[996px] top-[2785px] h-[435px] w-[363px]"
        {...bindHover('172:302')}
      >
        <button
          type="button"
          onClick={() => toggleExpand('172:302')}
          aria-label="100% washi fabric sample — click to expand"
          aria-pressed={!!expanded['172:302']}
          className="absolute inset-0 block cursor-pointer overflow-clip border-0 bg-white p-0"
          data-node-id="172:302"
        >
          <div className="absolute left-0 top-0 h-[422px] w-[316px]" data-name="IMG_7392 2">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <img
                loading="lazy"
                decoding="async"
                alt="100% washi fabric sample"
                className="absolute max-w-none transition-all duration-300 ease-in"
                style={
                  expanded['172:302']
                    ? { width: '260%', height: '260%', left: '-107.04%', top: '-121.33%' }
                    : { width: '100%', height: '100%', left: '0%', top: '0%' }
                }
                src={imgImg73922}
              />
            </div>
          </div>
        </button>
        <div
          className="pointer-events-none absolute left-[25px] top-[31px] h-[330px] w-[257px] overflow-clip transition-opacity duration-500 ease-out"
          style={{ opacity: hoveredId === '172:302' ? 1 : 0 }}
          data-node-id="172:306"
        >
          <div className="absolute left-0 top-0 h-[201px] w-[208px] whitespace-pre-wrap [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[0] text-white">
            <p className="mb-0 leading-[normal]">&#8203;</p>
            <p className="mb-0 leading-[normal]">&#8203;</p>
            <p className="mb-0 leading-[normal]">100% washi fabric sample</p>
            <p className="mb-0 leading-[normal]">&#8203;</p>
            <p className="leading-[normal]">(Click to expand)</p>
          </div>
        </div>
      </div>
    </ArtboardShell>
  );
}
