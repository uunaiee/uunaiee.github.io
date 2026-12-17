import ArtboardShell, { ASSET_PREFIX } from '../components/ArtboardShell';
import type { NavigateFn } from '../types';

const imgBlobSpinning = `${ASSET_PREFIX}/ff2e600e5192d235.png`;
const imgBlobDorozome = `${ASSET_PREFIX}/16c98afab2e11075.webp`;
const imgBlobIndigo = `${ASSET_PREFIX}/592ae520684cea9c.png`;
const imgThumbPersimmon = `${ASSET_PREFIX}/3df8146713177378.png`;
const imgThumbIndigo = `${ASSET_PREFIX}/ec7fe53c6e855f6c.png`;
const imgThumbSpinning = `${ASSET_PREFIX}/bf19308441d1b7de.webp`;
const imgThumbDorozome1 = `${ASSET_PREFIX}/715cff1749eda378.webp`;
const imgThumbDorozome2 = `${ASSET_PREFIX}/ec053bf719a0986c.webp`;

interface TextileHubPageProps {
  onNavigate: NavigateFn;
}

export default function TextileHubPage({ onNavigate }: TextileHubPageProps) {
  const mobileContent = (
    <main className="mx-auto flex w-full max-w-[430px] flex-col items-center px-[16px] pb-[44px] pt-[66px]">
      {/* Heading with blinking cursor */}
      <div className="relative mb-[14px] w-full text-center">
        <p
          className="font-['Doto:SemiBold'] text-[38px] font-semibold leading-[38px] text-black"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          Textile
          <br />
          Development
          <span className="animate-figma-blink inline-block">_</span>
        </p>
      </div>

      <div className="flex w-full flex-col items-center gap-[10px]">
        {/* Indigo + Persimmon cluster scaled proportionally */}
        <button
          type="button"
          onClick={() => onNavigate('indigo-persimmon')}
          aria-label="Indigo + Persimmon dyeing"
          className="relative block cursor-pointer border-0 bg-transparent p-0 text-left"
          style={{ width: 469, height: 425.404, zoom: 336 / 469 }}
        >
          <img
            alt=""
            className="pointer-events-none absolute inset-0 block size-full max-w-none"
            src={imgBlobIndigo}
          />
          <img
            alt=""
            className="pointer-events-none absolute left-[101.69px] top-[71.09px] h-[161.147px] w-[120.593px]"
            src={imgThumbPersimmon}
          />
          <img
            alt=""
            className="pointer-events-none absolute left-[267.11px] top-[171.41px] h-[157.945px] w-[118.459px]"
            src={imgThumbIndigo}
          />
          <p
            className="pointer-events-none absolute left-[130.5px] top-[250.5px] w-[124px] font-['Doto:SemiBold'] text-[20px] font-semibold leading-[normal] text-black"
            style={{ fontVariationSettings: '"ROND" 0' }}
          >
            Indigo + Persimmon dyeing
          </p>
        </button>

        {/* Dorozome Research + Process cluster scaled proportionally */}
        <button
          type="button"
          onClick={() => onNavigate('dorozome')}
          aria-label="Dorozome Research + Process"
          className="relative block cursor-pointer border-0 bg-transparent p-0 text-left"
          style={{ width: 465, height: 422, zoom: 336 / 465 }}
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              alt=""
              className="absolute left-[-29.51%] top-[-24.89%] h-[170.7%] w-[154.7%] max-w-none"
              src={imgBlobDorozome}
            />
          </div>
          <div className="pointer-events-none absolute left-[108px] top-[63px] h-[148px] w-[111px] overflow-hidden">
            <img alt="" className="size-full max-w-none" src={imgThumbDorozome1} />
          </div>
          <div className="pointer-events-none absolute left-[245px] top-[129px] h-[149px] w-[111px] overflow-hidden">
            <img alt="" className="size-full max-w-none object-bottom" src={imgThumbDorozome2} />
          </div>
          <p
            className="pointer-events-none absolute left-[59px] top-[292px] w-[336px] font-['Doto:SemiBold'] text-[20px] font-semibold leading-[normal] text-black"
            style={{ fontVariationSettings: '"ROND" 0' }}
          >
            Dorozome Research + Process
          </p>
        </button>

        {/* Spinning + Weaving cluster scaled proportionally */}
        <button
          type="button"
          onClick={() => onNavigate('spinning-weaving')}
          aria-label="Spinning + Weaving"
          className="relative block cursor-pointer border-0 bg-transparent p-0 text-left"
          style={{ width: 349, height: 362, zoom: 280 / 349 }}
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              alt=""
              className="absolute left-[-32.37%] top-[-15.51%] h-[168.44%] w-[174.55%] max-w-none"
              src={imgBlobSpinning}
            />
          </div>
          <div className="pointer-events-none absolute left-[101px] top-[65px] flex h-[134px] w-[100px] items-center justify-center">
            <div className="flex-none rotate-90">
              <div className="relative h-[100px] w-[134px] overflow-hidden">
                <img alt="" className="size-full max-w-none" src={imgThumbSpinning} />
              </div>
            </div>
          </div>
          <p
            className="pointer-events-none absolute left-[151px] top-[238px] w-[119px] font-['Doto:SemiBold'] text-[20px] font-semibold leading-[normal] text-black"
            style={{ fontVariationSettings: '"ROND" 0' }}
          >
            Spinning + Weaving
          </p>
        </button>
      </div>
    </main>
  );

  return (
    <ArtboardShell
      height={982}
      nodeId="1:4423"
      name='MacBook Pro 14" - 1'
      onNavigate={onNavigate}
      nav={{ showHome: true, fixed: false }}
      mobileContent={mobileContent}
    >
      {/* Blinking cursor behind Textile Development heading */}
      <div
        className="animate-figma-blink pointer-events-none absolute left-[471px] top-[623px] h-[190px] w-[796px]"
        data-node-id="172:354"
      >
        <p
          className="absolute inset-0 [word-break:break-word] font-['Doto:SemiBold'] text-[96px] font-semibold leading-[0] text-black"
          data-node-id="172:334"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <span className="leading-[96px] text-white">Textile Development</span>
          <span className="leading-[96px]">_</span>
        </p>
      </div>

      {/* Right blob: Spinning + Weaving */}
      <button
        type="button"
        onClick={() => onNavigate('spinning-weaving')}
        aria-label="Spinning + Weaving"
        className="absolute left-[1055px] top-[312px] block h-[362px] w-[349px] cursor-pointer border-0 bg-transparent p-0"
        data-node-id="27:116"
        data-name="261118_205935_254942 1"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            alt=""
            className="absolute left-[-32.37%] top-[-15.51%] h-[168.44%] w-[174.55%] max-w-none"
            src={imgBlobSpinning}
          />
        </div>
      </button>

      {/* Center blob: Dorozome Research + Process */}
      <button
        type="button"
        onClick={() => onNavigate('dorozome')}
        aria-label="Dorozome Research + Process"
        className="absolute left-[549px] top-[66px] block h-[422px] w-[465px] cursor-pointer border-0 bg-transparent p-0"
        data-node-id="27:115"
        data-name="261118_205624_243544 1"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            alt=""
            className="absolute left-[-29.51%] top-[-24.89%] h-[170.7%] w-[154.7%] max-w-none"
            src={imgBlobDorozome}
          />
        </div>
      </button>

      {/* Left blob: Indigo + Persimmon dyeing */}
      <button
        type="button"
        onClick={() => onNavigate('indigo-persimmon')}
        aria-label="Indigo + Persimmon dyeing"
        className="absolute left-[12.5px] top-[197.5px] block h-[425.404px] w-[469px] cursor-pointer border-0 bg-transparent p-0"
        data-node-id="41:115"
        data-name="261118_203335_161555 1"
      >
        <img
          alt=""
          className="pointer-events-none absolute inset-0 block size-full max-w-none"
          height="425.404"
          src={imgBlobIndigo}
          width="469"
        />
      </button>

      {/* Thumbnails & labels inside blobs (pointer-events-none so clicks pass cleanly to the blob buttons) */}
      <div
        className="pointer-events-none absolute left-[114.19px] top-[268.59px] h-[161.147px] w-[120.593px]"
        data-node-id="41:116"
        data-name="IMG_6658 1"
      >
        <img
          alt=""
          className="absolute inset-0 block size-full max-w-none"
          height="161.147"
          src={imgThumbPersimmon}
          width="120.593"
        />
      </div>

      <div
        className="pointer-events-none absolute left-[279.61px] top-[368.91px] h-[157.945px] w-[118.459px]"
        data-node-id="41:117"
        data-name="IMG_7014 1"
      >
        <img
          alt=""
          className="absolute inset-0 block size-full max-w-none"
          height="157.945"
          src={imgThumbIndigo}
          width="118.459"
        />
      </div>

      <div
        className="pointer-events-none absolute left-[1156px] top-[377px] flex h-[134px] w-[100px] items-center justify-center"
        data-node-id="22:78"
      >
        <div className="flex-none rotate-90">
          <div className="relative h-[100px] w-[134px]" data-name="IMG_7588 1">
            <div className="absolute inset-0 overflow-hidden">
              <img
                alt=""
                className="absolute left-0 top-0 size-full max-w-none"
                src={imgThumbSpinning}
              />
            </div>
          </div>
        </div>
      </div>

      <p
        className="pointer-events-none absolute left-[1206px] top-[550px] h-[27px] w-[119px] [word-break:break-word] font-['Doto:SemiBold'] text-[20px] font-semibold leading-[normal] text-black"
        data-node-id="22:80"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        Spinning + Weaving
      </p>

      <p
        className="pointer-events-none absolute left-[608px] top-[358px] h-[61px] w-[336px] [word-break:break-word] font-['Doto:SemiBold'] text-[20px] font-semibold leading-[normal] text-black"
        data-node-id="22:83"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        Dorozome Research + Process
      </p>

      <div
        className="pointer-events-none absolute left-[657px] top-[129px] h-[148px] w-[111px]"
        data-node-id="22:195"
        data-name="IMG_7318 1"
      >
        <div className="absolute inset-0 overflow-hidden">
          <img
            alt=""
            className="absolute left-0 top-0 size-full max-w-none"
            src={imgThumbDorozome1}
          />
        </div>
      </div>

      <p
        className="absolute left-[471px] top-[623px] h-[190px] w-[796px] [word-break:break-word] font-['Doto:SemiBold'] text-[96px] font-semibold leading-[96px] text-black"
        data-node-id="27:120"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        Textile Development
      </p>

      <div
        className="pointer-events-none absolute left-[794px] top-[195px] h-[149px] w-[111px]"
        data-node-id="247:470"
        data-name="IMG_7473 1"
      >
        <img
          alt=""
          className="absolute inset-0 size-full max-w-none object-bottom"
          src={imgThumbDorozome2}
        />
      </div>

      <p
        className="pointer-events-none absolute left-[143px] top-[448px] h-[67px] w-[124px] [word-break:break-word] font-['Doto:SemiBold'] text-[20px] font-semibold leading-[normal] text-black"
        data-node-id="247:526"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        Indigo + Persimmon dyeing
      </p>
    </ArtboardShell>
  );
}
