import { useState } from 'react';
import ArtboardShell, { ASSET_PREFIX } from '../components/ArtboardShell';
import { ImageLightbox } from '../components/ImageLightbox';
import type { NavigateFn } from '../types';

const imgImg70141 = `${ASSET_PREFIX}/8b574818a1448262.png`;
const imgImg70151 = `${ASSET_PREFIX}/d36783874949ae05.png`;
const imgImg68531 = `${ASSET_PREFIX}/70d0fe232f18afa4.png`;
const imgImg71092 = `${ASSET_PREFIX}/878f60c67cb57d1e.png`;
const imgImg66581 = `${ASSET_PREFIX}/259e9103093bd95d.png`;
const imgImg69531 = `${ASSET_PREFIX}/6d270f172ed53d50.png`;
const imgImg70661 = `${ASSET_PREFIX}/250416121d76e8a3.png`;
const imgIndigoKnit = `${ASSET_PREFIX}/armwarmer.png`;
const imgRectangle1 = `${ASSET_PREFIX}/2d653edad72c2b79.png`;
const imgRectangle2 = `${ASSET_PREFIX}/06814fd343bfc301.png`;

interface IndigoPersimmonPageProps {
  onNavigate: NavigateFn;
}

export default function IndigoPersimmonPage({ onNavigate }: IndigoPersimmonPageProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

  const openImage = (src: string, alt: string) => setSelectedImage({ src, alt });

  const bindHoverAndExpand = (id: string, src: string, alt: string) => ({
    onMouseEnter: () => setHoveredId(id),
    onMouseLeave: () => setHoveredId((prev) => (prev === id ? null : prev)),
    onFocus: () => setHoveredId(id),
    onBlur: () => setHoveredId((prev) => (prev === id ? null : prev)),
    onClick: () => openImage(src, alt),
    tabIndex: 0,
    role: 'button' as const,
    'aria-label': `Expand ${alt}`,
  });

  const toggleMobileDetail = (id: string) => {
    setHoveredId((prev) => (prev === id ? null : id));
  };

  const mobileContent = (
    <main className="w-full bg-white pb-[52px]">
      {/* INDIGO SECTION */}
      <section className="relative">
        <div className="sticky top-0 z-30 h-[56px] w-full">
          <img alt="" className="pointer-events-none size-full object-cover" src={imgRectangle1} />
        </div>

        <div className="mx-auto max-w-[430px] px-[16px] pt-[12px]">
          <h1
            className="font-['Doto:SemiBold'] text-[52px] font-semibold leading-[52px] text-[#4a7487]"
            style={{ fontVariationSettings: '"ROND" 0' }}
          >
            Indigo
          </h1>
          <p className="mt-[8px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[normal] text-[#4a7487]">
            07.08.2026 – 10.16.2026
          </p>

          <div className="mt-[16px] space-y-[12px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-[#4a7487]">
            <p>
              Sukumo is a traditional Japanese form of indigo made from composted leaves. It is typically used in vats relying on microbial fermentation for dyeing.
            </p>
            <p>
              I started a 1 liter sukumo vat in July 2026 as a proof of concept for larger future vats.
            </p>
          </div>

          <p className="mt-[14px] font-['Helvetica:Regular'] text-[13px] not-italic text-[#4a7487]/80">
            (Tap images for details)
          </p>

          <div className="mt-[12px] grid grid-cols-2 items-start gap-[12px]">
            {/* Indigo Yarn Dye 1 */}
            <button
              type="button"
              onClick={() => toggleMobileDetail('27:126')}
              className="block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
            >
              <div className="relative aspect-[390/521] w-full overflow-hidden">
                <img
                  alt="Indigo dyed cashmere yarn skeins"
                  className="pointer-events-none size-full object-cover"
                  src={imgImg70141}
                />
              </div>
              {hoveredId === '27:126' && (
                <p className="mt-[6px] font-['Helvetica:Regular'] text-[13px] not-italic leading-[1.35] text-[#4a7487]">
                  After about a month of fermentation, I successfully dyed two skeins of handspun cashmere yarn
                </p>
              )}
            </button>

            {/* Indigo Vat */}
            <button
              type="button"
              onClick={() => toggleMobileDetail('27:127')}
              className="relative block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
            >
              <div className="relative aspect-[385/432] w-full overflow-hidden">
                <img
                  alt="Sukumo indigo fermentation vat"
                  className="pointer-events-none absolute left-0 top-[-15.35%] h-[118.88%] w-[99.97%] max-w-none"
                  src={imgImg68531}
                />
                {hoveredId === '27:127' && (
                  <div className="absolute inset-0 flex items-end bg-black/45 p-[10px]">
                    <p className="font-['Helvetica:Regular'] text-[13px] not-italic leading-[1.35] text-white">
                      The vat used sukumo, lye for alkalinity, and agave nectar as a food source for the microbes
                    </p>
                  </div>
                )}
              </div>
            </button>

            {/* Indigo Weave */}
            <button
              type="button"
              onClick={() => toggleMobileDetail('30:133')}
              className="block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
            >
              <div className="relative aspect-square w-full overflow-hidden">
                <img
                  alt="Weaving sample using indigo dyed yarns"
                  className="pointer-events-none size-full object-cover"
                  src={imgImg71092}
                />
              </div>
              {hoveredId === '30:133' && (
                <p className="mt-[6px] font-['Helvetica:Regular'] text-[13px] not-italic leading-[1.35] text-[#4a7487]">
                  A weaving sample using dyed yarns
                </p>
              )}
            </button>

            {/* Indigo Yarn Dye 2 */}
            <button
              type="button"
              onClick={() => toggleMobileDetail('30:132')}
              className="relative block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
            >
              <div className="relative aspect-[318/390] w-full overflow-hidden">
                <img
                  alt="In progress yarn dyeing"
                  className="pointer-events-none absolute left-0 top-[-4.44%] h-[115.73%] w-full max-w-none"
                  src={imgImg70151}
                />
                {hoveredId === '30:132' && (
                  <div className="absolute inset-0 flex items-end bg-black/45 p-[10px]">
                    <p className="font-['Helvetica:Regular'] text-[13px] not-italic leading-[1.35] text-white">
                      In progress yarn dyeing
                    </p>
                  </div>
                )}
              </div>
            </button>

           {/* Indigo TBD placeholder */}
            <button
              type="button"
              onClick={() => toggleMobileDetail('indigo-tbd')}
              className="relative col-span-2 mx-auto block w-[calc(50%-6px)] cursor-pointer border-0 bg-transparent p-0 text-left"
            >
              <div className="relative aspect-[318/426] w-full overflow-hidden">
                <img
                  alt="Arm warmer knitted from the dyed yarn"
                  className="pointer-events-none size-full object-cover"
                  src={imgIndigoKnit}
                />
                {hoveredId === 'indigo-tbd' && (
                  <div className="absolute inset-0 flex items-end bg-black/45 p-[10px]">
                    <p className="font-['Helvetica:Regular'] text-[13px] not-italic leading-[1.35] text-white">
                      Arm warmer knitted from the dyed yarn
                    </p>
                  </div>
                )}
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* PERSIMMON SECTION */}
      <section className="relative mt-[44px]">
        <div className="sticky top-0 z-[31] h-[56px] w-full">
          <img alt="" className="pointer-events-none size-full object-cover" src={imgRectangle2} />
        </div>

        <div className="mx-auto max-w-[430px] px-[16px] pt-[12px]">
          <h2
            className="font-['Doto:SemiBold'] text-[48px] font-semibold leading-[48px] text-[#703d1b]"
            style={{ fontVariationSettings: '"ROND" 0' }}
          >
            Persimmon
          </h2>
          <p className="mt-[8px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[normal] text-[#703d1b]">
            07.19.2025 – present
          </p>

          <div className="mt-[16px] space-y-[12px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-[#703d1b]">
            <p>
              Persimmon dyeing (감물 염색) is a traditional technique practiced in Korea, China and Japan. The tannins inside the persimmons change the physical aspects of the fabric, making it stiffer and stronger. As the tannins oxidize in the sun, the color also shifts from a light orange to a dark brown.
            </p>
            <p>
              I began exploring the art of persimmon dyeing in July 2025. I first encountered it while I was living in Korea at the time, bringing my research back to California. Since then, I have been using this technique regularly.
            </p>
          </div>

          <div className="mt-[20px] grid grid-cols-2 gap-[12px]">
            <button
              type="button"
              onClick={() => toggleMobileDetail('41:147')}
              className="relative block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
            >
              <div className="relative aspect-[324/432] w-full overflow-hidden">
                <img
                  alt="Persimmon dyed handspun knitted cashmere"
                  className="pointer-events-none size-full object-cover"
                  src={imgImg69531}
                />
                {hoveredId === '41:147' && (
                  <div className="absolute inset-0 flex items-end bg-black/45 p-[10px]">
                    <p className="font-['Helvetica:Regular'] text-[13px] not-italic leading-[1.35] text-white">
                      handspun/knitted cashmere
                    </p>
                  </div>
                )}
              </div>
            </button>

            <button
              type="button"
              onClick={() => toggleMobileDetail('41:148')}
              className="relative block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
            >
              <div className="relative aspect-[354/472] w-full overflow-hidden">
                <img
                  alt="Persimmon dyed hanji Korean paper"
                  className="pointer-events-none size-full object-cover"
                  src={imgImg70661}
                />
                {hoveredId === '41:148' && (
                  <div className="absolute inset-0 flex items-end bg-black/45 p-[10px]">
                    <p className="font-['Helvetica:Regular'] text-[13px] not-italic leading-[1.35] text-white">
                      Persimmon dyed hanji (Korean paper)
                    </p>
                  </div>
                )}
              </div>
            </button>
          </div>

          {/* Four persimmon swatches with exact proportional swatch labels */}
          <button
            type="button"
            onClick={() => toggleMobileDetail('41:146')}
            className="relative mt-[14px] block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
          >
            <div className="relative aspect-[459/617] w-full overflow-hidden">
              <img
                alt="Four persimmon dyed fabric samples"
                className="pointer-events-none absolute left-0 top-0 h-[103.57%] w-[104.36%] max-w-none"
                src={imgImg66581}
              />
              {hoveredId === '41:146' && (
                <div className="pointer-events-none absolute inset-0 bg-black/25">
                  <p className="absolute left-[10%] top-[21%] w-[30%] font-['Helvetica:Regular'] text-[14px] not-italic leading-[1.2] text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
                    handspun/knitted cashmere
                  </p>
                  <p className="absolute left-[48%] top-[18%] w-[42%] font-['Helvetica:Regular'] text-[14px] not-italic leading-[1.2] text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
                    plain woven cotton
                  </p>
                  <p className="absolute left-[13%] top-[59%] w-[72%] font-['Helvetica:Regular'] text-[14px] not-italic leading-[1.3] text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
                    linen/cotton fabric from Oharaya Seni in Japan
                  </p>
                </div>
              )}
            </div>
          </button>
        </div>
      </section>
    </main>
  );

  return (
    <>
      <ArtboardShell
        height={2755}
        nodeId="27:121"
        name="Frame 1"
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
        {/* Indigo Yarn Dye 1 (27:126) + Overlay 62:197 at (0, 521) */}
        <div
          className="absolute left-[32px] top-[390px] h-[521px] w-[390px] cursor-zoom-in outline-none"
          data-node-id="27:126"
          data-name="IMG_7014 1"
          {...bindHoverAndExpand('27:126', imgImg70141, 'Indigo dyed cashmere yarn skeins')}
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              alt="Indigo dyed cashmere yarn skeins"
              className="absolute left-0 top-0 size-full max-w-none"
              src={imgImg70141}
            />
          </div>
          {hoveredId === '27:126' && (
            <div
              className="pointer-events-none absolute left-0 top-[521px] z-20 h-[128px] w-[480px] opacity-100"
              data-node-id="62:197"
            >
              <p className="absolute left-0 top-0 w-[359px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-[#4a7487]">
                After about a month of fermentation, I successfully dyed two skeins of handspun cashmere yarn
              </p>
            </div>
          )}
        </div>

        {/* Indigo Vat (27:127) + Overlay 62:187 at (51, 178) */}
        <div
          className="absolute left-[533px] top-[413px] h-[432px] w-[385px] cursor-zoom-in outline-none"
          data-node-id="27:127"
          data-name="IMG_6853 1"
          {...bindHoverAndExpand('27:127', imgImg68531, 'Sukumo indigo fermentation vat')}
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              alt="Sukumo indigo fermentation vat"
              className="absolute left-0 top-[-15.35%] h-[118.88%] w-[99.97%] max-w-none"
              src={imgImg68531}
            />
          </div>
          {hoveredId === '27:127' && (
            <div
              className="pointer-events-none absolute left-[51px] top-[178px] z-20 h-[118px] w-[316px]"
              data-node-id="62:187"
            >
              <p className="absolute left-[13px] top-[15px] w-[237px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-white">
                The vat used sukumo, lye for alkalinity, and agave nectar as a food source for the microbes
              </p>
            </div>
          )}
        </div>

        {/* Indigo Weave (30:133) + Overlay 62:193 at (0, -31) */}
        <div
          className="absolute left-[1005px] top-[490px] size-[397px] cursor-zoom-in outline-none"
          data-node-id="30:133"
          data-name="IMG_7109 2"
          {...bindHoverAndExpand('30:133', imgImg71092, 'Weaving sample using indigo dyed yarns')}
        >
          <img
            alt="Weaving sample using indigo dyed yarns"
            className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
            src={imgImg71092}
          />
          {hoveredId === '30:133' && (
            <div
              className="pointer-events-none absolute left-0 top-[-31px] z-20 h-[62px] w-[525px] opacity-100"
              data-node-id="62:193"
            >
              <p className="absolute left-0 top-[-1px] w-[347px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-[#4a7487]">
                A weaving sample using dyed yarns
              </p>
            </div>
          )}
        </div>

        {/* Indigo Yarn Dye 2 (30:132) + Overlay 76:201 at (65, 336) */}
        <div
          className="absolute left-[391px] top-[934px] h-[390px] w-[318px] cursor-zoom-in outline-none"
          data-node-id="30:132"
          data-name="IMG_7015 1"
          {...bindHoverAndExpand('30:132', imgImg70151, 'In progress yarn dyeing')}
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              alt="In progress yarn dyeing"
              className="absolute left-0 top-[-4.44%] h-[115.73%] w-full max-w-none"
              src={imgImg70151}
            />
          </div>
          {hoveredId === '30:132' && (
            <div
              className="pointer-events-none absolute left-[65px] top-[336px] z-20 h-[41px] w-[232px] opacity-100"
              data-node-id="76:201"
            >
              <p className="absolute left-0 top-0 w-[359px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-white">
                In progress yarn dyeing
              </p>
            </div>
          )}
        </div>

        {/* Indigo TBD placeholder */}
        <div
          className="absolute left-[884px] top-[943px] h-[426px] w-[318px] cursor-zoom-in outline-none"
          data-name="tbd"
          {...bindHoverAndExpand('indigo-tbd', imgIndigoKnit, 'Arm warmer knitted from the dyed yarn')}
        >
          <img
            alt="Arm warmer knitted from the dyed yarn"
            className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
            src={imgIndigoKnit}
          />
          {hoveredId === 'indigo-tbd' && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-[14px]">
              <p className="[word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-white">
                Arm warmer knitted from the dyed yarn
              </p>
            </div>
          )}
        </div>

        <p
          className="absolute left-[34px] top-[83px] h-[114px] w-[995px] [word-break:break-word] font-['Doto:SemiBold'] text-[96px] font-semibold leading-[96px] text-[#4a7487]"
          data-node-id="32:134"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          Indigo
        </p>

        <p
          className="absolute left-[48px] top-[220px] h-[56px] w-[239px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-[#4a7487]"
          data-node-id="36:121"
        >
          07.08.2026 – 10.16.2026
        </p>

        <div
          className="absolute left-[531px] top-[156px] w-[415px] whitespace-pre-wrap [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[0] text-[#4a7487]"
          data-node-id="36:123"
        >
          <p className="mb-0 leading-[normal]">
            Sukumo is a traditional Japanese form of indigo made from composted leaves. It is typically used in vats relying on microbial fermentation for dyeing.
          </p>
          <p className="mb-0 leading-[normal]">&#8203;</p>
          <p className="leading-[normal]">
            I started a 1 liter sukumo vat in July 2026 as a proof of concept for larger future vats.
          </p>
        </div>

        {/* Persimmon Samples (41:146) + Overlay 82:209 directly over image */}
        <div
          className="absolute left-[501px] top-[2037px] h-[617px] w-[459px] cursor-zoom-in outline-none"
          data-node-id="41:146"
          data-name="IMG_6658 1"
          {...bindHoverAndExpand('41:146', imgImg66581, 'Four persimmon dyed fabric samples')}
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              alt="Four persimmon dyed fabric samples"
              className="absolute left-0 top-0 h-[103.57%] w-[104.36%] max-w-none"
              src={imgImg66581}
            />
          </div>
          {hoveredId === '41:146' && (
            <div
              className="pointer-events-none absolute inset-0 z-20"
              data-node-id="82:209"
            >
              <p className="absolute left-[56px] top-[140px] w-[111px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-white">
                handspun/<br />knitted cashmere
              </p>
              <p className="absolute left-[222px] top-[112px] w-[185px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-white">
                plain woven cotton
              </p>
              <p className="absolute left-[64px] top-[367px] w-[284px] whitespace-pre-wrap [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-white">
                {'linen/cotton            fabric from Oharaya Seni          in Japan'}
              </p>
            </div>
          )}
        </div>

        {/* Persimmon Sample 2 (41:147) + Overlay 82:215 at (194, 264) */}
        <div
          className="absolute left-[100px] top-[1812px] h-[432px] w-[324px] cursor-zoom-in outline-none"
          data-node-id="41:147"
          data-name="IMG_6953 1"
          {...bindHoverAndExpand('41:147', imgImg69531, 'Persimmon dyed handspun knitted cashmere')}
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              alt="Persimmon dyed handspun knitted cashmere"
              className="absolute left-0 top-0 size-full max-w-none"
              src={imgImg69531}
            />
          </div>
          {hoveredId === '41:147' && (
            <div
              className="pointer-events-none absolute left-[194px] top-[264px] z-20 h-[109px] w-[170px]"
              data-node-id="82:215"
            >
              <p className="absolute left-0 top-0 w-[111px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-white">
                handspun/<br />knitted cashmere
              </p>
            </div>
          )}
        </div>

        {/* Persimmon Hanji (41:148) + Overlay 76:205 at (31, 250) */}
        <div
          className="absolute left-[1114px] top-[1958px] h-[472px] w-[354px] cursor-zoom-in outline-none"
          data-node-id="41:148"
          data-name="IMG_7066 1"
          {...bindHoverAndExpand('41:148', imgImg70661, 'Persimmon dyed hanji Korean paper')}
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              alt="Persimmon dyed hanji Korean paper"
              className="absolute left-0 top-0 size-full max-w-none"
              src={imgImg70661}
            />
          </div>
          {hoveredId === '41:148' && (
            <div
              className="pointer-events-none absolute left-[31px] top-[250px] z-20 h-[118px] w-[316px]"
              data-node-id="76:205"
            >
              <p className="absolute left-[13px] top-[15px] w-[237px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-white">
                Persimmon dyed hanji (Korean paper)
              </p>
            </div>
          )}
        </div>

        <p
          className="absolute left-[34px] top-[1504px] h-[239px] w-[622px] [word-break:break-word] font-['Doto:SemiBold'] text-[96px] font-semibold leading-[96px] text-[#703d1b]"
          data-node-id="41:150"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          Persimmon
        </p>

        {/* Sticky gradient bar: Indigo */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 top-0 z-30 h-[2755px]"
          data-node-id="41:151"
        >
          <div className="sticky top-0 h-[83px] w-[1512px]">
            <img
              alt=""
              className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
              src={imgRectangle1}
            />
          </div>
        </div>

        {/* Sticky gradient bar: Persimmon */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 top-[1421px] z-[31] h-[1334px]"
          data-node-id="41:156"
        >
          <div className="sticky top-0 h-[83px] w-[1512px]">
            <img
              alt=""
              className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
              src={imgRectangle2}
            />
          </div>
        </div>

        <p
          className="absolute left-[34px] top-[1641px] h-[49px] w-[469px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-[#703d1b]"
          data-node-id="41:157"
        >
          07.19.2025 – present
        </p>

        <p
          className="absolute left-[550px] top-[1810px] h-[68px] w-[456px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-[#703d1b]"
          data-node-id="41:162"
        >
          I began exploring the art of persimmon dyeing in July 2025. I first encountered it while I was living in Korea at the time, bringing my research back to California. Since then, I have been using this technique regularly.
        </p>

        <p
          className="absolute left-[481px] top-[1649px] w-[549px] [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-[#703d1b]"
          data-node-id="41:159"
        >
          Persimmon dyeing (감물 염색) is a traditional technique practiced in Korea, China and Japan. The tannins inside the persimmons change the physical aspects of the fabric, making it stiffer and stronger. As the tannins oxidize in the sun, the color also shifts from a light orange to a dark brown.
        </p>

        <div
          className="animate-figma-hint-fade pointer-events-none absolute left-[1006px] top-[289px] h-[76px] w-[420px]"
          data-node-id="62:183"
          data-name="blah jdhgsukjghb"
        >
          <p
            className="absolute inset-0 [word-break:break-word] font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-[#4a7487]"
            data-node-id="I62:183;58:163"
          >
            (Hover for details and click to expand)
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