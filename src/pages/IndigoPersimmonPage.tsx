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
            (Tap images to expand)
          </p>

          <div className="mt-[12px] grid grid-cols-2 items-start gap-[12px]">
            {/* Indigo Yarn Dye 1 */}
            <button
              type="button"
              onClick={() => openImage(imgImg70141, 'Indigo dyed cashmere yarn skeins')}
              className="block w-full cursor-zoom-in border-0 bg-transparent p-0 text-left"
            >
              <div className="relative aspect-[390/521] w-full overflow-hidden">
                <img
                  alt="Indigo dyed cashmere yarn skeins"
                  className="pointer-events-none size-full object-cover"
                  src={imgImg70141}
                />
              </div>
              <p className="mt-[6px] font-['Helvetica:Regular'] text-[13px] not-italic leading-[1.35] text-[#4a7487]">
                After about a month of fermentation, I successfully dyed two skeins of handspun cashmere yarn
              </p>
            </button>

            {/* Indigo Vat */}
            <button
              type="button"
              onClick={() => openImage(imgImg68531, 'Sukumo indigo fermentation vat')}
              className="relative block w-full cursor-zoom-in border-0 bg-transparent p-0 text-left"
            >
              <div className="relative aspect-[385/432] w-full overflow-hidden">
                <img
                  alt="Sukumo indigo fermentation vat"
                  className="pointer-events-none absolute left-0 top-[-15.35%] h-[118.88%] w-[99.97%] max-w-none"
                  src={imgImg68531}
                />
              </div>
              <p className="mt-[6px] font-['Helvetica:Regular'] text-[13px] not-italic leading-[1.35] text-[#4a7487]">
                The vat used sukumo, lye for alkalinity, and agave nectar as a food source for the microbes
              </p>
            </button>

            {/* Indigo Yarn Dye 2 */}
            <button
              type="button"
              onClick={() => openImage(imgImg70151, 'In progress yarn dyeing')}
              className="relative block w-full cursor-zoom-in border-0 bg-transparent p-0 text-left"
            >
              <div className="relative aspect-[318/390] w-full overflow-hidden">
                <img
                  alt="In progress yarn dyeing"
                  className="pointer-events-none absolute left-0 top-[-4.44%] h-[115.73%] w-full max-w-none"
                  src={imgImg70151}
                />
              </div>
              <p className="mt-[6px] font-['Helvetica:Regular'] text-[13px] not-italic leading-[1.35] text-[#4a7487]">
                In progress yarn dyeing
              </p>
            </button>

            {/* Indigo Weave */}
            <button
              type="button"
              onClick={() => openImage(imgImg71092, 'Weaving sample using indigo dyed yarns')}
              className="block w-full cursor-zoom-in border-0 bg-transparent p-0 text-left"
            >
              <div className="relative aspect-square w-full overflow-hidden">
                <img
                  alt="Weaving sample using indigo dyed yarns"
                  className="pointer-events-none size-full object-cover"
                  src={imgImg71092}
                />
              </div>
              <p className="mt-[6px] font-['Helvetica:Regular'] text-[13px] not-italic leading-[1.35] text-[#4a7487]">
                A weaving sample using dyed yarns
              </p>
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
            style={{ fontVariationSettings: '"R
