import { useEffect, useRef, useState } from 'react';
import ArtboardShell, { ASSET_PREFIX, useArtboard } from '../components/ArtboardShell';
import { ImageLightbox } from '../components/ImageLightbox';
import type { NavigateFn } from '../types';

const imgImg73172 = `${ASSET_PREFIX}/10011569f5a1cec6.webp`;
const imgImg73182 = `${ASSET_PREFIX}/715cff1749eda378.webp`;
const imgImage1 = `${ASSET_PREFIX}/7a78bbe544f3fa68.webp`;
const imgImage2 = `${ASSET_PREFIX}/3d64b7750578b4d9.webp`;
const imgRectangle5 = `${ASSET_PREFIX}/1e525718ac882e9a.webp`;
const imgRectangle6 = `${ASSET_PREFIX}/4a554f7768726d15.webp`;
const imgStanfordLab = `${ASSET_PREFIX}/9443dd72d8a40092.webp`;
const imgImg75311 = `${ASSET_PREFIX}/d7f86bb8219f2c73.webp`;
const imgImg75321 = `${ASSET_PREFIX}/9df338bb9923b2bb.webp`;
const imgImg91561 = `${ASSET_PREFIX}/38ee1d96726ec57d.webp`;
const imgImg92501 = `${ASSET_PREFIX}/915ca323eb4c55a4.webp`;
const imgImg73931 = `${ASSET_PREFIX}/defae7379721d5b1.webp`;
const imgImg73872 = `${ASSET_PREFIX}/f877535881ff7bd4.webp`;
const imgImg72052 = `${ASSET_PREFIX}/3b63b45dd4fb1294.webp`;
const imgImg74842 = `${ASSET_PREFIX}/9cc543f716225c16.webp`;
const imgImg74732 = `${ASSET_PREFIX}/56829c0ec7bc0d70.webp`;
const imgImg75132 = `${ASSET_PREFIX}/a5df1b1327dd9d83.webp`;
const imgImg74672 = `${ASSET_PREFIX}/81971fc22a92b76d.webp`;
const imgRectangle10 = `${ASSET_PREFIX}/79591bd0a3876e69.webp`;

// ADDED CAPTION: edit the text between the quotes (shows on desktop and mobile)
const SWATCH_CAPTION = 'Bottle sample \u00A0 \u00A0 bucket sample \u00A0 tannin-only sample';

const RESEARCH_FINDINGS = [
  {
    id: '214:403',
    left: 100,
    top: 1440,
    delayMs: 300,
    text: 'This process is driven by iron in the mud reacting with the tannins, which often causes a darkening of the original tannin color.',
  },
  {
    id: '214:405',
    left: 550,
    top: 1440,
    delayMs: 700,
    text: 'Microbes reduce (break down) iron in the soil, which naturally occurs in various forms. This is what allows the mud to react with the sharinbai tannins.',
  },
  {
    id: '214:409',
    left: 1001,
    top: 1440,
    delayMs: 1100,
    text: 'The microbes responsible for the iron reaction are most likely Shewanella or Geobacter. They can often be found in wetlands and rice paddies.',
  },
  {
    id: '214:411',
    left: 100,
    top: 1659,
    delayMs: 1500,
    text: 'Due to the mineralogy and biology of the island, dorozome is a uniquely location-based practice.',
  },
  {
    id: '214:413',
    left: 550,
    top: 1659,
    delayMs: 1900,
    text: 'The mud used for dyeing is pH neutral and exceptionally fine. This allows the fibers to easily absorb iron from the soil without damage.',
  },
  {
    id: '214:415',
    left: 1001,
    top: 1659,
    delayMs: 2300,
    text: 'The mud is made up of various minerals including smectite clays, kaolin, quartz, feldspar, vermiculite, iron oxides, mica, chlorite clays, and illite clays.',
  },
];

interface DorozomePageProps {
  onNavigate: NavigateFn;
}

interface DorozomeViewProps extends DorozomePageProps {
  onOpenImage: (src: string, alt: string) => void;
}

function DorozomeContent({ onNavigate, onOpenImage }: DorozomeViewProps) {
  const { scrollToArtboardY } = useArtboard();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [findingsRevealed, setFindingsRevealed] = useState(false);
  const findingsTriggerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = findingsTriggerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setFindingsRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setFindingsRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const bindHover = (id: string) => ({
    onMouseEnter: () => setHoveredId(id),
    onMouseLeave: () => setHoveredId((prev) => (prev === id ? null : prev)),
    onFocus: () => setHoveredId(id),
    onBlur: () => setHoveredId((prev) => (prev === id ? null : prev)),
    onClick: () => setHoveredId((prev) => (prev === id ? null : id)),
    tabIndex: 0,
  });

  const bindHoverAndExpand = (id: string, src: string, alt: string) => ({
    onMouseEnter: () => setHoveredId(id),
    onMouseLeave: () => setHoveredId((prev) => (prev === id ? null : prev)),
    onFocus: () => setHoveredId(id),
    onBlur: () => setHoveredId((prev) => (prev === id ? null : prev)),
    onClick: () => onOpenImage(src, alt),
    tabIndex: 0,
    role: 'button' as const,
    'aria-label': `Expand ${alt}`,
  });

  return (
    <>
      {/* Pleasant Grove soil collection site (210:357) + Overlay 315:574 at (0, 384) */}
      <div
        className="absolute left-[771px] top-[2893px] h-[384px] w-[288px] cursor-default outline-none"
        data-node-id="210:357"
        data-name="IMG_7317 2"
        {...bindHover('210:357')}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            loading="lazy"
            decoding="async"
            alt="Pleasant Grove Farms rice paddy"
            className="absolute left-0 top-0 size-full max-w-none"
            src={imgImg73172}
          />
        </div>
        {hoveredId === '210:357' && (
          <div
            className="pointer-events-none absolute left-0 top-[384px] z-20 h-[141px] w-[194px]"
            data-node-id="315:574"
          >
            <p className="absolute left-0 top-0 w-[182px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black">
              The soil collection site/rice paddy
            </p>
          </div>
        )}
      </div>

      <div
        className="absolute left-[1148px] top-[2817px] h-[384px] w-[288px]"
        data-node-id="210:358"
        data-name="IMG_7318 2"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            loading="lazy"
            decoding="async"
            alt="Irrigation channel at Pleasant Grove Farms"
            className="absolute left-0 top-0 size-full max-w-none"
            src={imgImg73182}
          />
        </div>
      </div>

      <p
        className="absolute left-[34px] top-[83px] h-[67px] w-[995px] [word-break:break-word] font-['Doto:SemiBold'] text-[96px] font-semibold leading-[96px] text-[#3a2b1c]"
        data-node-id="210:363"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        Dorozome
      </p>

      <div
        className="absolute left-[34px] top-[675px] h-[188px] w-[612px] whitespace-pre-wrap [word-break:break-word] font-['Helvetica:Regular'] text-[0px] not-italic leading-[0] text-black"
        data-node-id="214:371"
      >
        <p className="mb-0 font-['Helvetica:Bold'] text-[20px] leading-[normal]">
          Dorozome (mud dyeing) is a traditional Japanese dyeing technique originating in Amami Ōshima.
        </p>
        <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
        <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
        <p className="mb-0 text-[20px] leading-[normal]">
          {`The process involves soaking fabric (typically silk yarn) in a tannin extract derived from the sharinbai (車輪梅) plant. `}
        </p>
        <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
        <p className="mb-0 text-[20px] leading-[normal]">
          {`Sharinbai dyed fabric is then rubbed into the Ōshima mud, which causes a reaction, turning the fibers a rich brown to black color. `}
        </p>
        <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
        <p className="text-[20px] leading-[normal]">
          This process is then repeated numerous times until the intended depth of color is reached.
        </p>
      </div>

      <p
        className="absolute left-[34px] top-[1370px] w-[656px] [word-break:break-word] font-['Helvetica:Regular'] text-[0px] not-italic leading-[0] text-black"
        data-node-id="214:375"
      >
        <span className="font-['Helvetica:Bold'] text-[20px] leading-[normal]">{`By referencing `}</span>
        <a
          className="cursor-pointer font-['Helvetica:Bold'] text-[20px] leading-[normal] underline decoration-solid [text-underline-position:from-font]"
          href="https://drive.google.com/drive/folders/1atUPW7VzDA9a7bmAETYEVm8xWDqORR3R?usp=sharing"
          target="_blank"
          rel="noreferrer"
        >
          research
        </a>
        <span className="font-['Helvetica:Bold'] text-[20px] leading-[normal]">
          {` detailing this practice, I learned:`}
        </span>
      </p>

      {/* IntersectionObserver sentinel for the 6 staggered findings */}
      <div
        ref={findingsTriggerRef}
        className="pointer-events-none absolute left-[100px] top-[1440px] h-[400px] w-[1313px]"
      />

      {RESEARCH_FINDINGS.map((item) => (
        <div
          key={item.id}
          className="absolute h-[181px] w-[412px] transition-opacity duration-300 ease-out"
          style={{
            left: item.left,
            top: item.top,
            opacity: findingsRevealed ? 1 : 0,
            transitionDelay: findingsRevealed ? `${item.delayMs}ms` : '0ms',
          }}
          data-node-id={item.id}
        >
          <p className="absolute inset-0 [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black">
            {item.text}
          </p>
        </div>
      ))}

      <div
        className="absolute left-[709px] top-[607px] h-[404px] w-[303px]"
        data-node-id="214:418"
        data-name="image 1"
      >
        <img
          alt="A mud field (dorota) in Amami Oshima"
          className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
          src={imgImage1}
        />
      </div>

      <p
        className="absolute left-[1033px] top-[686px] h-[99px] w-[317px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[0] text-black"
        data-node-id="214:423"
      >
        <span className="leading-[normal]">{`A mud field (dorota 泥田) in `}</span>
        <span className="leading-[normal]">Amami Ōshima used for dyeing</span>
      </p>

      <p
        className="absolute left-[840px] top-[1126px] h-[23px] w-[260px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black"
        data-node-id="214:424"
      >
        Sharinbai tannin extract, made by boiling the wood for hours
      </p>

      <div
        className="absolute left-[1110px] top-[785px] h-[405px] w-[303px]"
        data-node-id="214:421"
        data-name="image 2"
      >
        <img
          loading="lazy"
          decoding="async"
          alt="Sharinbai tannin extract"
          className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
          src={imgImage2}
        />
      </div>

      {/* Process heading + blinking cursor */}
      <div
        className="animate-figma-blink pointer-events-none absolute left-[16px] top-[2554px] h-[78px] w-[428px]"
        data-node-id="247:533"
      >
        <ul
          className="absolute inset-0 block list-none [word-break:break-word] text-left font-['Doto:SemiBold'] text-[48px] font-semibold leading-[0] text-[#3a2b1c]"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <li className="relative pl-[72px] leading-[normal]">
            <span className="text-white">Process</span>_
          </li>
        </ul>
      </div>
      <div
        className="absolute left-[16px] top-[2554px] h-[61px] w-[360px] [word-break:break-word] text-left font-['Doto:SemiBold'] text-[48px] font-semibold leading-[0] text-[#3a2b1c]"
        data-node-id="247:534"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        <ul className="list-none">
          <li className="relative pl-[72px]">
            <span aria-hidden="true" className="absolute left-[22px] top-0 leading-[normal]">
              •
            </span>
            <span className="leading-[normal]">Process</span>
          </li>
        </ul>
      </div>

      <p
        className="absolute left-1/2 top-[1888px] w-[1512px] -translate-x-1/2 [word-break:break-word] text-center font-['Helvetica:Bold'] text-[20px] not-italic leading-[normal] text-black"
        data-node-id="233:466"
      >
        Through these findings, I devised a way to recreate this process at home in the Bay Area:
      </p>

      <div
        className="absolute left-[766px] top-[2012px] w-[654px] -translate-x-1/2 [word-break:break-word] text-center font-['Helvetica:Regular'] text-[0px] not-italic leading-[0] text-black"
        data-node-id="233:468"
      >
        <ol className="mb-0 list-inside list-decimal" start={1}>
          <li>
            <span className="text-[20px] leading-[normal]">
              1. Recreate the clay’s mineral structure using dry ceramic/cosmetic clays to create a favorable environment for the preferred microbes
            </span>
          </li>
        </ol>
        <p className="mb-0 whitespace-pre-wrap text-[20px] leading-[normal]">&#8203;</p>
        <p className="mb-0 whitespace-pre-wrap text-[20px] leading-[normal]">&#8203;</p>
        <p className="mb-0 whitespace-pre-wrap text-[20px] leading-[normal]">&#8203;</p>
        <ol className="mb-0 list-inside list-decimal" start={2}>
          <li>
            <span className="text-[20px] leading-[normal]">
              2. Get a soil sample from a site with similar microbiology to Ōshima’s mud dyeing fields
            </span>
          </li>
        </ol>
        <p className="mb-0 whitespace-pre-wrap text-[20px] leading-[normal]">&#8203;</p>
        <p className="mb-0 whitespace-pre-wrap text-[20px] leading-[normal]">&#8203;</p>
        <p className="mb-0 whitespace-pre-wrap text-[20px] leading-[normal]">&#8203;</p>
        <ol className="list-inside list-decimal" start={3}>
          <li className="text-[20px] leading-[normal]">
            {`Chemically synthesize `}
            <a
              className="cursor-pointer [word-break:break-word] font-['Helvetica:Regular'] not-italic underline decoration-solid [text-underline-position:from-font]"
              href="https://en.wikipedia.org/wiki/Ferrihydrite"
              target="_blank"
              rel="noreferrer"
            >
              ferrihydrite
            </a>
            , an iron oxide also found naturally that provides steady food and iron for the microbes in the mud
          </li>
        </ol>
      </div>

      {/* Navigate to: Research / Process / Dyeing */}
      <div
        className="absolute left-[45px] top-[224px] h-[125px] w-[572px] whitespace-pre-wrap [word-break:break-word] font-['Doto:Regular'] text-[32px] font-normal leading-[0] text-[#3a2b1c]"
        data-node-id="247:540"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        <p className="mb-0 leading-[normal]">Navigate to:</p>
        <p className="mb-0 leading-[normal]">&#8203;</p>
        <p className="mb-0">
          <span className="leading-[normal] text-[#3a2b1c]">{` `}</span>
          <span className="leading-[normal]">{` `}</span>
          <span className="leading-[normal] text-[#3a2b1c]">Research</span>
        </p>
        <p className="mb-0">
          <span className="leading-[normal] text-[#3a2b1c]">{` `}</span>
          <span className="leading-[normal]">{` `}</span>
          <span className="leading-[normal] text-[#3a2b1c]">Process</span>
        </p>
        <p className="mb-0">
          <span className="leading-[normal] text-[#3a2b1c]">{` `}</span>
          <span className="leading-[normal]">{` `}</span>
          <span className="leading-[normal] text-[#3a2b1c]">Dyeing</span>
        </p>
        <p className="leading-[normal]">&#8203;</p>
      </div>

      <div
        className="animate-figma-blink pointer-events-none absolute left-[64px] top-[300px] h-[126px] w-[240px]"
        data-node-id="257:556"
      >
        <div
          className="absolute inset-0 [word-break:break-word] font-['Doto:Regular'] text-[32px] font-normal leading-[0] text-[#3a2b1c]"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <p className="mb-0 leading-[normal]">{`>`}</p>
          <p className="mb-0 leading-[normal]">{`>`}</p>
          <p className="leading-[normal]">{`>`}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollToArtboardY(3970)}
        aria-label="Jump to Dyeing section"
        className="absolute left-[61px] top-[381px] block h-[30px] w-[140px] cursor-pointer border-0 bg-transparent p-0"
        data-node-id="261:558"
      />
      <button
        type="button"
        onClick={() => scrollToArtboardY(2472)}
        aria-label="Jump to Process section"
        className="absolute left-[63px] top-[341px] block h-[34px] w-[153px] cursor-pointer border-0 bg-transparent p-0"
        data-node-id="261:560"
      />
      <button
        type="button"
        onClick={() => scrollToArtboardY(420)}
        aria-label="Jump to Research section"
        className="absolute left-[62px] top-[303px] block h-[31px] w-[175px] cursor-pointer border-0 bg-transparent p-0"
        data-node-id="261:564"
      />

      {/* Research heading + blinking cursor */}
      <div
        className="animate-figma-blink pointer-events-none absolute left-[16px] top-[490px] h-[61px] w-[348px]"
        data-node-id="233:425"
      >
        <ul
          className="absolute inset-0 block list-none [word-break:break-word] font-['Doto:SemiBold'] text-[48px] font-semibold leading-[0] text-[#3a2b1c]"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <li className="relative pl-[72px] leading-[normal]">
            <span className="text-white">Research</span>_
          </li>
        </ul>
      </div>
      <ul
        className="absolute left-[16px] top-[490px] block list-none whitespace-nowrap [word-break:break-word] font-['Doto:SemiBold'] text-[48px] font-semibold leading-[0] text-[#3a2b1c]"
        data-node-id="261:563"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        <li className="relative pl-[72px]">
          <span aria-hidden="true" className="absolute left-[22px] top-0 leading-[normal]">
            •
          </span>
          <span className="leading-[normal]">Research</span>
        </li>
      </ul>

      {/* Sticky gradient bar 1: Top / Research */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 top-0 z-30 h-[7344px]"
        data-node-id="210:360"
      >
        <div className="sticky top-0 h-[83px] w-[1512px]">
          <img
            alt=""
            className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
            src={imgRectangle5}
          />
        </div>
      </div>

      {/* Steps 1, 2, 3 */}
      <div
        className="absolute left-[44px] top-[2742px] h-[253px] w-[638px] whitespace-pre-wrap [word-break:break-word] font-['Inter:Medium'] text-[0px] font-medium not-italic leading-[0] tracking-[-0.176px] text-black"
        data-node-id="261:566"
      >
        <p className="mb-0 font-['Helvetica:Bold'] text-[20px] leading-[1.5]">
          Step 1: Creating the Clay Composition
        </p>
        <p className="mb-0 text-[20px] leading-[1.5]">&#8203;</p>
        <p className="mb-0 text-[20px] leading-[1.5]">&#8203;</p>
        <p className="mb-0 font-['Helvetica:Regular'] text-[20px] leading-[1.5]">
          By referencing soil studies conducted in Ōshima, I was able to estimate the mineral ratios in the mud used for dyeing.
        </p>
        <p className="mb-0 text-[20px] leading-[1.5]">&#8203;</p>
        <p className="mb-0 font-['Helvetica:Regular'] text-[20px] leading-[1.5]">
          {`I sourced ceramic/cosmetic clays with the right constitutions to serve as important mineral components. `}
        </p>
        <p className="mb-0 text-[20px] leading-[1.5]">&#8203;</p>
        <p className="font-['Helvetica:Regular'] text-[20px] leading-[1.5]">
          These included products such as mica powder, glacial nontronite clay, and kaolinite clay.
        </p>
      </div>

      <div
        className="absolute left-[44px] top-[3085px] h-[280px] w-[638px] whitespace-pre-wrap [word-break:break-word] font-['Helvetica:Regular'] text-[0px] not-italic leading-[0] text-black"
        data-node-id="261:567"
      >
        <p className="mb-0 font-['Helvetica:Bold'] text-[20px] leading-[normal]">
          Step 2: Finding a Microbial Sample
        </p>
        <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
        <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
        <p className="mb-0 text-[20px] leading-[normal]">
          The dorota/muddy fields used in Ōshima are rice paddies with stagnant freshwater.
        </p>
        <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
        <p className="mb-0 text-[20px] leading-[normal]">
          Many of the wetlands easily accessible to me had chemical contamination issues, so I determined that locating an organic rice farm would be a better option.
        </p>
        <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
        <p className="mb-0 text-[20px] leading-[normal]">
          {`I was able to get in contact with Pleasant Grove Farms to collect soil samples from their rice paddies in the Sacramento Valley. `}
        </p>
        <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
        <p className="text-[20px] leading-[normal]">&#8203;</p>
      </div>

      <div
        className="absolute left-[34px] top-[3455px] h-[343px] w-[638px] whitespace-pre-wrap [word-break:break-word] font-['Inter:Medium'] text-[0px] font-medium not-italic leading-[0] tracking-[-0.176px] text-black"
        data-node-id="300:570"
      >
        <p className="mb-0 font-['Helvetica:Bold'] text-[20px] leading-[1.5]">
          Step 3: Synthesizing Ferrihydrite
        </p>
        <p className="mb-0 text-[20px] leading-[1.5]">&#8203;</p>
        <p className="mb-0 text-[20px] leading-[1.5]">&#8203;</p>
        <p className="mb-0 font-['Helvetica:Regular'] text-[20px] leading-[1.5]">
          Ferrihydrite is a form of rust that occurs naturally but rapidly crystallizes over time into more structured forms of rust.
        </p>
        <p className="mb-0 text-[20px] leading-[1.5]">&#8203;</p>
        <p className="mb-0 font-['Helvetica:Regular'] text-[20px] leading-[1.5]">
          There are multiple forms of ferrihydrite but the most easily digestible (for microbes) is 2-line ferrihydrite, which is also the most unstable form of the mineral.
        </p>
        <p className="mb-0 text-[20px] leading-[1.5]">&#8203;</p>
        <p className="mb-0 font-['Helvetica:Regular'] text-[20px] leading-[1.5]">
          Because of this, I would have to use the ferrihydrite very quickly after synthesizing it.
        </p>
        <p className="mb-0 text-[20px] leading-[1.5]">&#8203;</p>
        <p className="font-['Helvetica:Regular'] text-[20px] leading-[1.5]">
          I worked with a lab at Stanford University to synthesize the mineral in the proper form so the microbes could easily digest it.
        </p>
      </div>

      {/* Sticky gradient bar 2: Process */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 top-[2472px] z-[31] h-[4872px]"
        data-node-id="247:527"
      >
        <div className="sticky top-0 h-[83px] w-[1512px]">
          <img
            loading="lazy"
            decoding="async"
            alt=""
            className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
            src={imgRectangle6}
          />
        </div>
      </div>

      {/* Dyeing heading + blinking cursor */}
      <div
        className="animate-figma-blink pointer-events-none absolute left-[16px] top-[4052px] h-[78px] w-[428px]"
        data-node-id="315:578"
      >
        <ul
          className="absolute inset-0 block list-none [word-break:break-word] text-left font-['Doto:SemiBold'] text-[48px] font-semibold leading-[0] text-[#3a2b1c]"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <li className="relative pl-[72px] leading-[normal]">
            <span className="text-white">Dyeing</span>_
          </li>
        </ul>
      </div>
      <div
        className="absolute left-[16px] top-[4052px] h-[61px] w-[360px] [word-break:break-word] text-left font-['Doto:SemiBold'] text-[48px] font-semibold leading-[0] text-[#3a2b1c]"
        data-node-id="315:579"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        <ul className="list-none">
          <li className="relative pl-[72px]">
            <span aria-hidden="true" className="absolute left-[22px] top-0 leading-[normal]">
              •
            </span>
            <span className="leading-[normal]">Dyeing</span>
          </li>
        </ul>
      </div>

      <div
        className="absolute left-[1029px] top-[3455px] h-[389px] w-[292px]"
        data-node-id="321:652"
      >
        <img
          loading="lazy"
          decoding="async"
          alt="Stanford University chemistry lab"
          className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
          src={imgStanfordLab}
        />
      </div>

      <p
        className="absolute left-[1148px] top-[3200px] h-[107px] w-[318px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black"
        data-node-id="315:572"
      >
        Pleasant Grove Farms has been certified organic since 1985 and also uses regenerative farming practices
      </p>

      <p
        className="absolute left-[34px] top-[568px] h-[34px] w-[228px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black"
        data-node-id="315:648"
      >
        09.12.2026 – 10.06.2026
      </p>
      <p
        className="absolute left-[34px] top-[2635px] h-[27px] w-[336px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black"
        data-node-id="315:649"
      >
        10.06.2026 – 10.09.2026
      </p>
      <p
        className="absolute left-[38px] top-[4158px] h-[46px] w-[260px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black"
        data-node-id="315:650"
      >
        10.23.2026 – present
      </p>

      <div
        className="absolute left-[756px] top-[4279px] h-[113px] w-[700px] -translate-x-1/2 [word-break:break-word] text-center font-['Helvetica:Regular'] text-[20px] not-italic leading-[0] text-black"
        data-node-id="315:651"
      >
        <p className="mb-0 leading-[normal]">
          On October 9th 2026, I established a dye bucket as well as a smaller control sample. The color of the mud shifted considerably over 1-2 weeks due to the reduction of iron in the mud itself and development of microbial cultures.
        </p>
        <p className="leading-[normal]">&#8203;</p>
      </div>

      <p
        className="absolute left-[757px] top-[5330px] h-[113px] w-[700px] -translate-x-1/2 [word-break:break-word] text-center font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black"
        data-node-id="455:180"
      >
        After the color of the mud visibly changed, I did my first test. I dyed two pieces of tannin-soaked cotton in both the bucket and smaller bottle to compare them.
      </p>

      <div
        className="absolute left-[757px] top-[5807px] h-[228px] w-[700px] -translate-x-1/2 whitespace-pre-wrap [word-break:break-word] text-center font-['Helvetica:Regular'] text-[20px] not-italic leading-[0] text-black"
        data-node-id="455:182"
      >
        <p className="mb-0 leading-[normal]">
          {`The control mud showed the darkest color, possibly from the higher ferrihydrite to clay ratio. The bucket also substantially dyed the cotton, though to a lesser degree than the smaller mud sample. `}
        </p>
        <p className="mb-0 leading-[normal]">&#8203;</p>
        <p className="mb-0 leading-[normal]">&#8203;</p>
        <p className="mb-0 leading-[normal]">&#8203;</p>
        <p className="mb-0 leading-[normal]">&#8203;</p>
        <p className="leading-[normal]">
          {'For my next test, I dyed a handwoven sample of '}
          <button
            type="button"
            onClick={() => onNavigate('spinning-weaving')}
            className="inline cursor-pointer border-0 bg-transparent p-0 font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black underline decoration-solid [text-underline-position:from-font]"
            data-node-id="455:185"
          >
            shifu
          </button>
          {' fabric in my larger bucket vat. '}
        </p>
      </div>

      {/* Bucket & Control sample images */}
      <div className="absolute left-[520px] top-[4855px] h-[276px] w-[207px]" data-node-id="329:653">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img loading="lazy" decoding="async" alt="Dorozome bucket top view" className="absolute left-0 top-0 size-full max-w-none" src={imgImg75311} />
        </div>
      </div>
      <div className="absolute left-[782px] top-[4855px] h-[276px] w-[212px]" data-node-id="329:654">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img loading="lazy" decoding="async" alt="Dorozome bucket close-up" className="absolute left-0 top-[-2.54%] h-[102.54%] w-full max-w-none" src={imgImg75321} />
        </div>
      </div>
      <div className="absolute left-[520px] top-[4449px] h-[278px] w-[208px]" data-node-id="329:656">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img loading="lazy" decoding="async" alt="Control mud sample on 10/11" className="absolute left-0 top-0 size-full max-w-none" src={imgImg91561} />
        </div>
      </div>
      <div className="absolute left-[782px] top-[4449px] h-[278px] w-[212px]" data-node-id="329:657">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img loading="lazy" decoding="async" alt="Control mud sample on 10/23" className="absolute left-0 top-0 h-[101.8%] w-full max-w-none" src={imgImg92501} />
        </div>
      </div>

      <p className="absolute left-[782px] top-[4421px] h-[14px] w-[94px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black" data-node-id="329:658">
        10/23
      </p>
      <p className="absolute left-[729px] top-[4837px] h-[14px] w-[54px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black" data-node-id="455:177">
        10/23
      </p>
      <p className="absolute left-[520px] top-[4421px] h-[14px] w-[107px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black" data-node-id="329:659">
        10/11
      </p>
      <p
        className="absolute left-[756px] top-[6128px] w-[420px] -translate-x-1/2 [word-break:break-word] text-center font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black"
        data-node-id="329:662"
      >
        (Hover for details and click to expand)
      </p>

      <button
        type="button"
        onClick={() => onOpenImage(imgImg73931, 'Cotton test swatches comparing bucket and control bottle')}
        className="absolute left-[512px] top-[5447px] h-[290px] w-[489px] cursor-zoom-in border-0 bg-transparent p-0"
        data-node-id="334:666"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img loading="lazy" decoding="async" alt="Cotton test swatches comparing bucket and control bottle" className="absolute left-0 top-0 h-[126.65%] w-full max-w-none" src={imgImg73931} />
        </div>
        {/* ADDED CAPTION overlay (desktop): text is SWATCH_CAPTION at the top of this file */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 px-[12px] pb-[175px] pt-[36px] text-center font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black">
          {SWATCH_CAPTION}
        </span>
      </button>

      {/* Shifu dyeing progression 1–6 with hover captions + click to expand */}
      {/* 1. */}
      <div
        className="absolute left-[304px] top-[6217px] h-[352px] w-[264px] cursor-zoom-in outline-none"
        data-node-id="336:669"
        {...bindHoverAndExpand('336:669', imgImg73872, 'Step 1: Undyed shifu fabric')}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img loading="lazy" decoding="async" alt="Step 1: Undyed shifu fabric" className="absolute left-0 top-0 size-full max-w-none" src={imgImg73872} />
        </div>
        {hoveredId === '336:669' && (
          <div className="pointer-events-none absolute left-0 top-[352px] z-20 h-[67px] w-[227px]" data-node-id="465:200">
            <p className="absolute left-[1px] top-[6px] w-[180px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black">
              Undyed shifu fabric
            </p>
          </div>
        )}
      </div>

      {/* 2. */}
      <div
        className="absolute left-[680px] top-[6217px] h-[352px] w-[264px] cursor-zoom-in outline-none"
        data-node-id="336:670"
        {...bindHoverAndExpand('336:670', imgImg72052, 'Step 2: Initial tannin soak')}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img loading="lazy" decoding="async" alt="Step 2: Initial tannin soak" className="absolute left-[-22.16%] top-[-0.12%] h-full w-[126.98%] max-w-none" src={imgImg72052} />
        </div>
        {hoveredId === '336:670' && (
          <div className="pointer-events-none absolute left-0 top-[352px] z-20 h-[67px] w-[227px]" data-node-id="468:203">
            <p className="absolute left-0 top-[6px] w-[181px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black">
              Initial tannin soak
            </p>
          </div>
        )}
      </div>

      {/* 3. */}
      <div
        className="absolute left-[1056px] top-[6217px] h-[352px] w-[264px] cursor-zoom-in outline-none"
        data-node-id="336:674"
        {...bindHoverAndExpand('336:674', imgImg74672, 'Step 3: First dorozome vat soak')}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img loading="lazy" decoding="async" alt="Step 3: First dorozome vat soak" className="absolute left-0 top-0 size-full max-w-none" src={imgImg74672} />
        </div>
        {hoveredId === '336:674' && (
          <div className="pointer-events-none absolute left-0 top-[352px] z-20 h-[67px] w-[227px]" data-node-id="468:209">
            <p className="absolute left-0 top-[6px] w-[221px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black">
              First dorozome vat soak
            </p>
          </div>
        )}
      </div>

      {/* 4. */}
      <div
        className="absolute left-[304px] top-[6684px] h-[352px] w-[264px] cursor-zoom-in outline-none"
        data-node-id="336:672"
        {...bindHoverAndExpand('336:672', imgImg74732, 'Step 4: Color became more brown after drying')}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img loading="lazy" decoding="async" alt="Step 4: Color became more brown after drying" className="absolute left-0 top-0 size-full max-w-none" src={imgImg74732} />
        </div>
        {hoveredId === '336:672' && (
          <div className="pointer-events-none absolute left-0 top-[352px] z-20 h-[67px] w-[402px]" data-node-id="468:213">
            <p className="absolute left-0 top-[6px] w-[409px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black">
              The color became more brown after drying
            </p>
          </div>
        )}
      </div>

      {/* 5. */}
      <div
        className="absolute left-[680px] top-[6684px] h-[352px] w-[264px] cursor-zoom-in outline-none"
        data-node-id="336:671"
        {...bindHoverAndExpand('336:671', imgImg74842, 'Step 5: Second dorozome vat soak')}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img loading="lazy" decoding="async" alt="Step 5: Second dorozome vat soak" className="absolute left-0 top-0 size-full max-w-none" src={imgImg74842} />
        </div>
        {hoveredId === '336:671' && (
          <div className="pointer-events-none absolute left-0 top-[352px] z-20 h-[67px] w-[277px]" data-node-id="468:217">
            <p className="absolute left-0 top-[6px] w-[304px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black">
              Second dorozome vat soak
            </p>
          </div>
        )}
      </div>

      {/* 6. */}
      <div
        className="absolute left-[1056px] top-[6684px] h-[352px] w-[264px] cursor-zoom-in outline-none"
        data-node-id="336:673"
        {...bindHoverAndExpand('336:673', imgImg75132, 'Step 6: Final color after the second soak')}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img loading="lazy" decoding="async" alt="Step 6: Final color after the second soak" className="absolute left-0 top-0 size-full max-w-none" src={imgImg75132} />
        </div>
        {hoveredId === '336:673' && (
          <div className="pointer-events-none absolute left-0 top-[352px] z-20 h-[67px] w-[329px]" data-node-id="468:221">
            <p className="absolute left-0 top-[6px] w-[357px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black">
              Final color after the second soak
            </p>
          </div>
        )}
      </div>

      {/* Step numbers 1–6 */}
      <p className="absolute left-[256px] top-[6217px] h-[54px] w-[48px] [word-break:break-word] font-['Helvetica:Regular'] text-[32px] not-italic leading-[normal] text-black" data-node-id="336:676">1.</p>
      <p className="absolute left-[631px] top-[6217px] h-[54px] w-[48px] [word-break:break-word] font-['Helvetica:Regular'] text-[32px] not-italic leading-[normal] text-black" data-node-id="336:678">2.</p>
      <p className="absolute left-[1008px] top-[6220px] h-[54px] w-[48px] [word-break:break-word] font-['Helvetica:Regular'] text-[32px] not-italic leading-[normal] text-black" data-node-id="336:680">3.</p>
      <p className="absolute left-[256px] top-[6684px] h-[54px] w-[48px] [word-break:break-word] font-['Helvetica:Regular'] text-[32px] not-italic leading-[normal] text-black" data-node-id="336:682">4.</p>
      <p className="absolute left-[628px] top-[6684px] h-[54px] w-[48px] [word-break:break-word] font-['Helvetica:Regular'] text-[32px] not-italic leading-[normal] text-black" data-node-id="336:684">5.</p>
      <p className="absolute left-[1008px] top-[6684px] h-[54px] w-[48px] [word-break:break-word] font-['Helvetica:Regular'] text-[32px] not-italic leading-[normal] text-black" data-node-id="336:686">6.</p>

      {/* Sticky gradient bar 3: Dyeing */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 top-[3970px] z-[32] h-[3374px]"
        data-node-id="315:580"
      >
        <div className="sticky top-0 h-[83px] w-[1512px]">
          <img
            loading="lazy"
            decoding="async"
            alt=""
            className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
            src={imgRectangle10}
          />
        </div>
      </div>

      <p
        className="absolute left-[757.5px] top-[4730px] h-[37px] w-[473px] -translate-x-1/2 [word-break:break-word] text-center font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black"
        data-node-id="455:175"
      >
        Control mud sample
      </p>
      <p
        className="absolute left-[757.5px] top-[5135px] h-[35px] w-[473px] -translate-x-1/2 [word-break:break-word] text-center font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black"
        data-node-id="455:176"
      >
        Dorozome bucket
      </p>

      <p
        className="absolute left-[812px] top-[7134px] h-[127px] w-[936px] -translate-x-1/2 [word-break:break-word] text-center font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black"
        data-node-id="468:225"
      >
        Due to soaking the fabric in catechu tannin extract overnight multiple times, the shifu became fragile when pulled with enough force. Future iterations will shorten this stage so as not to damage the yarns and possibly integrate konjac starch to strengthen the fibers.
      </p>
    </>
  );
}

const SHIFU_STEPS = [
  {
    id: '336:669',
    num: '1.',
    img: imgImg73872,
    caption: 'Undyed shifu fabric',
    imgClass: 'size-full object-cover',
  },
  {
    id: '336:670',
    num: '2.',
    img: imgImg72052,
    caption: 'Initial tannin soak',
    imgClass: 'absolute left-[-22.16%] top-[-0.12%] h-full w-[126.98%] max-w-none',
  },
  {
    id: '336:674',
    num: '3.',
    img: imgImg74672,
    caption: 'First dorozome vat soak',
    imgClass: 'size-full object-cover',
  },
  {
    id: '336:672',
    num: '4.',
    img: imgImg74732,
    caption: 'The color became more brown after drying',
    imgClass: 'size-full object-cover',
  },
  {
    id: '336:671',
    num: '5.',
    img: imgImg74842,
    caption: 'Second dorozome vat soak',
    imgClass: 'size-full object-cover',
  },
  {
    id: '336:673',
    num: '6.',
    img: imgImg75132,
    caption: 'Final color after the second soak',
    imgClass: 'size-full object-cover',
  },
];

function DorozomeMobileContent({ onNavigate, onOpenImage }: DorozomeViewProps) {
  const { scrollToElementId } = useArtboard();

  return (
    <main className="w-full bg-white pb-[56px]">
      {/* TOP / RESEARCH SECTION */}
      <section className="relative">
        <div className="sticky top-0 z-30 h-[56px] w-full">
          <img alt="" className="pointer-events-none size-full object-cover" src={imgRectangle5} />
        </div>

        <div className="mx-auto max-w-[430px] px-[16px] pt-[12px]">
          <h1
            className="font-['Doto:SemiBold'] text-[50px] font-semibold leading-[50px] text-[#3a2b1c]"
            style={{ fontVariationSettings: '"ROND" 0' }}
          >
            Dorozome
          </h1>

          <nav aria-label="Dorozome sections" className="mt-[18px]">
            <p
              className="font-['Doto:Regular'] text-[22px] font-normal text-[#3a2b1c]"
              style={{ fontVariationSettings: '"ROND" 0' }}
            >
              Navigate to:
            </p>
            <div className="mt-[6px] flex flex-col items-start gap-[2px] pl-[12px]">
              {[
                { label: 'Research', target: 'dorozome-mobile-research', offset: 60 },
                { label: 'Process', target: 'dorozome-mobile-process', offset: 0 },
                { label: 'Dyeing', target: 'dorozome-mobile-dyeing', offset: 0 },
              ].map((item) => (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => scrollToElementId(item.target, item.offset)}
                  className="flex min-h-[36px] cursor-pointer items-center gap-[8px] border-0 bg-transparent p-0 font-['Doto:Regular'] text-[22px] text-[#3a2b1c]"
                  style={{ fontVariationSettings: '"ROND" 0' }}
                >
                  <span className="animate-figma-blink">{'>'}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </nav>

          {/* Research heading with Doto SemiBold bullet & blinking cursor */}
          <div id="dorozome-mobile-research" className="mt-[30px]">
            <h2
              className="flex items-baseline gap-[10px] font-['Doto:SemiBold'] text-[34px] font-semibold leading-[normal] text-[#3a2b1c]"
              style={{ fontVariationSettings: '"ROND" 0' }}
            >
              <span aria-hidden="true">•</span>
              <span>
                Research<span className="animate-figma-blink inline-block">_</span>
              </span>
            </h2>
            <p className="mt-[4px] font-['Helvetica:Regular'] text-[15px] not-italic text-black">
              09.12.2026-10.06.2026
            </p>
          </div>

          <div className="mt-[16px] space-y-[14px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
            <p className="font-['Helvetica:Bold']">
              Dorozome (mud dyeing) is a traditional Japanese dyeing technique originating in Amami Ōshima.
            </p>
            <p>
              The process involves soaking fabric (typically silk yarn) in a tannin extract derived from the sharinbai (車輪梅) plant.
            </p>
            <p>
              Sharinbai dyed fabric is then rubbed into the Ōshima mud, which causes a reaction, turning the fibers a rich brown to black color.
            </p>
            <p>
              This process is then repeated numerous times until the intended depth of color is reached.
            </p>
          </div>

          <div className="mt-[20px] grid grid-cols-2 gap-[12px]">
            <div>
              <div className="relative aspect-[303/404] w-full overflow-hidden">
                <img
                  alt="A mud field (dorota) in Amami Oshima"
                  className="pointer-events-none size-full object-cover"
                  src={imgImage1}
                />
              </div>
              <p className="mt-[6px] font-['Helvetica:Regular'] text-[13px] not-italic leading-[1.35] text-black">
                A mud field (dorota 泥田) in Amami Ōshima used for dyeing
              </p>
            </div>
            <div>
              <div className="relative aspect-[303/405] w-full overflow-hidden">
                <img
                  loading="lazy"
                  decoding="async"
                  alt="Sharinbai tannin extract"
                  className="pointer-events-none size-full object-cover"
                  src={imgImage2}
                />
              </div>
              <p className="mt-[6px] font-['Helvetica:Regular'] text-[13px] not-italic leading-[1.35] text-black">
                Sharinbai tannin extract, made by boiling the wood for hours
              </p>
            </div>
          </div>

          <p className="mt-[28px] font-['Helvetica:Bold'] text-[15px] not-italic leading-[1.45] text-black">
            {'By referencing '}
            <a
              className="underline decoration-solid [text-underline-position:from-font]"
              href="https://drive.google.com/drive/folders/1atUPW7VzDA9a7bmAETYEVm8xWDqORR3R?usp=sharing"
              target="_blank"
              rel="noreferrer"
            >
              research
            </a>
            {' detailing this practice, I learned:'}
          </p>

          <div className="mt-[14px] space-y-[12px] border-l-2 border-[#3a2b1c]/20 pl-[14px]">
            {RESEARCH_FINDINGS.map((item) => (
              <p
                key={item.id}
                className="font-['Helvetica:Regular'] text-[14.5px] not-italic leading-[1.45] text-black"
              >
                {item.text}
              </p>
            ))}
          </div>

          <p className="mt-[28px] text-center font-['Helvetica:Bold'] text-[15px] not-italic leading-[1.45] text-black">
            Through these findings, I devised a way to recreate this process at home in the Bay Area:
          </p>

          <ol className="mt-[16px] list-inside list-decimal space-y-[14px] text-center font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
            <li>
              Recreate the clay’s mineral structure using dry ceramic/cosmetic clays to create a favorable environment for the preferred microbes
            </li>
            <li>
              Get a soil sample from a site with similar microbiology to Ōshima’s mud dyeing fields
            </li>
            <li>
              {'Chemically synthesize '}
              <a
                className="underline decoration-solid [text-underline-position:from-font]"
                href="https://en.wikipedia.org/wiki/Ferrihydrite"
                target="_blank"
                rel="noreferrer"
              >
                ferrihydrite
              </a>
              , an iron oxide also found naturally that provides steady food and iron for the microbes in the mud
            </li>
          </ol>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section id="dorozome-mobile-process" className="relative mt-[44px]">
        <div className="sticky top-0 z-[31] h-[56px] w-full">
          <img loading="lazy" decoding="async" alt="" className="pointer-events-none size-full object-cover" src={imgRectangle6} />
        </div>

        <div className="mx-auto max-w-[430px] px-[16px] pt-[12px]">
          <h2
            className="flex items-baseline gap-[10px] font-['Doto:SemiBold'] text-[34px] font-semibold leading-[normal] text-[#3a2b1c]"
            style={{ fontVariationSettings: '"ROND" 0' }}
          >
            <span aria-hidden="true">•</span>
            <span>
              Process<span className="animate-figma-blink inline-block">_</span>
            </span>
          </h2>
          <p className="mt-[4px] font-['Helvetica:Regular'] text-[15px] not-italic text-black">
            10.06.2026 – 10.09.2026
          </p>

          {/* Step 1 */}
          <div className="mt-[20px] space-y-[10px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
            <p className="font-['Helvetica:Bold']">Step 1: Creating the Clay Composition</p>
            <p>
              By referencing soil studies conducted in Ōshima, I was able to estimate the mineral ratios in the mud used for dyeing.
            </p>
            <p>
              I sourced ceramic/cosmetic clays with the right constitutions to serve as important mineral components.
            </p>
            <p>
              These included products such as mica powder, glacial nontronite clay, and kaolinite clay.
            </p>
          </div>

          {/* Step 2 */}
          <div className="mt-[26px] space-y-[10px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
            <p className="font-['Helvetica:Bold']">Step 2: Finding a Microbial Sample</p>
            <p>
              The dorota/muddy fields used in Ōshima are rice paddies with stagnant freshwater.
            </p>
            <p>
              Many of the wetlands easily accessible to me had chemical contamination issues, so I determined that locating an organic rice farm would be a better option.
            </p>
            <p>
              I was able to get in contact with Pleasant Grove Farms to collect soil samples from their rice paddies in the Sacramento Valley.
            </p>
          </div>

          <div className="mt-[16px] grid grid-cols-2 gap-[12px]">
            <div>
              <div className="relative aspect-[288/384] w-full overflow-hidden">
                <img
                  loading="lazy"
                  decoding="async"
                  alt="Pleasant Grove Farms rice paddy"
                  className="pointer-events-none size-full object-cover"
                  src={imgImg73172}
                />
              </div>
              <p className="mt-[6px] font-['Helvetica:Regular'] text-[13px] not-italic leading-[1.35] text-black">
                The soil collection site/rice paddy
              </p>
            </div>

            <div>
              <div className="relative aspect-[288/384] w-full overflow-hidden">
                <img
                  loading="lazy"
                  decoding="async"
                  alt="Irrigation channel at Pleasant Grove Farms"
                  className="pointer-events-none size-full object-cover"
                  src={imgImg73182}
                />
              </div>
              <p className="mt-[6px] font-['Helvetica:Regular'] text-[13px] not-italic leading-[1.35] text-black">
                Pleasant Grove Farms has been certified organic since 1985 and also uses regenerative farming practices
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="mt-[26px] space-y-[10px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
            <p className="font-['Helvetica:Bold']">Step 3: Synthesizing Ferrihydrite</p>
            <p>
              Ferrihydrite is a form of rust that occurs naturally but rapidly crystallizes over time into more structured forms of rust.
            </p>
            <p>
              There are multiple forms of ferrihydrite but the most easily digestible (for microbes) is 2-line ferrihydrite, which is also the most unstable form of the mineral.
            </p>
            <p>
              Because of this, I would have to use the ferrihydrite very quickly after synthesizing it.
            </p>
            <p>
              I worked with a lab at Stanford University to synthesize the mineral in the proper form so the microbes could easily digest it.
            </p>
          </div>

          <div className="mx-auto mt-[16px] w-[240px] aspect-[292/389] overflow-hidden">
            <img
              loading="lazy"
              decoding="async"
              alt="Stanford University chemistry lab"
              className="pointer-events-none size-full object-cover"
              src={imgStanfordLab}
            />
          </div>
        </div>
      </section>

      {/* DYEING SECTION */}
      <section id="dorozome-mobile-dyeing" className="relative mt-[44px]">
        <div className="sticky top-0 z-[32] h-[56px] w-full">
          <img loading="lazy" decoding="async" alt="" className="pointer-events-none size-full object-cover" src={imgRectangle10} />
        </div>

        <div className="mx-auto max-w-[430px] px-[16px] pt-[12px]">
          <h2
            className="flex items-baseline gap-[10px] font-['Doto:SemiBold'] text-[34px] font-semibold leading-[normal] text-[#3a2b1c]"
            style={{ fontVariationSettings: '"ROND" 0' }}
          >
            <span aria-hidden="true">•</span>
            <span>
              Dyeing<span className="animate-figma-blink inline-block">_</span>
            </span>
          </h2>
          <p className="mt-[4px] font-['Helvetica:Regular'] text-[15px] not-italic text-black">
            10.23.2026 – present
          </p>

          <p className="mt-[18px] text-center font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
            On October 9th 2026, I established a dye bucket as well as a smaller control sample. The color of the mud shifted considerably over 1-2 weeks due to the reduction of iron in the mud itself and development of microbial cultures.
          </p>

          {/* Control mud sample */}
          <div className="mt-[20px]">
            <div className="grid grid-cols-2 gap-[12px]">
              <div>
                <p className="mb-[4px] font-['Helvetica:Regular'] text-[14px] text-black">10/11</p>
                <div className="relative aspect-[208/278] w-full overflow-hidden">
                  <img loading="lazy" decoding="async" alt="Control mud sample on 10/11" className="pointer-events-none size-full object-cover" src={imgImg91561} />
                </div>
              </div>
              <div>
                <p className="mb-[4px] font-['Helvetica:Regular'] text-[14px] text-black">10/23</p>
                <div className="relative aspect-[212/278] w-full overflow-hidden">
                  <img loading="lazy" decoding="async" alt="Control mud sample on 10/23" className="pointer-events-none absolute left-0 top-0 h-[101.8%] w-full max-w-none" src={imgImg92501} />
                </div>
              </div>
            </div>
            <p className="mt-[8px] text-center font-['Helvetica:Regular'] text-[15px] text-black">
              Control mud sample
            </p>
          </div>

          {/* Dorozome bucket */}
          <div className="mt-[24px]">
            <p className="mb-[4px] text-center font-['Helvetica:Regular'] text-[14px] text-black">10/23</p>
            <div className="grid grid-cols-2 gap-[12px]">
              <div className="relative aspect-[207/276] w-full overflow-hidden">
                <img loading="lazy" decoding="async" alt="Dorozome bucket top view" className="pointer-events-none size-full object-cover" src={imgImg75311} />
              </div>
              <div className="relative aspect-[212/276] w-full overflow-hidden">
                <img loading="lazy" decoding="async" alt="Dorozome bucket close-up" className="pointer-events-none absolute left-0 top-[-2.54%] h-[102.54%] w-full max-w-none" src={imgImg75321} />
              </div>
            </div>
            <p className="mt-[8px] text-center font-['Helvetica:Regular'] text-[15px] text-black">
              Dorozome bucket
            </p>
          </div>

          <p className="mt-[28px] text-center font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
            After the color of the mud visibly changed, I did my first test. I dyed two pieces of tannin-soaked cotton in both the bucket and smaller bottle to compare them.
          </p>

          <button
            type="button"
            onClick={() => onOpenImage(imgImg73931, 'Cotton test swatches comparing bucket and control bottle')}
            className="relative mt-[14px] block aspect-[489/290] w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
          >
            <img
              loading="lazy"
              decoding="async"
              alt="Cotton test swatches comparing bucket and control bottle"
              className="pointer-events-none absolute left-0 top-0 h-[126.65%] w-full max-w-none"
              src={imgImg73931}
            />
            {/* ADDED CAPTION overlay (mobile): text is SWATCH_CAPTION at the top of this file */}
            <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-[12px] pb-[10px] pt-[36px] text-center font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black">
              {SWATCH_CAPTION}
            </span>
          </button>

          <div className="mt-[22px] space-y-[18px] text-center font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
            <p>
              The control mud showed the darkest color, possibly from the higher ferrihydrite to clay ratio. The bucket also substantially dyed the cotton, though to a lesser degree than the smaller mud sample.
            </p>
            <p>
              {'For my next test, I dyed a handwoven sample of '}
              <button
                type="button"
                onClick={() => onNavigate('spinning-weaving')}
                className="inline cursor-pointer border-0 bg-transparent p-0 font-['Helvetica:Regular'] text-[15px] not-italic text-black underline decoration-solid [text-underline-position:from-font]"
              >
                shifu
              </button>
              {' fabric in my larger bucket vat.'}
            </p>
          </div>

          <p className="mt-[20px] text-center font-['Helvetica:Regular'] text-[14px] text-black">
            (Tap to expand)
          </p>

          {/* 2x3 Shifu Dyeing Progression */}
          <div className="mt-[10px] grid grid-cols-2 gap-x-[12px] gap-y-[18px]">
            {SHIFU_STEPS.map((step) => (
              <div key={step.id}>
                <span className="mb-[4px] block font-['Helvetica:Regular'] text-[18px] text-black">
                  {step.num}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenImage(step.img, `Step ${step.num} ${step.caption}`)}
                  className="relative block aspect-[264/352] w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
                >
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={`Step ${step.num} ${step.caption}`}
                    className={`pointer-events-none ${step.imgClass}`}
                    src={step.img}
                  />
                </button>
                <p className="mt-[6px] font-['Helvetica:Regular'] text-[13px] not-italic leading-[1.35] text-black">
                  {step.caption}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-[28px] text-center font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
            Due to soaking the fabric in catechu tannin extract overnight multiple times, the shifu became fragile when pulled with enough force. Future iterations will shorten this stage so as not to damage the yarns and possibly integrate konjac starch to strengthen the fibers.
          </p>
        </div>
      </section>
    </main>
  );
}

export default function DorozomePage({ onNavigate }: DorozomePageProps) {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);
  const openImage = (src: string, alt: string) => setSelectedImage({ src, alt });

  return (
    <>
      <ArtboardShell
        height={7344}
        nodeId="210:356"
        name="dorozome"
        onNavigate={onNavigate}
        nav={{
          showHome: true,
          backTarget: {
            route: 'textile',
            icon: 'fabric',
            label: 'Back to Textile Development',
          },
          showTop: true,
          topLeft: 1465,
          topWidth: 47,
          topHeight: 26,
          topCentered: true,
          fixed: true,
        }}
        mobileNavTransparent
        mobileContent={<DorozomeMobileContent onNavigate={onNavigate} onOpenImage={openImage} />}
      >
        <DorozomeContent onNavigate={onNavigate} onOpenImage={openImage} />
      </ArtboardShell>

      <ImageLightbox
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </>
  );
}
