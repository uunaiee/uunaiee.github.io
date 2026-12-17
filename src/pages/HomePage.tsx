import ArtboardShell, { ASSET_PREFIX } from '../components/ArtboardShell';
import type { NavigateFn } from '../types';

const imgHero = `${ASSET_PREFIX}/a8cb4edcbdac3c5f.png`;
const imgPrintmaking = `${ASSET_PREFIX}/7cf1b67622fc48e9.png`;
const imgDesign = `${ASSET_PREFIX}/85d9877cc7380d54.png`;
const imgAnimation = `${ASSET_PREFIX}/f027a2d45c250092.png`;
const imgTextile = `${ASSET_PREFIX}/bc380605bc310825.png`;

interface HomePageProps {
  onNavigate: NavigateFn;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const mobileContent = (
    <main className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col justify-between px-[16px] pb-[28px] pt-[18px] relative bottom-[0px] top-[-10px]">
      {/* Hero: Andrew Landay modular pixel title + blinking vertical About indicator */}
      <button
        type="button"
        onClick={() => onNavigate('about')}
        aria-label="About Andrew Landay"
        className="relative mx-auto block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
        data-node-id="715:1644"
      >
        <div
          className="animate-figma-blink pointer-events-none absolute font-['Doto:Bold'] text-[16px] font-bold leading-[15px] text-[#3a2b1c]"
          style={{ fontVariationSettings: '"ROND" 0', bottom: "64px", left: "-10px", right: "386px", top: "27px" }}
          aria-hidden="true"
        >
          <p className="relative bottom-[0px] top-[100px] mb-0">{'>'}</p>
          <p className="relative bottom-[0px] top-[100px] mb-0">A</p>
          <p className="relative bottom-[0px] top-[100px] mb-0">b</p>
          <p className="relative bottom-[0px] top-[100px] mb-0">o</p>
          <p className="relative bottom-[0px] top-[100px] mb-0">u</p>
          <p className="relative bottom-[0px] top-[100px] mb-0">t</p>
          <p className="relative bottom-[0px] top-[100px]">{'>'}</p>
        </div>
        <div className="relative bottom-[0px] top-[100px] aspect-[932/459] w-full overflow-hidden">
          <img
            alt="Andrew Landay modular pixel title"
            className="pointer-events-none absolute left-[-0.01%] top-0 h-[112.42%] w-[100.03%] max-w-none"
            src={imgHero}
          />
        </div>
      </button>

      {/* 2x2 Category Grid optimized for iPhone 13 mini (375x812) */}
      <nav aria-label="Portfolio sections" className="mt-[22px] grid grid-cols-2 gap-x-[16px] gap-y-[22px]">
        <button
          type="button"
          onClick={() => onNavigate('printmaking')}
          className="flex cursor-pointer flex-col items-center border-0 bg-transparent p-0 text-center relative bottom-[0px] top-[-10px]"
        >
          <span
            className="mb-[8px] flex min-h-[42px] items-end justify-center font-['Doto:Bold'] text-[16px] font-bold leading-[1.15] text-black"
            style={{ fontVariationSettings: '"ROND" 0', position: "relative", bottom: "0px", top: "-10px" }}
          >
            Printmaking +<br />
            Illustration
          </span>
          <span className="relative block aspect-[258/250] w-full overflow-hidden">
            <img
              alt="Printmaking + Illustration preview"
              className="pointer-events-none size-full object-cover"
              src={imgPrintmaking}
            />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('textile')}
          className="flex cursor-pointer flex-col items-center border-0 bg-transparent p-0 text-center relative bottom-[0px] top-[-10px]"
        >
          <span
            className="mb-[8px] flex min-h-[42px] items-end justify-center font-['Doto:Bold'] text-[16px] font-bold leading-[1.15] text-black"
            style={{ fontVariationSettings: '"ROND" 0', position: "relative", bottom: "0px", top: "-10px" }}
          >
            Textile
            <br />
            Development
          </span>
          <span className="relative block aspect-square w-full overflow-hidden">
            <img
              alt="Textile Development preview"
              className="pointer-events-none size-full object-cover"
              src={imgTextile}
            />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('animation')}
          className="flex cursor-pointer flex-col items-center border-0 bg-transparent p-0 text-center relative bottom-[0px] top-[-10px]"
        >
          <span
            className="mb-[8px] flex min-h-[42px] items-end justify-center font-['Doto:Bold'] text-[16px] font-bold leading-[1.15] text-black"
            style={{ fontVariationSettings: '"ROND" 0', position: "relative", bottom: "0px", top: "-10px" }}
          >
            Animation +<br />
            Sound
          </span>
          <span className="relative block aspect-[274/250] w-full overflow-hidden">
            <img
              alt="Animation + Sound preview"
              className="pointer-events-none size-full object-cover"
              src={imgAnimation}
            />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('design')}
          className="flex cursor-pointer flex-col items-center border-0 bg-transparent p-0 text-center relative bottom-[0px] top-[-10px]"
        >
          <span
            className="mb-[8px] flex min-h-[42px] items-end justify-center font-['Doto:Bold'] text-[16px] font-bold leading-[1.15] text-black"
            style={{ fontVariationSettings: '"ROND" 0', position: "relative", bottom: "0px", top: "-10px" }}
          >
            Design
          </span>
          <span className="relative block aspect-square w-full overflow-hidden">
            <img
              alt="Design preview"
              className="pointer-events-none size-full object-cover"
              src={imgDesign}
            />
          </span>
        </button>
      </nav>
    </main>
  );

  return (
    <ArtboardShell
      height={660}
      nodeId="630:126"
      name="START/HOME PAGE"
      onNavigate={onNavigate}
      mobileContent={mobileContent}
    >
      <div
        className="absolute left-[431.7px] top-[23.4px] h-[335.3px] w-[680.8px]"
        data-node-id="630:127"
        data-name="261208_212254_103754 1"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            alt="Andrew Landay modular pixel title"
            className="absolute left-[-0.01%] top-0 h-[112.42%] w-[100.03%] max-w-none"
            src={imgHero}
          />
        </div>
      </div>

      <div
        className="absolute left-[248.3px] top-[468.2px] h-[182.6px] w-[188.4px]"
        data-node-id="630:128"
        data-name="image 3"
      >
        <img
          alt="Printmaking + Illustration preview"
          className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
          src={imgPrintmaking}
        />
      </div>

      <div
        className="absolute left-[1078.1px] top-[468.2px] size-[182.6px]"
        data-node-id="630:129"
        data-name="image 5"
      >
        <img
          alt="Design preview"
          className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
          src={imgDesign}
        />
      </div>

      <div
        className="absolute left-[896.6px] top-[376.5px] h-[76px] w-[219px] -translate-x-1/2 [word-break:break-word] text-center font-['Doto:Bold'] text-[32px] font-bold leading-[0] text-black"
        data-node-id="630:131"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        <p className="mb-0 leading-[normal]">Animation +</p>
        <p className="leading-[normal]">Sound</p>
      </div>

      <div
        className="absolute left-[611.4px] top-[376.5px] h-[76px] w-[416px] -translate-x-1/2 whitespace-pre-wrap [word-break:break-word] text-center font-['Doto:Bold'] text-[32px] font-bold leading-[0] text-black"
        data-node-id="630:132"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        <p className="mb-0 leading-[normal]">{`Textile `}</p>
        <p className="leading-[normal]">Development</p>
      </div>

      <p
        className="absolute left-[1169.4px] top-[409.9px] h-[76px] w-[416px] -translate-x-1/2 [word-break:break-word] text-center font-['Doto:Bold'] text-[32px] font-bold leading-[normal] text-black"
        data-node-id="630:133"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        Design
      </p>

      <div
        className="absolute left-[791.8px] top-[468.2px] h-[182.6px] w-[200.1px]"
        data-node-id="630:134"
        data-name="image 6"
      >
        <img
          alt="Animation + Sound preview"
          className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
          src={imgAnimation}
        />
      </div>

      <p
        className="absolute left-[344.8px] top-[376.5px] h-[76px] w-[416px] -translate-x-1/2 [word-break:break-word] text-center font-['Doto:Bold'] text-[32px] font-bold leading-[normal] text-black"
        data-node-id="613:79"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        Printmaking + Illustration
      </p>

      <div
        className="animate-figma-blink pointer-events-none absolute left-[416.2px] top-[55.7px] h-[119px] w-[98px]"
        data-node-id="653:220"
        data-name="Textile Development_"
      >
        <div
          className="absolute inset-0 whitespace-pre-wrap [word-break:break-word] font-['Doto:Bold'] text-[32px] font-bold leading-[0] text-[#3a2b1c]"
          data-node-id="I653:220;172:334"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <p className="mb-0 leading-[28px]">&#8203;</p>
          <p className="mb-0 leading-[28px]">{`> `}</p>
          <p className="mb-0 leading-[28px]">A</p>
          <p className="mb-0 leading-[28px]">b</p>
          <p className="mb-0 leading-[28px]">o</p>
          <p className="mb-0 leading-[28px]">u</p>
          <p className="mb-0 leading-[28px]">t</p>
          <p className="leading-[28px]">{`>`}</p>
        </div>
      </div>

      <div
        className="absolute left-[523px] top-[468.2px] size-[182.6px]"
        data-node-id="653:223"
        data-name="E9A41CB0-47FB-4172-A857-C1816C3CB497_1_201_a 1"
      >
        <img
          alt="Textile Development preview"
          className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
          src={imgTextile}
        />
      </div>

      {/* Interactive navigation hitboxes matching Figma prototype */}
      <button
        type="button"
        onClick={() => onNavigate('textile')}
        aria-label="Textile Development"
        className="absolute left-[512.1px] top-[376.5px] block h-[274.3px] w-[193.5px] cursor-pointer border-0 bg-transparent p-0"
        data-node-id="660:240"
      />
      <button
        type="button"
        onClick={() => onNavigate('printmaking')}
        aria-label="Printmaking + Illustration"
        className="absolute left-[246.2px] top-[376.5px] block h-[274.3px] w-[193.5px] cursor-pointer border-0 bg-transparent p-0"
        data-node-id="660:250"
      />
      <button
        type="button"
        onClick={() => onNavigate('animation')}
        aria-label="Animation + Sound"
        className="absolute left-[791.8px] top-[376.5px] block h-[274.3px] w-[200.1px] cursor-pointer border-0 bg-transparent p-0"
        data-node-id="688:292"
      />
      <button
        type="button"
        onClick={() => onNavigate('design')}
        aria-label="Design"
        className="absolute left-[1069.4px] top-[376.5px] block h-[274.3px] w-[200.1px] cursor-pointer border-0 bg-transparent p-0"
        data-node-id="755:1684"
      />
      <button
        type="button"
        onClick={() => onNavigate('about')}
        aria-label="About Andrew Landay"
        className="absolute left-[416.2px] top-[33.6px] block h-[303.9px] w-[678.8px] cursor-pointer border-0 bg-[#d9d9d900] p-0"
        data-node-id="715:1644"
      />
    </ArtboardShell>
  );
}
