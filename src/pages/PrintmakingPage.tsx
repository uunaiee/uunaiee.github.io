import { useState } from 'react';
import ArtboardShell, { ASSET_PREFIX } from '../components/ArtboardShell';
import { ImageLightbox } from '../components/ImageLightbox';
import type { NavigateFn } from '../types';

const imgHeader = `${ASSET_PREFIX}/0755cd3aaf48ccff.png`;
const imgImage7 = `${ASSET_PREFIX}/269ed49ffde63e41.png`;
const imgImage8 = `${ASSET_PREFIX}/7cf1b67622fc48e9.png`;
const imgImage9 = `${ASSET_PREFIX}/5acab5e545f6d112.png`;
const imgImage10 = `${ASSET_PREFIX}/25d96970b065569e.png`;
const imgHanakotobaSquare = `${ASSET_PREFIX}/44e20a765436ad89.png`;
const imgHanakotobaScroll = `${ASSET_PREFIX}/1caca759ca2368c2.png`;
const imgImage11 = `${ASSET_PREFIX}/854a59e6c4460a52.png`;
const imgImage12 = `${ASSET_PREFIX}/e1908ac9a2dea2e7.png`;
const imgImage13 = `${ASSET_PREFIX}/6b9ca597bb2e1aa1.png`;
const imgImage14 = `${ASSET_PREFIX}/1b72991fafc61b63.png`;
const imgAnimalCat = `${ASSET_PREFIX}/43e006e02c3c7cc2.png`;
const imgAnimalBird = `${ASSET_PREFIX}/c4156b109a2ee718.png`;
const imgAnimalBug = `${ASSET_PREFIX}/261415ad0ef1d704.png`;
const imgAnimalTurtle = `${ASSET_PREFIX}/76eb434c97f1dcc6.png`;

interface PrintmakingPageProps {
  onNavigate: NavigateFn;
}

export default function PrintmakingPage({ onNavigate }: PrintmakingPageProps) {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);
  const openImage = (src: string, alt: string) => setSelectedImage({ src, alt });

  const mobileContent = (
    <main className="mx-auto w-full max-w-[430px] px-[16px] pb-[56px] pt-[68px]">
      {/* Header */}
      <div className="relative aspect-[1265/474] w-full overflow-hidden">
        <img
          alt="Printmaking & Illustration"
          className="pointer-events-none absolute left-0 top-[-0.06%] h-[133.37%] w-full max-w-none"
          src={imgHeader}
        />
      </div>

      {/* Digital Animal Series */}
      <section className="mt-[32px]">
        <h2
          className="font-['Doto:SemiBold'] text-[28px] font-semibold leading-[1.1] text-black"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          Digital Animal Series
        </h2>
        <div className="mt-[12px] grid grid-cols-2 gap-[4px]">
          <button
            type="button"
            onClick={() => openImage(imgAnimalBug, 'System bug letterpress print')}
            className="relative aspect-square w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
          >
            <img alt="System bug letterpress print" className="pointer-events-none size-full object-cover" src={imgAnimalBug} />
          </button>
          <button
            type="button"
            onClick={() => openImage(imgAnimalBird, 'Pixeagull letterpress print')}
            className="relative aspect-square w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
          >
            <img alt="Pixeagull letterpress print" className="pointer-events-none size-full object-cover" src={imgAnimalBird} />
          </button>
          <button
            type="button"
            onClick={() => openImage(imgAnimalCat, 'Megabite letterpress print')}
            className="relative aspect-square w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
          >
            <img alt="Megabite letterpress print" className="pointer-events-none size-full object-cover" src={imgAnimalCat} />
          </button>
          <button
            type="button"
            onClick={() => openImage(imgAnimalTurtle, 'Lag letterpress print')}
            className="relative aspect-square w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
          >
            <img alt="Lag letterpress print" className="pointer-events-none size-full object-cover" src={imgAnimalTurtle} />
          </button>
        </div>
        <div className="mt-[14px] space-y-[10px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
          <p>2024</p>
          <p>Letterpress polymer plate</p>
          <p>
            {'A whimsical collection of animals with names referencing computer terminology. The designs were created using digital '}
            <button
              type="button"
              onClick={() => onNavigate('modules')}
              className="inline cursor-pointer border-0 bg-transparent p-0 font-['Helvetica:Regular'] text-[15px] not-italic text-black underline decoration-solid [text-underline-position:from-font]"
            >
              modular
            </button>
            {' designs; however, I opted to reproduce them traditionally as a way to make the digital into something more handcrafted.'}
          </p>
          <p>From the top left to bottom right: System bug, Pixeagull, Megabite, Lag</p>
        </div>
      </section>

      {/* Hanakotoba Series */}
      <section className="mt-[48px]">
        <h2
          className="font-['Doto:SemiBold'] text-[28px] font-semibold leading-[1.1] text-black"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          Hanakotoba Series
        </h2>
        <div className="mt-[12px] grid grid-cols-2 gap-[8px]">
          <button
            type="button"
            onClick={() => openImage(imgImage7, 'Hanakotoba copper plate etching 1')}
            className="relative aspect-[367/373] w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
          >
            <img alt="Hanakotoba copper plate etching 1" className="pointer-events-none size-full object-cover" src={imgImage7} />
          </button>
          <button
            type="button"
            onClick={() => openImage(imgImage8, 'Hanakotoba copper plate etching 2')}
            className="relative aspect-[380/367] w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
          >
            <img alt="Hanakotoba copper plate etching 2" className="pointer-events-none size-full object-cover" src={imgImage8} />
          </button>
          <button
            type="button"
            onClick={() => openImage(imgImage9, 'Hanakotoba copper plate etching 3')}
            className="relative aspect-[374/373] w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
          >
            <img alt="Hanakotoba copper plate etching 3" className="pointer-events-none size-full object-cover" src={imgImage9} />
          </button>
          <button
            type="button"
            onClick={() => openImage(imgImage10, 'Hanakotoba copper plate etching 4')}
            className="relative aspect-[360/373] w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
          >
            <img alt="Hanakotoba copper plate etching 4" className="pointer-events-none size-full object-cover" src={imgImage10} />
          </button>
        </div>
        <div className="mt-[14px] space-y-[10px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
          <p>2023-2024</p>
          <p>Copper plate etching</p>
          <p>
            This series references Japanese flower language, with each flower referencing a different emotion or personality trait.
          </p>
        </div>
        <div className="mt-[16px] grid grid-cols-[1.25fr_0.75fr] items-start gap-[12px]">
          <button
            type="button"
            onClick={() => openImage(imgHanakotobaSquare, 'Hanakotoba floral etching detail')}
            className="relative aspect-square w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
          >
            <img
              alt="Hanakotoba floral etching detail"
              className="pointer-events-none absolute left-[-7.79%] top-[-13.02%] h-[113.02%] w-[112.77%] max-w-none"
              src={imgHanakotobaSquare}
            />
          </button>
          <button
            type="button"
            onClick={() => openImage(imgHanakotobaScroll, 'Hanakotoba vertical strip print')}
            className="relative aspect-[369/1215] w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
          >
            <img
              alt="Hanakotoba vertical strip print"
              className="pointer-events-none size-full object-cover"
              src={imgHanakotobaScroll}
            />
          </button>
        </div>
      </section>

      {/* Flower-Bottle */}
      <section className="mt-[48px]">
        <h2
          className="font-['Doto:SemiBold'] text-[28px] font-semibold leading-[1.1] text-black"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          Flower-Bottle
        </h2>
        <button
          type="button"
          onClick={() => openImage(imgImage11, 'Flower-Bottle artwork')}
          className="relative mt-[12px] block aspect-[829/860] w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
        >
          <img
            alt="Flower-Bottle artwork"
            className="pointer-events-none absolute left-[-0.03%] top-[-2.79%] h-[102.79%] w-[100.05%] max-w-none"
            src={imgImage11}
          />
        </button>
        <div className="mt-[12px] space-y-[6px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
          <p>2023</p>
          <p>{'Chine colle, pen, watercolor,\u00a0hanji, handmade paper'}</p>
        </div>
      </section>

      {/* House */}
      <section className="mt-[48px]">
        <h2
          className="font-['Doto:SemiBold'] text-[28px] font-semibold leading-[1.1] text-black"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          House
        </h2>
        <button
          type="button"
          onClick={() => openImage(imgImage12, 'House artwork')}
          className="relative mt-[10px] block aspect-[756/856] w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
        >
          <img alt="House artwork" className="pointer-events-none size-full object-cover" src={imgImage12} />
        </button>
        <div className="mt-[12px] space-y-[6px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
          <p>2023</p>
          <p>{'Chine colle, pen, watercolor,\u00a0handmade paper'}</p>
        </div>
      </section>

      {/* Moon Rabbit */}
      <section className="mt-[48px]">
        <h2
          className="font-['Doto:SemiBold'] text-[28px] font-semibold leading-[1.1] text-black"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          Moon Rabbit
        </h2>
        <button
          type="button"
          onClick={() => openImage(imgImage13, 'Moon Rabbit artwork')}
          className="relative mt-[12px] block aspect-[1017/717] w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
        >
          <img alt="Moon Rabbit artwork" className="pointer-events-none size-full object-cover" src={imgImage13} />
        </button>
        <div className="mt-[12px] space-y-[6px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
          <p>2022</p>
          <p>Watercolor and sumi ink on paper</p>
        </div>
      </section>

      {/* Meong */}
      <section className="mt-[48px]">
        <h2
          className="font-['Doto:SemiBold'] text-[28px] font-semibold leading-[1.1] text-black"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          Meong
        </h2>
        <button
          type="button"
          onClick={() => openImage(imgImage14, 'Meong artwork')}
          className="relative mt-[12px] block aspect-[819/1199] w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
        >
          <img alt="Meong artwork" className="pointer-events-none size-full object-cover" src={imgImage14} />
        </button>
        <div className="mt-[12px] space-y-[6px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
          <p>2024</p>
          <p>Watercolor, gouache and pen on paper</p>
        </div>
      </section>
    </main>
  );

  return (
    <>
      <ArtboardShell
        height={8530}
        nodeId="630:196"
        name='MacBook Pro 14" - 4'
        onNavigate={onNavigate}
        nav={{
          showHome: true,
          homeTop: 1,
          showTop: true,
          topLeft: 1473,
          topWidth: 39,
          topHeight: 22,
          fixed: true,
        }}
        mobileContent={mobileContent}
      >
        <div
          className="absolute left-[124px] top-[65px] h-[474px] w-[1265px]"
          data-node-id="688:288"
          data-name="261209_151905_28311 1 1"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              alt="Printmaking & Illustration"
              className="absolute left-0 top-[-0.06%] h-[133.37%] w-full max-w-none"
              src={imgHeader}
            />
          </div>
        </div>

        {/* Digital Animal Series */}
        <p
          className="absolute left-[1117.5px] top-[727px] h-[81px] w-[621px] -translate-x-1/2 [word-break:break-word] text-center font-['Doto:SemiBold'] text-[48px] font-semibold leading-[normal] text-black"
          data-node-id="765:1715"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          Digital Animal Series
        </p>

        <div
          className="absolute left-[124px] top-[809px] h-[253px] w-[375px]"
          data-node-id="765:1719"
        >
          <div
            className="absolute inset-[0_0_-27.27%_0] whitespace-pre-wrap [word-break:break-word] font-['Helvetica:Regular'] text-[0px] not-italic leading-[0] text-black"
            data-node-id="765:1717"
          >
            <p className="mb-0 text-[20px] leading-[normal]">2024</p>
            <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
            <p className="mb-0 text-[20px] leading-[normal]">Letterpress polymer plate</p>
            <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
            <p className="mb-0 text-[20px]">
              <span className="leading-[normal]">{`A whimsical collection of animals with names referencing computer terminology. The designs were created using digital `}</span>
              <button
                type="button"
                onClick={() => onNavigate('modules')}
                className="inline cursor-pointer border-0 bg-transparent p-0 font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black underline decoration-solid [text-underline-position:from-font]"
              >
                modular
              </button>
              <span className="leading-[normal]">{` designs, however I opted to reproduce them traditionally as a way to make the digital into something more handcrafted.`}</span>
            </p>
            <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
            <p className="text-[20px] leading-[normal]">
              From the top left to bottom right: System bug, Pixeagull, Megabite, Lag
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => openImage(imgAnimalBug, 'System bug letterpress print')}
          className="absolute left-[625px] top-[809px] size-[401px] cursor-zoom-in border-0 bg-transparent p-0"
          data-node-id="765:1713"
        >
          <img alt="System bug letterpress print" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgAnimalBug} />
        </button>
        <button
          type="button"
          onClick={() => openImage(imgAnimalBird, 'Pixeagull letterpress print')}
          className="absolute left-[1026px] top-[808px] size-[402px] cursor-zoom-in border-0 bg-transparent p-0"
          data-node-id="765:1712"
        >
          <img alt="Pixeagull letterpress print" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgAnimalBird} />
        </button>
        <button
          type="button"
          onClick={() => openImage(imgAnimalCat, 'Megabite letterpress print')}
          className="absolute left-[625px] top-[1210px] size-[402px] cursor-zoom-in border-0 bg-transparent p-0"
          data-node-id="765:1711"
        >
          <img alt="Megabite letterpress print" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgAnimalCat} />
        </button>
        <button
          type="button"
          onClick={() => openImage(imgAnimalTurtle, 'Lag letterpress print')}
          className="absolute left-[1026px] top-[1210px] size-[402px] cursor-zoom-in border-0 bg-transparent p-0"
          data-node-id="765:1714"
        >
          <img alt="Lag letterpress print" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgAnimalTurtle} />
        </button>

        {/* Hanakotoba Series */}
        <p
          className="absolute left-[321.5px] top-[1869px] h-[81px] w-[523px] -translate-x-1/2 [word-break:break-word] text-center font-['Doto:SemiBold'] text-[48px] font-semibold leading-[normal] text-black"
          data-node-id="630:213"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          Hanakotoba Series
        </p>

        <button
          type="button"
          onClick={() => openImage(imgImage7, 'Hanakotoba copper plate etching 1')}
          className="absolute left-[60px] top-[1950px] h-[373px] w-[367px] cursor-zoom-in border-0 bg-transparent p-0"
          data-node-id="630:202"
        >
          <img alt="Hanakotoba copper plate etching 1" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgImage7} />
        </button>
        <button
          type="button"
          onClick={() => openImage(imgImage8, 'Hanakotoba copper plate etching 2')}
          className="absolute left-[432px] top-[1953px] h-[367px] w-[380px] cursor-zoom-in border-0 bg-transparent p-0"
          data-node-id="630:205"
        >
          <img alt="Hanakotoba copper plate etching 2" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgImage8} />
        </button>
        <button
          type="button"
          onClick={() => openImage(imgImage9, 'Hanakotoba copper plate etching 3')}
          className="absolute left-[60px] top-[2354px] h-[373px] w-[374px] cursor-zoom-in border-0 bg-transparent p-0"
          data-node-id="630:208"
        >
          <img alt="Hanakotoba copper plate etching 3" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgImage9} />
        </button>
        <button
          type="button"
          onClick={() => openImage(imgImage10, 'Hanakotoba copper plate etching 4')}
          className="absolute left-[445px] top-[2345px] h-[373px] w-[360px] cursor-zoom-in border-0 bg-transparent p-0"
          data-node-id="630:211"
        >
          <img alt="Hanakotoba copper plate etching 4" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgImage10} />
        </button>

        <div
          className="absolute left-[1002px] top-[2056px] w-[375px] whitespace-pre-wrap [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[0] text-black"
          data-node-id="668:253"
        >
          <p className="mb-0 leading-[normal]">2023-2024</p>
          <p className="mb-0 leading-[normal]">&#8203;</p>
          <p className="mb-0 leading-[normal]">Copper plate etching</p>
          <p className="mb-0 leading-[normal]">&#8203;</p>
          <p className="leading-[normal]">
            This series references Japanese flower language, with each flower referencing a different emotion or personality trait.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openImage(imgHanakotobaSquare, 'Hanakotoba floral etching detail')}
          className="absolute left-[247px] top-[2855px] h-[461px] w-[462px] cursor-zoom-in border-0 bg-transparent p-0"
          data-node-id="669:254"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              alt="Hanakotoba floral etching detail"
              className="absolute left-[-7.79%] top-[-13.02%] h-[113.02%] w-[112.77%] max-w-none"
              src={imgHanakotobaSquare}
            />
          </div>
        </button>

        <button
          type="button"
          onClick={() => openImage(imgHanakotobaScroll, 'Hanakotoba vertical strip print')}
          className="absolute left-[913px] top-[2323px] h-[1215px] w-[369px] cursor-zoom-in border-0 bg-transparent p-0"
          data-node-id="677:256"
        >
          <img
            alt="Hanakotoba vertical strip print"
            className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
            src={imgHanakotobaScroll}
          />
        </button>

        {/* Flower-Bottle */}
        <p
          className="absolute left-[1064px] top-[3795px] h-[58px] w-[448px] [word-break:break-word] font-['Doto:SemiBold'] text-[48px] font-semibold leading-[normal] text-black"
          data-node-id="680:260"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          Flower-Bottle
        </p>

        <div
          className="absolute left-[60px] top-[4008px] w-[375px] whitespace-pre-wrap [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[0] text-black"
          data-node-id="680:263"
        >
          <p className="mb-0 leading-[normal]">2023</p>
          <p className="mb-0 leading-[normal]">&#8203;</p>
          <p className="leading-[normal]">{'Chine colle, pen, watercolor,\u00a0hanji, handmade paper'}</p>
        </div>

        <button
          type="button"
          onClick={() => openImage(imgImage11, 'Flower-Bottle artwork')}
          className="absolute left-[683px] top-[3883px] h-[860px] w-[829px] cursor-zoom-in border-0 bg-transparent p-0"
          data-node-id="680:258"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              alt="Flower-Bottle artwork"
              className="absolute left-[-0.03%] top-[-2.79%] h-[102.79%] w-[100.05%] max-w-none"
              src={imgImage11}
            />
          </div>
        </button>

        {/* House */}
        <p
          className="absolute left-[154px] top-[4965px] h-[58px] w-[448px] [word-break:break-word] font-['Doto:SemiBold'] text-[48px] font-semibold leading-[normal] text-black"
          data-node-id="682:268"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          House
        </p>

        <button
          type="button"
          onClick={() => openImage(imgImage12, 'House artwork')}
          className="absolute left-0 top-[5023px] h-[856px] w-[756px] cursor-zoom-in border-0 bg-transparent p-0"
          data-node-id="682:266"
        >
          <img alt="House artwork" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgImage12} />
        </button>

        <div
          className="absolute left-[885px] top-[5263px] whitespace-nowrap [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[0] text-black"
          data-node-id="682:270"
        >
          <p className="mb-0 whitespace-pre leading-[normal]">2023</p>
          <p className="mb-0 whitespace-pre leading-[normal]">&#8203;</p>
          <p className="whitespace-pre leading-[normal]">{'Chine colle, pen, watercolor,\u00a0handmade paper'}</p>
        </div>

        {/* Moon Rabbit */}
        <p
          className="absolute left-[1104px] top-[6082px] h-[58px] w-[335px] [word-break:break-word] font-['Doto:SemiBold'] text-[48px] font-semibold leading-[normal] text-black"
          data-node-id="682:275"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          Moon Rabbit
        </p>

        <div
          className="absolute left-[51px] top-[6264px] whitespace-nowrap [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[0] text-black"
          data-node-id="682:277"
        >
          <p className="mb-0 whitespace-pre leading-[normal]">2022</p>
          <p className="mb-0 whitespace-pre leading-[normal]">&#8203;</p>
          <p className="mb-0 whitespace-pre leading-[normal]">Watercolor and sumi ink on paper</p>
          <p className="whitespace-pre leading-[normal]">&#8203;</p>
        </div>

        <button
          type="button"
          onClick={() => openImage(imgImage13, 'Moon Rabbit artwork')}
          className="absolute left-[422px] top-[6170px] h-[717px] w-[1017px] cursor-zoom-in border-0 bg-transparent p-0"
          data-node-id="682:273"
        >
          <img alt="Moon Rabbit artwork" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgImage13} />
        </button>

        {/* Meong */}
        <p
          className="absolute left-[111px] top-[7178px] h-[58px] w-[335px] [word-break:break-word] font-['Doto:SemiBold'] text-[48px] font-semibold leading-[normal] text-black"
          data-node-id="688:283"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          Meong
        </p>

        <button
          type="button"
          onClick={() => openImage(imgImage14, 'Meong artwork')}
          className="absolute left-[111px] top-[7266px] h-[1199px] w-[819px] cursor-zoom-in border-0 bg-transparent p-0"
          data-node-id="688:280"
        >
          <img alt="Meong artwork" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgImage14} />
        </button>

        <div
          className="absolute left-[1077px] top-[7428px] h-[152px] w-[395px] whitespace-pre-wrap [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[0] text-black"
          data-node-id="688:282"
        >
          <p className="mb-0 leading-[normal]">2024</p>
          <p className="mb-0 leading-[normal]">&#8203;</p>
          <p className="mb-0 leading-[normal]">Watercolor, gouache and pen on paper</p>
          <p className="leading-[normal]">&#8203;</p>
        </div>
      </ArtboardShell>

      <ImageLightbox
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </>
  );
}
