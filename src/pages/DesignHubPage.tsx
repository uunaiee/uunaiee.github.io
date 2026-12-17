import ArtboardShell, { ASSET_PREFIX } from '../components/ArtboardShell';
import type { NavigateFn } from '../types';

const imgBlobModules = `${ASSET_PREFIX}/dd7271c44eae4162.png`;
const imgBlobMisc = `${ASSET_PREFIX}/b35912f2f80ea599.png`;
const imgBlobNacre = `${ASSET_PREFIX}/ef254000f0a0e499.webp`;
const imgThumbMisc = `${ASSET_PREFIX}/b1629312c6e2b45d.png`;
const imgThumbNacre = `${ASSET_PREFIX}/seaglass.webp`;

interface DesignHubPageProps {
  onNavigate: NavigateFn;
}

export default function DesignHubPage({ onNavigate }: DesignHubPageProps) {
  const mobileContent = (
    <main className="mx-auto flex w-full max-w-[430px] flex-col items-center px-[16px] pb-[0px] pt-[66px]">
      <p
        className="mb-[14px] text-center font-['Doto:SemiBold'] text-[44px] font-semibold leading-[44px] text-black"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        Design
        <span className="animate-figma-blink inline-block">_</span>
      </p>

      <div className="flex w-full flex-col items-center gap-[12px]">
        {/* Modules cluster */}
        <button
          type="button"
          onClick={() => onNavigate('modules')}
          aria-label="Modules"
          className="relative block cursor-pointer border-0 bg-transparent p-0 text-left"
          style={{ width: 391, height: 279, zoom: 330 / 391 }}
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              alt=""
              className="absolute left-0 top-[-16.49%] h-[140.14%] w-full max-w-none"
              src={imgBlobModules}
            />
          </div>
          <p
            className="pointer-events-none absolute left-[84px] top-[149px] w-[224px] font-['Doto:SemiBold'] text-[48px] font-semibold leading-[normal] text-black"
            style={{ fontVariationSettings: '"ROND" 0' }}
          >
            Modules
          </p>
        </button>

        {/* Nacre cluster */}
        <button
          type="button"
          onClick={() => onNavigate('nacre')}
          aria-label="Nacre"
          className="relative block cursor-pointer border-0 bg-transparent p-0 text-left"
          style={{ width: 391, height: 391, zoom: 310 / 391 }}
        >
          <img
            alt=""
            className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
            src={imgBlobNacre}
          />
          <img
            alt=""
            className="pointer-events-none absolute left-[115px] top-[71px] h-[166px] w-[166px] object-cover"
            src={imgThumbNacre}
          />
          <p
            className="pointer-events-none absolute left-[126px] top-[237px] w-[224px] font-['Doto:SemiBold'] text-[48px] font-semibold leading-[normal] text-black"
            style={{ fontVariationSettings: '"ROND" 0' }}
          >
            Nacre
          </p>
        </button>

        {/* Misc. Work cluster */}
        <button
          type="button"
          onClick={() => onNavigate('misc')}
          aria-label="Miscellaneous Work"
          className="block cursor-pointer border-0 bg-transparent p-0 text-left"
          style={{ width: 471, height: "406px", zoom: 336 / 471, position: "relative", bottom: "0px", top: "-60px" }}
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              alt=""
              className="absolute left-0 top-0 h-[116.01%] w-full max-w-none"
              src={imgBlobMisc}
            />
          </div>
          <div className="pointer-events-none absolute left-[197px] top-[91px] flex h-[170px] w-[127px] items-center justify-center">
            <div className="flex-none rotate-180 -scale-y-100">
              <img
                alt=""
                className="h-[170px] w-[127px] object-cover"
                src={imgThumbMisc}
              />
            </div>
          </div>
          <p
            className="pointer-events-none absolute left-[124px] top-[259px] w-[347px] font-['Doto:SemiBold'] text-[48px] font-semibold leading-[normal] text-black"
            style={{ fontVariationSettings: '"ROND" 0' }}
          >
            Misc. Work
          </p>
        </button>
      </div>
    </main>
  );

  return (
    <ArtboardShell
      height={750}
      nodeId="753:1655"
      name='MacBook Pro 14" - 7'
      onNavigate={onNavigate}
      nav={{ showHome: true, fixed: false }}
      mobileContent={mobileContent}
    >
      {/* Blinking cursor behind Design */}
      <div
        className="animate-figma-blink pointer-events-none absolute left-[514.6px] top-[605.4px] h-[190px] w-[796px]"
        data-node-id="753:1656"
        data-name="Textile Development_"
      >
        <p
          className="absolute inset-0 [word-break:break-word] font-['Doto:SemiBold'] text-[96px] font-semibold leading-[0] text-black"
          data-node-id="I753:1656;172:334"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <span className="leading-[96px] text-white">Design</span>
          <span className="leading-[96px]">_</span>
        </p>
      </div>

      <p
        className="absolute left-[514.6px] top-[605.4px] h-[190px] w-[796px] [word-break:break-word] font-['Doto:SemiBold'] text-[96px] font-semibold leading-[96px] text-black"
        data-node-id="753:1666"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        Design
      </p>

      {/* Left blob: Modules */}
      <button
        type="button"
        onClick={() => onNavigate('modules')}
        aria-label="Modules"
        className="absolute left-[138.2px] top-[314.2px] block h-[245.5px] w-[344.1px] cursor-pointer border-0 bg-transparent p-0"
        data-node-id="753:1677"
        data-name="261211_173221_11426 1"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            alt=""
            className="absolute left-0 top-[-16.49%] h-[140.14%] w-full max-w-none"
            src={imgBlobModules}
          />
        </div>
      </button>

      {/* Right blob: Misc. Work */}
   <button
        type="button"
        onClick={() => onNavigate('misc')}
        aria-label="Miscellaneous Work"
        className="absolute left-[932px] top-[180.6px] block h-[401.1px] w-[465.3px] cursor-pointer border-0 bg-transparent p-0"
        data-node-id="753:1678"
        data-name="261211_173312_14463 1"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            alt=""
            className="absolute left-0 top-0 h-[116.01%] w-full max-w-none"
            src={imgBlobMisc}
          />
        </div>
      </button>

      {/* Center blob: Nacre */}
      <button
        type="button"
        onClick={() => onNavigate('nacre')}
        aria-label="Nacre"
        className="absolute left-[562.4px] top-[65.1px] block size-[344.1px] cursor-pointer border-0 bg-transparent p-0"
        data-node-id="753:1679"
        data-name="261211_173354_16946 1"
      >
        <img
          alt=""
          className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
          src={imgBlobNacre}
        />
      </button>

      <p
        className="pointer-events-none absolute left-[198.7px] top-[441.4px] h-[65px] w-[224px] [word-break:break-word] font-['Doto:SemiBold'] text-[48px] font-semibold leading-[normal] text-black"
        data-node-id="753:1680"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        Modules
      </p>

      <p
        className="pointer-events-none absolute left-[659.8px] top-[277.6px] h-[65px] w-[224px] [word-break:break-word] font-['Doto:SemiBold'] text-[48px] font-semibold leading-[normal] text-black"
        data-node-id="755:1681"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        Nacre
      </p>

      <p
        className="pointer-events-none absolute left-[1013.4px] top-[435px] h-[98px] w-[347px] [word-break:break-word] text-center font-['Doto:SemiBold'] text-[48px] font-semibold leading-[normal] text-black"
        data-node-id="755:1683"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        Misc. Work
      </p>

      <div
        className="pointer-events-none absolute left-[1134.9px] top-[271px] flex h-[156.4px] w-[116.8px] items-center justify-center"
        data-node-id="758:1688"
      >
        <div className="flex-none rotate-180 -scale-y-100">
          <div className="relative h-[156.4px] w-[116.8px]" data-name="image 16">
            <img
              alt=""
              className="absolute inset-0 size-full max-w-none object-cover"
              src={imgThumbMisc}
            />
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute left-[658.3px] top-[127.6px] h-[146.1px] w-[146.1px]"
        data-node-id="838:1965"
        data-name="TBD NACRE COVER"
      >
        <img
          alt=""
          className="absolute inset-0 size-full max-w-none object-cover"
          src={imgThumbNacre}
        />
      </div>
    </ArtboardShell>
  );
}
