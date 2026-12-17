import ArtboardShell, { ASSET_PREFIX } from '../components/ArtboardShell';
import type { NavigateFn } from '../types';

const imgModulesTitle = `${ASSET_PREFIX}/7fda9b117dc9eba1.png`;
const imgModulesStrip = `${ASSET_PREFIX}/7f2fba4fe00bd018.png`;
const imgAnimalCat = `${ASSET_PREFIX}/43e006e02c3c7cc2.png`;
const imgAnimalBird = `${ASSET_PREFIX}/c4156b109a2ee718.png`;
const imgAnimalBug = `${ASSET_PREFIX}/261415ad0ef1d704.png`;
const imgAnimalTurtle = `${ASSET_PREFIX}/76eb434c97f1dcc6.png`;
const imgRedSquare = `${ASSET_PREFIX}/60fb3cb684ee848e.png`;
const imgModularDiagram1 = `${ASSET_PREFIX}/7ac3d196d5d328c8.png`;
const imgModularDiagram2 = `${ASSET_PREFIX}/33a270688ed69801.png`;
const imgIkura = `${ASSET_PREFIX}/0b375efb4e625fb1.png`;
const imgCopperPlate1 = `${ASSET_PREFIX}/c2a93ce6e8cb68fa.png`;
const imgCopperPlate2 = `${ASSET_PREFIX}/fddfa91fe0da4851.png`;

interface ModulesPageProps {
  onNavigate: NavigateFn;
}

export default function ModulesPage({ onNavigate }: ModulesPageProps) {
  const mobileContent = (
    <main className="mx-auto w-full max-w-[430px] px-[16px] pb-[56px] pt-[68px]">
      <div className="relative mx-auto aspect-[802/274] w-[92%] overflow-hidden">
        <img
          alt="MODULES"
          className="pointer-events-none absolute left-0 top-[-18.98%] h-[182.48%] w-[124.69%] max-w-none"
          src={imgModulesTitle}
        />
      </div>

      <p
        className="mt-[4px] text-center font-['Doto:SemiBold'] text-[26px] font-semibold leading-[normal] text-black"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        (2022 – present)
      </p>

      <div className="relative mt-[22px] aspect-[1103/100] w-full overflow-hidden">
        <img
          alt="Six modular glyph units"
          className="pointer-events-none size-full object-cover"
          src={imgModulesStrip}
        />
      </div>

      <p className="mt-[22px] text-center font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
        {'Building off code from '}
        <a
          className="cursor-pointer underline decoration-solid [text-underline-position:from-font]"
          href="http://www.generative-gestaltung.de"
          target="_blank"
          rel="noreferrer"
        >
          Generative Gestaltung
        </a>
        {', I created a series of interconnecting modular designs that can be used for type, image-making, and animation.'}
      </p>

      <h2
        className="mt-[34px] text-center font-['Doto:SemiBold'] text-[28px] font-semibold leading-[normal] text-black"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        Work examples:
      </h2>

      <div className="mt-[18px] space-y-[18px]">
        <div className="relative aspect-square w-full overflow-hidden">
          <img alt="Ikura modular still" className="pointer-events-none size-full object-cover" src={imgIkura} />
        </div>

        <div className="grid grid-cols-[1.45fr_0.75fr] items-center gap-[12px]">
          <div className="relative aspect-[714/518] w-full overflow-hidden">
            <img
              alt="Modular composition 1"
              className="pointer-events-none absolute left-[-5.04%] top-[-24.32%] h-[148.07%] w-[107.42%] max-w-none"
              src={imgModularDiagram1}
            />
          </div>
          <div className="relative aspect-square w-full overflow-hidden">
            <img alt="Red modular frame graphic" className="pointer-events-none size-full object-cover" src={imgRedSquare} />
          </div>
        </div>

        <div className="relative aspect-[878/393] w-full overflow-hidden">
          <img
            alt="Modular composition 2"
            className="pointer-events-none absolute left-0 top-[-0.03%] h-[100.07%] w-[117.31%] max-w-none"
            src={imgModularDiagram2}
          />
        </div>

        <div className="grid grid-cols-2 gap-[4px]">
          <div className="relative aspect-square w-full overflow-hidden">
            <img alt="System bug modular print" className="pointer-events-none size-full object-cover" src={imgAnimalBug} />
          </div>
          <div className="relative aspect-square w-full overflow-hidden">
            <img alt="Pixeagull modular print" className="pointer-events-none size-full object-cover" src={imgAnimalBird} />
          </div>
          <div className="relative aspect-square w-full overflow-hidden">
            <img alt="Megabite modular print" className="pointer-events-none size-full object-cover" src={imgAnimalCat} />
          </div>
          <div className="relative aspect-square w-full overflow-hidden">
            <img alt="Lag modular print" className="pointer-events-none size-full object-cover" src={imgAnimalTurtle} />
          </div>
        </div>
      </div>

      {/* Modules 2 */}
      <section className="mt-[48px]">
        <div
          className="text-center font-['Doto:SemiBold'] font-semibold text-black"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <h2 className="text-[44px] leading-[44px]">Modules 2</h2>
          <p className="mt-[4px] text-[26px] leading-[normal]">(2026 – present)</p>
        </div>

        <p className="mt-[16px] text-center font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
          By adapting the logic of the digital modules, I am currently creating a new series of fully analogue modules in the form of 1.5 inch x 1.5 inch interchangeable copper plates.
        </p>

        <div className="mt-[18px] grid grid-cols-2 items-end gap-[12px]">
          <div className="relative aspect-[594/970] w-full overflow-hidden">
            <img
              alt="Analogue copper plate modular print 1"
              className="pointer-events-none absolute left-[-12.12%] top-0 h-[105.57%] w-[129.29%] max-w-none"
              src={imgCopperPlate1}
            />
          </div>
          <div className="relative aspect-[768/874] w-full overflow-hidden">
            <img
              alt="Analogue copper plate modular print 2"
              className="pointer-events-none absolute left-0 top-[-17.16%] h-[117.16%] w-full max-w-none"
              src={imgCopperPlate2}
            />
          </div>
        </div>
      </section>
    </main>
  );

  return (
    <ArtboardShell
      height={5535}
      nodeId="758:1690"
      name='MacBook Pro 14" - 8'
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
      <div
        className="absolute left-[355px] top-[115px] h-[274px] w-[802px]"
        data-node-id="764:1692"
        data-name="261214_173419_4491 1"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            alt="MODULES"
            className="absolute left-0 top-[-18.98%] h-[182.48%] w-[124.69%] max-w-none"
            src={imgModulesTitle}
          />
        </div>
      </div>

      <p
        className="absolute left-[506px] top-[376px] h-[69px] w-[500px] [word-break:break-word] font-['Doto:SemiBold'] text-[48px] font-semibold leading-[normal] text-black"
        data-node-id="764:1696"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        (2022 – present)
      </p>

      <p
        className="absolute left-[756px] top-[713px] h-[1173px] w-[1046px] -translate-x-1/2 [word-break:break-word] text-center font-['Helvetica:Regular'] text-[0px] not-italic leading-[0] text-black"
        data-node-id="764:1697"
      >
        <span className="text-[20px] leading-[normal]">{`Building off code from `}</span>
        <a
          className="cursor-pointer text-[20px] leading-[normal] underline decoration-solid [text-underline-position:from-font]"
          href="http://www.generative-gestaltung.de"
          target="_blank"
          rel="noreferrer"
        >
          Generative Gestaltung
        </a>
        <span className="text-[20px] leading-[normal]">
          {`, I created a series of interconnecting modular designs that can be used for type, image-making, and animation. `}
        </span>
      </p>

      <div
        className="absolute left-[204px] top-[529px] h-[100px] w-[1103px]"
        data-node-id="765:1698"
      >
        <img
          alt="Six modular glyph units"
          className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
          src={imgModulesStrip}
        />
      </div>

      <p
        className="absolute left-[756px] top-[929px] h-[476px] w-[906px] -translate-x-1/2 [word-break:break-word] text-center font-['Doto:SemiBold'] text-[48px] font-semibold leading-[normal] text-black"
        data-node-id="765:1699"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        Work examples:
      </p>

      <div className="absolute left-[400px] top-[1050px] size-[711px]" data-node-id="765:1747">
        <img alt="Ikura modular still" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgIkura} />
      </div>

      <div className="absolute left-[30px] top-[1848px] h-[518px] w-[714px]" data-node-id="765:1736">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            alt="Modular composition 1"
            className="absolute left-[-5.04%] top-[-24.32%] h-[148.07%] w-[107.42%] max-w-none"
            src={imgModularDiagram1}
          />
        </div>
      </div>

      <div className="absolute left-[967px] top-[2129px] size-[276px]" data-node-id="765:1735">
        <img alt="Red modular frame graphic" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgRedSquare} />
      </div>

      <div className="absolute left-[451px] top-[2527px] h-[393px] w-[878px]" data-node-id="765:1738">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            alt="Modular composition 2"
            className="absolute left-0 top-[-0.03%] h-[100.07%] w-[117.31%] max-w-none"
            src={imgModularDiagram2}
          />
        </div>
      </div>

      <div className="absolute left-[342px] top-[3043px] size-[401px]" data-node-id="765:1732">
        <img alt="System bug modular print" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgAnimalBug} />
      </div>
      <div className="absolute left-[743px] top-[3042px] size-[402px]" data-node-id="765:1731">
        <img alt="Pixeagull modular print" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgAnimalBird} />
      </div>
      <div className="absolute left-[342px] top-[3444px] size-[402px]" data-node-id="765:1730">
        <img alt="Megabite modular print" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgAnimalCat} />
      </div>
      <div className="absolute left-[743px] top-[3444px] size-[402px]" data-node-id="765:1733">
        <img alt="Lag modular print" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgAnimalTurtle} />
      </div>

      <div
        className="absolute left-[743.5px] top-[4007px] h-[204px] w-[877px] -translate-x-1/2 [word-break:break-word] text-center font-['Doto:SemiBold'] text-[0px] font-semibold leading-[0] text-black"
        data-node-id="777:1771"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        <p className="mb-0 text-[96px] leading-[96px]">Modules 2</p>
        <p className="text-[48px] leading-[96px]" style={{ fontVariationSettings: '"ROND" 0' }}>
          (2026 – present)
        </p>
      </div>

      <p
        className="absolute left-[742.5px] top-[4211px] h-[84px] w-[701px] -translate-x-1/2 [word-break:break-word] text-center font-['Helvetica:Regular'] text-[20px] not-italic leading-[normal] text-black"
        data-node-id="777:1772"
      >
        By adapting the logic of the digital modules, I am currently creating a new series of fully analogue modules in the form of 1.5 inch x 1.5 inch interchangeable copper plates.
      </p>

      <div className="absolute left-[40px] top-[4418px] h-[970px] w-[594px]" data-node-id="777:1769">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            alt="Analogue copper plate modular print 1"
            className="absolute left-[-12.12%] top-0 h-[105.57%] w-[129.29%] max-w-none"
            src={imgCopperPlate1}
          />
        </div>
      </div>

      <div className="absolute left-[704px] top-[4514px] h-[874px] w-[768px]" data-node-id="777:1770">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            alt="Analogue copper plate modular print 2"
            className="absolute left-0 top-[-17.16%] h-[117.16%] w-full max-w-none"
            src={imgCopperPlate2}
          />
        </div>
      </div>
    </ArtboardShell>
  );
}
