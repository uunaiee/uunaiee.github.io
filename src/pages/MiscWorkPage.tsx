import { useState } from 'react';
import ArtboardShell, { ASSET_PREFIX } from '../components/ArtboardShell';
import { ImageLightbox } from '../components/ImageLightbox';
import type { NavigateFn } from '../types';

const imgDressBack = `${ASSET_PREFIX}/d46f54b75ba5471e.png`;
const imgBitterBlossom1 = `${ASSET_PREFIX}/b61f24b6cdc9e67c.png`;
const imgBitterBlossom2 = `${ASSET_PREFIX}/603560477c1c8337.png`;
const imgDressFlat1 = `${ASSET_PREFIX}/5ed4d689c6dd0445.png`;
const imgDressFlat2 = `${ASSET_PREFIX}/1b91e2fe940504cc.png`;
const imgDressFront = `${ASSET_PREFIX}/4b87a468e47df9b5.png`;
const imgZine2 = `${ASSET_PREFIX}/49e1e4ec01d99aab.png`;
const imgZine1 = `${ASSET_PREFIX}/b1629312c6e2b45d.png`;
const imgZine3 = `${ASSET_PREFIX}/f4dd81e3aef7eec3.png`;
const imgWeatherPoem = `${ASSET_PREFIX}/6b333857803b8a89.png`;
const imgTbdScarf = `${ASSET_PREFIX}/scarf.png`;
const imgTrousers = `${ASSET_PREFIX}/pantsfront.png`;
const imgTrousers2 = `${ASSET_PREFIX}/pants2.png`;

interface MiscWorkPageProps {
  onNavigate: NavigateFn;
}

export default function MiscWorkPage({ onNavigate }: MiscWorkPageProps) {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);
  const openImage = (src: string, alt: string) => setSelectedImage({ src, alt });

  const mobileContent = (
    <main className="mx-auto w-full max-w-[430px] px-[16px] pb-[56px] pt-[70px]">
      <h1
        className="text-center font-['Doto:Bold'] text-[40px] font-bold leading-[42px] text-black"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        Miscellaneous Work
      </h1>

      {/* Apparel Design */}
      <section className="mt-[34px]">
        <h2
          className="flex items-baseline gap-[8px] font-['Doto:Bold'] text-[28px] font-bold leading-[normal] text-black"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <span aria-hidden="true">•</span>
          <span>Apparel Design</span>
        </h2>

        {/* Alina's dress */}
        <article className="mt-[18px]">
          <div className="grid grid-cols-2 gap-[12px]">
            <button
              type="button"
              onClick={() => openImage(imgDressFront, "Alina's dress front")}
              className="relative aspect-[267/673] w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
            >
              <img
                alt="Alina's dress front"
                className="pointer-events-none absolute left-[-121.35%] top-0 h-[107.58%] w-[406.74%] max-w-none"
                src={imgDressFront}
              />
            </button>
            <button
              type="button"
              onClick={() => openImage(imgDressBack, "Alina's dress back")}
              className="relative aspect-[265/706] w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
            >
              <img
                alt="Alina's dress back"
                className="pointer-events-none absolute left-[-123.02%] top-0 h-[102.55%] w-[409.81%] max-w-none"
                src={imgDressBack}
              />
            </button>
          </div>
          <div className="mt-[12px] grid grid-cols-2 gap-[12px]">
            <button
              type="button"
              onClick={() => openImage(imgDressFlat1, "Alina's dress flat lay front")}
              className="relative aspect-[513/684] w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
            >
              <img alt="Alina's dress flat lay front" className="pointer-events-none size-full object-cover" src={imgDressFlat1} />
            </button>
            <button
              type="button"
              onClick={() => openImage(imgDressFlat2, "Alina's dress flat lay back")}
              className="relative aspect-[512/683] w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
            >
              <img alt="Alina's dress flat lay back" className="pointer-events-none size-full object-cover" src={imgDressFlat2} />
            </button>
          </div>
          <div className="mt-[14px] text-center">
            <h3
              className="font-['Doto:SemiBold'] text-[26px] font-semibold leading-[1.15] text-black"
              style={{ fontVariationSettings: '"ROND" 0' }}
            >
              Alina’s dress (2026)
            </h3>
            <div className="mt-[8px] space-y-[6px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
              <p>One-of-one custom fitted piece.</p>
              <p>Cotton with hand spun/knit/dyed cashmere shoulder straps.</p>
            </div>
          </div>
        </article>

        {/* Bitter Blossom */}
        <article className="mt-[42px]">
          <div className="relative aspect-[888/892] w-full overflow-hidden">
            <img alt="Bitter Blossom full view" className="pointer-events-none size-full object-cover" src={imgBitterBlossom1} />
          </div>
          <div className="relative mt-[12px] aspect-[514/566] w-full overflow-hidden">
            <img alt="Bitter Blossom detail" className="pointer-events-none size-full object-cover" src={imgBitterBlossom2} />
          </div>
          <div className="mt-[14px] text-center">
            <h3
              className="font-['Doto:SemiBold'] text-[26px] font-semibold leading-[1.15] text-black"
              style={{ fontVariationSettings: '"ROND" 0' }}
            >
              Bitter Blossom (2023)
            </h3>
            <p className="mt-[8px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
              A wearable soft sculpture made from uncarded wool, pen, twigs, and found second hand garments/fabrics.
            </p>
          </div>
        </article>

        {/* Untitled Scarf */}
        <article className="mt-[42px]">
          <button
            type="button"
            onClick={() => openImage(imgTbdScarf, 'Untitled Scarf')}
            className="relative block aspect-[2756/2490] w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
          >
            <img alt="Untitled Scarf" className="pointer-events-none size-full object-cover" src={imgTbdScarf} />
          </button>
          <div className="mt-[14px] text-center">
            <h3
              className="font-['Doto:SemiBold'] text-[26px] font-semibold leading-[1.15] text-black"
              style={{ fontVariationSettings: '"ROND" 0' }}
            >
              Untitled Scarf<br />(2025-2026)
            </h3>
            <p className="mt-[8px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
              Crocheted using various blended yarns with cashmere, silk, and mohair as well as handspun wool yarn.
            </p>
          </div>
        </article>

        {/* ===== PANTS START (MOBILE) ===== */}
        <article className="mt-[42px]">
     <div className="flex h-[280px] items-center justify-center gap-[12px]">
            <button
              type="button"
              onClick={() => openImage(imgTrousers2, 'Untitled Trousers back')}
              className="h-full cursor-zoom-in border-0 bg-transparent p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              aria-label="Expand Untitled Trousers back"
            >
              <img
                alt="Untitled Trousers back"
                className="h-full w-auto object-contain"
                src={imgTrousers2}
              />
            </button>
            <button
              type="button"
              onClick={() => openImage(imgTrousers, 'Untitled Trousers front')}
              className="h-full cursor-zoom-in border-0 bg-transparent p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              aria-label="Expand Untitled Trousers front"
            >
              <img
                alt="Untitled Trousers front"
                className="h-full w-auto object-contain"
                src={imgTrousers}
              />
            </button>
          </div>
          <div className="mt-[14px] text-center">
            <h3
              className="font-['Doto:SemiBold'] text-[26px] font-semibold leading-[1.15] text-black"
              style={{ fontVariationSettings: '"ROND" 0' }}
            >
              Untitled Trousers <br />(2024)
            </h3>
            <p className="mt-[8px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
              Main: 100% Japanese wool gabardine<br />Secondary: 100% cotton denim
            </p>
          </div>
        </article>
        {/* ===== PANTS END (MOBILE) ===== */}
      </section>

      {/* Multimedia */}
      <section className="mt-[88px]">
        <h2
          className="flex items-baseline gap-[8px] font-['Doto:Bold'] text-[28px] font-bold leading-[normal] text-black"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <span aria-hidden="true">•</span>
          <span>Multimedia</span>
        </h2>

        {/* Weather Poem */}
        <article className="mt-[18px]">
          <button
            type="button"
            onClick={() => openImage(imgWeatherPoem, 'Weather Poem')}
            className="relative block aspect-[732/624] w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
          >
            <img alt="Weather Poem" className="pointer-events-none size-full object-cover" src={imgWeatherPoem} />
          </button>
          <div className="mt-[14px] text-center">
            <h3
              className="font-['Doto:SemiBold'] text-[26px] font-semibold leading-[1.15] text-black"
              style={{ fontVariationSettings: '"ROND" 0' }}
            >
              Weather Poem (2024)
            </h3>
            <p className="mt-[8px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
              Graphite, watercolor, Procreate
            </p>
          </div>
        </article>

        {/* Photocopy zine */}
        <article className="mt-[42px]">
          <div className="grid grid-cols-3 items-center gap-[8px]">
            <div className="relative aspect-[400/534] w-full overflow-hidden">
              <img alt="Photocopy zine 1" className="pointer-events-none size-full object-cover" src={imgZine1} />
            </div>
            <div className="relative aspect-[440/587] w-full overflow-hidden">
              <img alt="Photocopy zine 2" className="pointer-events-none size-full object-cover" src={imgZine2} />
            </div>
            <div className="relative aspect-[431/575] w-full overflow-hidden">
              <img alt="Photocopy zine 3" className="pointer-events-none size-full object-cover" src={imgZine3} />
            </div>
          </div>
          <div className="mt-[14px] text-center">
            <h3
              className="font-['Doto:SemiBold'] text-[26px] font-semibold leading-[1.15] text-black"
              style={{ fontVariationSettings: '"ROND" 0' }}
            >
              Photocopy zine (2022)
            </h3>
            <p className="mt-[8px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
              Explorations with a trompe l’oeil and a photocopy machine.
            </p>
          </div>
        </article>
      </section>
    </main>
  );

  return (
    <>
      <ArtboardShell
        height={8882}
        nodeId="777:1748"
        name='MacBook Pro 14" - 9'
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
        mobileContent={mobileContent}
      >
        <p
          className="absolute left-[755.5px] top-[189px] h-[256px] w-[1173px] -translate-x-1/2 [word-break:break-word] text-center font-['Doto:Bold'] text-[96px] font-bold leading-[96px] text-black"
          data-node-id="777:1755"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          Miscellaneous Work
        </p>

        <ul
          className="absolute left-[356.5px] top-[476px] block h-[146px] w-[713px] -translate-x-1/2 list-none [word-break:break-word] text-center font-['Doto:SemiBold'] text-[48px] font-semibold leading-[0] text-black"
          data-node-id="818:1847"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <li className="ms-[72px] leading-[normal]">
            <span className="relative inline-block">
              <span aria-hidden="true" className="absolute right-full top-0 mr-[16px] leading-[normal]">
                •
              </span>
              Apparel Design
            </span>
          </li>
        </ul>

        {/* Alina's dress */}
        <button
          type="button"
          onClick={() => openImage(imgDressFront, "Alina's dress front")}
          className="absolute left-[378px] top-[653px] h-[673px] w-[267px] cursor-zoom-in border-0 bg-transparent p-0"
          data-node-id="777:1773"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              alt="Alina's dress front"
              className="absolute left-[-121.35%] top-0 h-[107.58%] w-[406.74%] max-w-none"
              src={imgDressFront}
            />
          </div>
        </button>

        <button
          type="button"
          onClick={() => openImage(imgDressBack, "Alina's dress back")}
          className="absolute left-[851px] top-[715px] h-[706px] w-[265px] cursor-zoom-in border-0 bg-transparent p-0"
          data-node-id="777:1774"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              alt="Alina's dress back"
              className="absolute left-[-123.02%] top-0 h-[102.55%] w-[409.81%] max-w-none"
              src={imgDressBack}
            />
          </div>
        </button>

        <button
          type="button"
          onClick={() => openImage(imgDressFlat1, "Alina's dress flat lay front")}
          className="absolute left-[216px] top-[1501px] h-[684px] w-[513px] cursor-zoom-in border-0 bg-transparent p-0"
          data-node-id="794:1788"
        >
          <img alt="Alina's dress flat lay front" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgDressFlat1} />
        </button>

        <button
          type="button"
          onClick={() => openImage(imgDressFlat2, "Alina's dress flat lay back")}
          className="absolute left-[851px] top-[1501px] h-[683px] w-[512px] cursor-zoom-in border-0 bg-transparent p-0"
          data-node-id="794:1789"
        >
          <img alt="Alina's dress flat lay back" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgDressFlat2} />
        </button>

        <div
          className="absolute left-[792px] top-[2265px] h-[136px] w-[688px] -translate-x-1/2 whitespace-pre-wrap [word-break:break-word] text-center font-['Doto:SemiBold'] text-[0px] font-semibold leading-[0] text-black"
          data-node-id="777:1778"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <p className="mb-0 text-[48px] leading-[normal]">Alina’s dress (2026)</p>
          <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
          <p className="mb-0 font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
            One-of-one custom fitted piece.
          </p>
          <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
          <p className="font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
            Cotton with hand spun/knit/dyed cashmere shoulder straps.
          </p>
        </div>

        {/* Bitter Blossom */}
        <div className="absolute left-[285px] top-[2605px] h-[892px] w-[888px]" data-node-id="777:1781">
          <img alt="Bitter Blossom full view" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgBitterBlossom1} />
        </div>

        <div className="absolute left-[285px] top-[3558px] h-[566px] w-[514px]" data-node-id="777:1784">
          <img alt="Bitter Blossom detail" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgBitterBlossom2} />
        </div>

        <div
          className="absolute left-[1146.5px] top-[3558px] h-[259px] w-[635px] -translate-x-1/2 whitespace-pre-wrap [word-break:break-word] text-center font-['Doto:SemiBold'] text-[0px] font-semibold leading-[0] text-black"
          data-node-id="777:1786"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <p className="mb-0 text-[48px] leading-[normal]">Bitter Blossom (2023)</p>
          <p className="mb-0 text-[48px] leading-[normal]">&#8203;</p>
          <p className="font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
            A wearable soft sculpture made from uncarded wool, pen, twigs, and found second hand garments/fabrics.
          </p>
        </div>

        {/* Untitled Scarf */}
        <button
          type="button"
          onClick={() => openImage(imgTbdScarf, 'Untitled Scarf')}
          className="absolute left-[356px] top-[4371px] h-[723px] w-[800px] cursor-zoom-in border-0 bg-transparent p-0"
          data-node-id="838:1964"
        >
          <img alt="Untitled Scarf" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgTbdScarf} />
        </button>

        <div
          className="absolute left-[755.5px] top-[5199px] h-[136px] w-[823px] -translate-x-1/2 whitespace-pre-wrap [word-break:break-word] text-center font-['Doto:SemiBold'] text-[0px] font-semibold leading-[0] text-black"
          data-node-id="818:1852"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <p className="mb-0 text-[48px] leading-[normal]">Untitled Scarf (2025-2026)</p>
          <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
          <p className="font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
            Crocheted using various blended yarns with cashmere, silk, and mohair as well as handspun wool yarn.
          </p>
        </div>

        {/* ===== PANTS START (DESKTOP) ===== */}
        <div className="absolute left-1/2 top-[5570px] flex h-[723px] -translate-x-1/2 items-center justify-center gap-[96px]">
          <button
            type="button"
            onClick={() => openImage(imgTrousers2, 'Untitled Trousers back')}
            className="h-full shrink-0 cursor-zoom-in border-0 bg-transparent p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            aria-label="Expand Untitled Trousers back"
          >
            <img
              alt="Untitled Trousers back"
              className="h-full w-auto object-contain"
              src={imgTrousers2}
            />
          </button>
          <button
            type="button"
            onClick={() => openImage(imgTrousers, 'Untitled Trousers front')}
            className="h-full shrink-0 cursor-zoom-in border-0 bg-transparent p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            aria-label="Expand Untitled Trousers front"
          >
            <img
              alt="Untitled Trousers front"
              className="h-full w-auto object-contain"
              src={imgTrousers}
            />
          </button>
        </div>

        <div
          className="absolute left-[755.5px] top-[6398px] h-[136px] w-[823px] -translate-x-1/2 whitespace-pre-wrap [word-break:break-word] text-center font-['Doto:SemiBold'] text-[0px] font-semibold leading-[0] text-black"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <p className="mb-0 text-[48px] leading-[normal]">Untitled Trousers (2024)</p>
          <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
          <p className="font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
            Main: 100% Japanese wool gabardine<br />Secondary: 100% cotton denim
          </p>
        </div>
        {/* ===== PANTS END (DESKTOP) ===== */}

        {/* Multimedia */}
        <ul
          className="absolute left-[356.5px] top-[6846px] block h-[146px] w-[713px] -translate-x-1/2 list-none [word-break:break-word] text-center font-['Doto:SemiBold'] text-[48px] font-semibold leading-[0] text-black"
          data-node-id="818:1850"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <li className="ms-[72px] leading-[normal]">
            <span className="relative inline-block">
              <span aria-hidden="true" className="absolute right-full top-0 mr-[16px] leading-[normal]">
                •
              </span>
              Multimedia
            </span>
          </li>
        </ul>

        <button
          type="button"
          onClick={() => openImage(imgWeatherPoem, 'Weather Poem')}
          className="absolute left-[363px] top-[6992px] h-[624px] w-[732px] cursor-zoom-in border-0 bg-transparent p-0"
          data-node-id="818:1844"
        >
          <img alt="Weather Poem" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgWeatherPoem} />
        </button>

        <div
          className="absolute left-[728.5px] top-[7661px] h-[67px] w-[577px] -translate-x-1/2 whitespace-pre-wrap [word-break:break-word] text-center font-['Doto:SemiBold'] text-[0px] font-semibold leading-[0] text-black"
          data-node-id="818:1845"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <p className="mb-0 text-[48px] leading-[normal]">Weather Poem (2024)</p>
          <p className="mb-0 text-[48px] leading-[normal]">&#8203;</p>
          <p className="font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
            Graphite, watercolor, Procreate
          </p>
        </div>

        <div className="absolute left-[31px] top-[8013px] h-[534px] w-[400px]" data-node-id="818:1842">
          <img alt="Photocopy zine 1" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgZine1} />
        </div>

        <div className="absolute left-[525px] top-[7990px] h-[587px] w-[440px]" data-node-id="818:1841">
          <img alt="Photocopy zine 2" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgZine2} />
        </div>

        <div className="absolute left-[1081px] top-[7954px] h-[575px] w-[431px]" data-node-id="818:1843">
          <img alt="Photocopy zine 3" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgZine3} />
        </div>

        <div
          className="absolute left-[756px] top-[8622px] h-[172px] w-[702px] -translate-x-1/2 whitespace-pre-wrap [word-break:break-word] text-center font-['Doto:SemiBold'] text-[0px] font-semibold leading-[0] text-black"
          data-node-id="818:1840"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <p className="mb-0 text-[48px] leading-[normal]">Photocopy zine (2022)</p>
          <p className="mb-0 text-[48px] leading-[normal]">&#8203;</p>
          <p className="font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
            Explorations with a trompe l’oeil and a photocopy machine.
          </p>
        </div>
      </ArtboardShell>

      <ImageLightbox
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </>
  );
}