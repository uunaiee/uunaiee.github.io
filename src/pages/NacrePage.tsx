import ArtboardShell, { ASSET_PREFIX, useArtboard } from '../components/ArtboardShell';
import type { NavigateFn } from '../types';

const img114 = `${ASSET_PREFIX}/41a023bbc1a34c33.webp`;
const img2A2 = `${ASSET_PREFIX}/79284a237063b63e.webp`;
const img31 = `${ASSET_PREFIX}/1cfb5d8be5af6ad7.webp`;
const img634 = `${ASSET_PREFIX}/6ed2cd63124968b3.webp`;
const img7A1 = `${ASSET_PREFIX}/e72d58aa6477aca8.webp`;
const img101 = `${ASSET_PREFIX}/aabb34ba6fac6ecf.webp`;
const img113 = `${ASSET_PREFIX}/5e1bf64958fa28e7.webp`;
const img221 = `${ASSET_PREFIX}/6f1ec8d6949794f4.webp`;
const img231 = `${ASSET_PREFIX}/3f12f6ba6b10c367.webp`;
const img141 = `${ASSET_PREFIX}/0737b8237c6dd693.webp`;
const img151 = `${ASSET_PREFIX}/6fc6625948082c19.webp`;
const img18A1 = `${ASSET_PREFIX}/f32b9577eea87f63.webp`;
const img191 = `${ASSET_PREFIX}/323d87c3f6de6892.webp`;
const img171 = `${ASSET_PREFIX}/97e58cd36d2a15f0.webp`;
const img2025 = `${ASSET_PREFIX}/13ade96bb7af10d5.webp`;
const img161 = `${ASSET_PREFIX}/d63113f763988329.webp`;
const img131 = `${ASSET_PREFIX}/bf039560267ba68c.webp`;
const img241 = `${ASSET_PREFIX}/e82ac563c8d98c2a.webp`;
const img211 = `${ASSET_PREFIX}/1a79e1e398ee3157.webp`;
const img12A1 = `${ASSET_PREFIX}/2200b52e362be21f.webp`;
const img91 = `${ASSET_PREFIX}/aa0b43a8a4cb0380.webp`;
const img81 = `${ASSET_PREFIX}/3949b9fcf323e25b.webp`;
const img51 = `${ASSET_PREFIX}/4c16cb921d621cbe.webp`;
const img489 = `${ASSET_PREFIX}/87d16d1b4a61c17a.webp`;

const SPREAD_TOPS = [632, 1391, 2150, 2909, 3668, 4427, 5186, 5945, 6704, 7463, 8222, 8981];
const SPREAD_TOP_OFFSET = 25;

const MOBILE_SPREADS = [
  { left: img114, right: img2A2, leftCrop: false },
  { left: img31, right: img634, leftCrop: false },
  { left: img7A1, right: img101, leftCrop: false },
  { left: img113, right: img221, leftCrop: false },
  { left: img231, right: img141, leftCrop: false },
  { left: img151, right: img18A1, leftCrop: false },
  { left: img191, right: img171, leftCrop: false },
  { left: img2025, right: img161, leftCrop: false },
  { left: img131, right: img241, leftCrop: false },
  { left: img211, right: img12A1, leftCrop: true },
  { left: img91, right: img81, leftCrop: false },
  { left: img51, right: img489, leftCrop: false },
];

function NacreMobileContent() {
  const { scrollToElementId } = useArtboard();
  // 56px mobile nav bar + 25px breathing room above each spread
  const spreadOffset = 81;

  return (
    <main className="mx-auto w-full max-w-[430px] px-[8px] pb-[52px] pt-[70px]">
      <div className="px-[10px] text-center">
        <h1
          className="font-['Doto:SemiBold'] text-[52px] font-semibold leading-[52px] text-black"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          Nacre
        </h1>
        <p
          className="mt-[4px] font-['Doto:SemiBold'] text-[28px] font-semibold leading-[normal] text-black"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          (2024)
        </p>

        <div className="mt-[18px] space-y-[14px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
          <p>
            <span className="font-['Helvetica:Oblique']">
              {'Nacre (an Exploration of Composite Materiality)\u00a0'}
            </span>
            is an artist book/chapbook I created in 2024 as my senior thesis project. The book relates the ideas of interpersonal connection and separation as two aspects that make up the composite material of the self. It is split into two parts referencing both of these halves with poems and corresponding prints.
          </p>
          <p>
            {'The type is printed on letterpress polymer plates with the images created using various printmaking media. I am currently printing a second edition of '}
            <span className="font-['Helvetica:Oblique']">Nacre</span>
            {' (shown below) as of August 2026.'}
          </p>
        </div>
      </div>

     <div className="mt-[28px] space-y-[26px]">
  {MOBILE_SPREADS.map((spread, idx) => {
    const isLast = idx === MOBILE_SPREADS.length - 1;
    return (
      <section key={idx} id={`nacre-mobile-spread-${idx}`}>
        <div className="grid grid-cols-2">
          <div className="relative aspect-[600/709] w-full overflow-hidden">
            <img
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
              alt={`Nacre spread ${idx + 1} left`}
              className={
                spread.leftCrop
                  ? 'pointer-events-none absolute left-0 top-[-0.04%] h-[100.41%] w-[100.19%] max-w-none'
                  : 'pointer-events-none size-full object-cover'
              }
              src={spread.left}
            />
          </div>
          <div className="relative aspect-[600/709] w-full overflow-hidden">
            <img
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
              alt={`Nacre spread ${idx + 1} right`}
              className="pointer-events-none size-full object-cover"
              src={spread.right}
            />
          </div>
        </div>

        {/* Blinking double arrow back to the first spread */}
        {isLast && (
          <div className="mt-[6px] flex justify-end px-[4px]">
            <button
              type="button"
              onClick={() => scrollToElementId('nacre-mobile-spread-0', spreadOffset)}
              aria-label="Return to first spread"
              className="animate-figma-blink flex min-h-[44px] min-w-[52px] cursor-pointer flex-col items-end justify-center border-0 bg-transparent p-0 font-['Doto:SemiBold'] text-[34px] font-semibold leading-[18px] text-black"
              style={{ fontVariationSettings: '"ROND" 0' }}
            >
              <span>{'/\\'}</span>
              <span>{'/\\'}</span>
            </button>
          </div>
        )}
      </section>
    );
  })}
</div>
    </main>
  );
}

interface ArrowButtonSpec {
  id: string;
  left: number;
  top: number;
  height?: number;
  direction: 'down' | 'up' | 'top-spread';
  targetY: number;
}

const ARROW_BUTTONS: ArrowButtonSpec[] = [
  // Spread 1 -> Spread 2
  { id: '838:1868', left: 1372, top: 1246, direction: 'down', targetY: SPREAD_TOPS[1] },
  // Spread 2 -> Spread 3 / Spread 1
  { id: '838:1871', left: 1372, top: 2005, direction: 'down', targetY: SPREAD_TOPS[2] },
  { id: '838:1875', left: 37, top: 2005, direction: 'up', targetY: SPREAD_TOPS[0] },
  // Spread 3 -> Spread 4 / Spread 2
  { id: '838:1880', left: 1372, top: 2764, direction: 'down', targetY: SPREAD_TOPS[3] },
  { id: '838:1881', left: 37, top: 2764, direction: 'up', targetY: SPREAD_TOPS[1] },
  // Spread 4 -> Spread 5 / Spread 3
  { id: '838:1887', left: 1372, top: 3523, direction: 'down', targetY: SPREAD_TOPS[4] },
  { id: '838:1888', left: 37, top: 3523, direction: 'up', targetY: SPREAD_TOPS[2] },
  // Spread 5 -> Spread 6 / Spread 4
  { id: '838:1896', left: 1372, top: 4282, direction: 'down', targetY: SPREAD_TOPS[5] },
  { id: '838:1897', left: 37, top: 4282, direction: 'up', targetY: SPREAD_TOPS[3] },
  // Spread 6 -> Spread 7 / Spread 5
  { id: '838:1903', left: 1372, top: 5041, direction: 'down', targetY: SPREAD_TOPS[6] },
  { id: '838:1904', left: 37, top: 5041, direction: 'up', targetY: SPREAD_TOPS[4] },
  // Spread 7 -> Spread 8 / Spread 6
  { id: '838:1910', left: 1372, top: 5800, direction: 'down', targetY: SPREAD_TOPS[7] },
  { id: '838:1911', left: 37, top: 5800, direction: 'up', targetY: SPREAD_TOPS[5] },
  // Spread 8 -> Spread 9 / Spread 7
  { id: '838:1917', left: 1364, top: 6559, direction: 'down', targetY: SPREAD_TOPS[8] },
  { id: '838:1918', left: 29, top: 6559, direction: 'up', targetY: SPREAD_TOPS[6] },
  // Spread 9 -> Spread 10 / Spread 8
  { id: '838:1924', left: 1364, top: 7318, direction: 'down', targetY: SPREAD_TOPS[9] },
  { id: '838:1925', left: 29, top: 7318, direction: 'up', targetY: SPREAD_TOPS[7] },
  // Spread 10 -> Spread 11 / Spread 9
  { id: '838:1931', left: 1364, top: 8077, direction: 'down', targetY: SPREAD_TOPS[10] },
  { id: '838:1932', left: 29, top: 8077, direction: 'up', targetY: SPREAD_TOPS[8] },
  // Spread 11 -> Spread 12 / Spread 10
  { id: '838:1938', left: 1364, top: 8836, direction: 'down', targetY: SPREAD_TOPS[11] },
  { id: '838:1939', left: 29, top: 8836, direction: 'up', targetY: SPREAD_TOPS[9] },
  // Spread 12 -> Back to Spread 11 (left) & Back to Spread 1 (right double up)
  { id: '838:1946', left: 29, top: 9595, direction: 'up', targetY: SPREAD_TOPS[10] },
  { id: '838:1960', left: 1364, top: 9572, height: 118, direction: 'top-spread', targetY: SPREAD_TOPS[0] },
];

function NacreContent() {
  const { scrollToArtboardY } = useArtboard();

  return (
    <>
      <div
        className="absolute left-[755.5px] top-[176px] h-[182px] w-[647px] -translate-x-1/2 [word-break:break-word] text-center font-['Doto:SemiBold'] text-[0px] font-semibold leading-[0] text-black"
        data-node-id="796:1797"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        <p className="mb-0 text-[96px] leading-[96px]">Nacre</p>
        <p className="text-[48px] leading-[96px]" style={{ fontVariationSettings: '"ROND" 0' }}>
          (2024)
        </p>
      </div>

      <div
        className="absolute left-[755.5px] top-[369px] h-[131px] w-[797px] -translate-x-1/2 whitespace-pre-wrap [word-break:break-word] text-center font-['Helvetica:Oblique'] text-[0px] not-italic leading-[0] text-black"
        data-node-id="796:1798"
      >
        <p className="mb-0 text-[20px]">
          <span className="leading-[normal]">
            {'Nacre (an Exploration of Composite Materiality)\u00a0'}
          </span>
          <span className="font-['Helvetica:Regular'] not-italic leading-[normal] [word-break:break-word]">
            {`is an artist book/chapbook I created in 2024 as my senior thesis project. The book relates the ideas of interpersonal connection and separation as two aspects that make up the composite material of the self. It is split into two parts referencing both of these halves with poems and corresponding prints. `}
          </span>
        </p>
        <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
        <p className="mb-0 text-[20px]">
          <span className="font-['Helvetica:Regular'] not-italic leading-[normal] [word-break:break-word]">
            {`The type is printed on letterpress polymer plates with the images created using various printmaking media. I am currently printing a second edition of `}
          </span>
          <span className="leading-[normal]">Nacre</span>
          <span className="font-['Helvetica:Regular'] not-italic leading-[normal] [word-break:break-word]">
            {` (shown below) as of August 2026.`}
          </span>
        </p>
        <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
        <p className="text-[20px] leading-[normal]">&#8203;</p>
      </div>

      {/* Spread 1 */}
      <div className="absolute left-[156px] top-[632px] h-[709px] w-[600px]" data-node-id="818:1814">
        <img alt="Nacre spread 1 left" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img114} />
      </div>
      <div className="absolute left-[756px] top-[632px] h-[709px] w-[600px]" data-node-id="818:1859">
        <img alt="Nacre spread 1 right" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img2A2} />
      </div>

      {/* Spread 2 */}
      <div className="absolute left-[156px] top-[1391px] h-[709px] w-[600px]" data-node-id="818:1816">
        <img loading="lazy" decoding="async" alt="Nacre spread 2 left" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img31} />
      </div>
      <div className="absolute left-[756px] top-[1391px] h-[709px] w-[600px]" data-node-id="818:1819">
        <img loading="lazy" decoding="async" alt="Nacre spread 2 right" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img634} />
      </div>

      {/* Spread 3 */}
      <div className="absolute left-[156px] top-[2150px] h-[709px] w-[600px]" data-node-id="834:1867">
        <img loading="lazy" decoding="async" alt="Nacre spread 3 left" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img7A1} />
      </div>
      <div className="absolute left-[756px] top-[2150px] h-[709px] w-[600px]" data-node-id="818:1823">
        <img loading="lazy" decoding="async" alt="Nacre spread 3 right" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img101} />
      </div>

      {/* Spread 4 */}
      <div className="absolute left-[156px] top-[2909px] h-[709px] w-[600px]" data-node-id="818:1824">
        <img loading="lazy" decoding="async" alt="Nacre spread 4 left" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img113} />
      </div>
      <div className="absolute left-[756px] top-[2909px] h-[709px] w-[600px]" data-node-id="818:1835">
        <img loading="lazy" decoding="async" alt="Nacre spread 4 right" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img221} />
      </div>

      {/* Spread 5 */}
      <div className="absolute left-[156px] top-[3668px] h-[709px] w-[600px]" data-node-id="818:1836">
        <img loading="lazy" decoding="async" alt="Nacre spread 5 left" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img231} />
      </div>
      <div className="absolute left-[756px] top-[3668px] h-[709px] w-[600px]" data-node-id="818:1827">
        <img loading="lazy" decoding="async" alt="Nacre spread 5 right" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img141} />
      </div>

      {/* Spread 6 */}
      <div className="absolute left-[156px] top-[4427px] h-[709px] w-[600px]" data-node-id="818:1828">
        <img loading="lazy" decoding="async" alt="Nacre spread 6 left" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img151} />
      </div>
      <div className="absolute left-[756px] top-[4427px] h-[709px] w-[600px]" data-node-id="818:1838">
        <img loading="lazy" decoding="async" alt="Nacre spread 6 right" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img18A1} />
      </div>

      {/* Spread 7 */}
      <div className="absolute left-[156px] top-[5186px] h-[709px] w-[600px]" data-node-id="818:1832">
        <img loading="lazy" decoding="async" alt="Nacre spread 7 left" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img191} />
      </div>
      <div className="absolute left-[756px] top-[5186px] h-[709px] w-[600px]" data-node-id="818:1830">
        <img loading="lazy" decoding="async" alt="Nacre spread 7 right" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img171} />
      </div>

      {/* Spread 8 */}
      <div className="absolute left-[156px] top-[5945px] h-[709px] w-[600px]" data-node-id="818:1833">
        <img loading="lazy" decoding="async" alt="Nacre spread 8 left" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img2025} />
      </div>
      <div className="absolute left-[756px] top-[5945px] h-[709px] w-[600px]" data-node-id="818:1829">
        <img loading="lazy" decoding="async" alt="Nacre spread 8 right" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img161} />
      </div>

      {/* Spread 9 */}
      <div className="absolute left-[156px] top-[6704px] h-[709px] w-[600px]" data-node-id="818:1826">
        <img loading="lazy" decoding="async" alt="Nacre spread 9 left" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img131} />
      </div>
      <div className="absolute left-[756px] top-[6704px] h-[709px] w-[600px]" data-node-id="818:1837">
        <img loading="lazy" decoding="async" alt="Nacre spread 9 right" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img241} />
      </div>

      {/* Spread 10 */}
      <div className="absolute left-[156px] top-[7463px] h-[709px] w-[600px]" data-node-id="818:1834">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            loading="lazy"
            decoding="async"
            alt="Nacre spread 10 left"
            className="absolute left-0 top-[-0.04%] h-[100.41%] w-[100.19%] max-w-none"
            src={img211}
          />
        </div>
      </div>
      <div className="absolute left-[756px] top-[7463px] h-[709px] w-[600px]" data-node-id="818:1839">
        <img loading="lazy" decoding="async" alt="Nacre spread 10 right" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img12A1} />
      </div>

      {/* Spread 11 */}
      <div className="absolute left-[156px] top-[8222px] h-[709px] w-[600px]" data-node-id="818:1822">
        <img loading="lazy" decoding="async" alt="Nacre spread 11 left" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img91} />
      </div>
      <div className="absolute left-[756px] top-[8222px] h-[709px] w-[600px]" data-node-id="818:1821">
        <img loading="lazy" decoding="async" alt="Nacre spread 11 right" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img81} />
      </div>

      {/* Spread 12 */}
      <div className="absolute left-[156px] top-[8981px] h-[709px] w-[600px]" data-node-id="818:1818">
        <img loading="lazy" decoding="async" alt="Nacre spread 12 left" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img51} />
      </div>
      <div className="absolute left-[756px] top-[8981px] h-[709px] w-[600px]" data-node-id="818:1817">
        <img loading="lazy" decoding="async" alt="Nacre spread 12 right" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={img489} />
      </div>

      {/* 23 interactive blinking page-turn arrows */}
      {ARROW_BUTTONS.map((arrow) => (
        <button
          key={arrow.id}
          type="button"
          onClick={() => scrollToArtboardY(arrow.targetY - SPREAD_TOP_OFFSET)}
          aria-label={
            arrow.direction === 'down'
              ? 'Next spread'
              : arrow.direction === 'top-spread'
                ? 'Return to first spread'
                : 'Previous spread'
          }
          className="animate-figma-blink absolute block w-[119px] cursor-pointer border-0 bg-transparent p-0"
          style={{
            left: arrow.left,
            top: arrow.top,
            height: arrow.height ?? 95,
          }}
          data-node-id={arrow.id}
        >
          {arrow.direction === 'top-spread' ? (
            <div
              className="absolute inset-0 [word-break:break-word] text-left font-['Doto:SemiBold'] text-[96px] font-semibold leading-[0] text-black"
              style={{ fontVariationSettings: '"ROND" 0' }}
            >
              <p className="mb-0 leading-[45px]">{'/\\'}</p>
              <p className="leading-[45px]">{'/\\'}</p>
            </div>
          ) : (
            <p
              className="absolute inset-0 [word-break:break-word] text-left font-['Doto:SemiBold'] text-[96px] font-semibold leading-[96px] text-black"
              style={{ fontVariationSettings: '"ROND" 0' }}
            >
              {arrow.direction === 'down' ? '\\/' : '/\\'}
            </p>
          )}
        </button>
      ))}
    </>
  );
}

interface NacrePageProps {
  onNavigate: NavigateFn;
}

export default function NacrePage({ onNavigate }: NacrePageProps) {
  return (
    <ArtboardShell
      height={9804}
      nodeId="796:1790"
      name='MacBook Pro 14" - 10'
      onNavigate={onNavigate}
      nav={{
        showHome: true,
        backTarget: {
          route: 'design',
          icon: 'sketch',
          label: 'Back to Design',
        },
        showTop: true,
        topLeft: 1473,
        topWidth: 39,
        topHeight: 22,
        fixed: true,
      }}
      mobileContent={<NacreMobileContent />}
    >
      <NacreContent />
    </ArtboardShell>
  );
}
