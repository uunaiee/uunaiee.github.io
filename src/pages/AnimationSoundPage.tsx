import ArtboardShell, { ASSET_PREFIX } from '../components/ArtboardShell';
import type { NavigateFn } from '../types';

const imgHeader = `${ASSET_PREFIX}/de8c5ee5a4078406.png`;

interface VideoEmbedItem {
  id: string;
  title: string;
  embedUrl: string;
  paragraphs: string[];
  left: number;
  top: number;
  width: number;
  height: number;
}

const VIDEO_ITEMS: VideoEmbedItem[] = [
  {
    id: '715:1035',
    title: 'They Sell it at the Market (2022)',
    embedUrl: 'https://www.youtube.com/embed/sSHYW5UPCOs',
    paragraphs: [
      'A wintertime reflection on loss.',
      'Traditionally and digitally animated using vintage letraset, soft sculpture, Procreate, and Processing.',
      'Original sound composed in FL Studio.',
    ],
    left: 156,
    top: 695,
    width: 1216,
    height: 684,
  },
  {
    id: '715:1150',
    title: 'Untitled excerpt (2022-2023)',
    embedUrl: 'https://www.youtube.com/embed/jvVwnnypd_I',
    paragraphs: [
      'Part of a longer unfinished animation. This scene was animated traditionally using graphite and sumi ink.',
      'Original sound composed in FL Studio.',
    ],
    left: 148,
    top: 1807,
    width: 1224,
    height: 710.71,
  },
  {
    id: '715:1266',
    title: 'Hellbound (2022)',
    embedUrl: 'https://www.youtube.com/embed/MKvyS_56U-s',
    paragraphs: [
      'Reimagined visuals for Dua Saleh’s “hellbound”.',
      'Traditionally animated using vintage letraset.',
    ],
    left: 175,
    top: 2963,
    width: 1178,
    height: 662.625,
  },
  {
    id: '715:1381',
    title: 'Ikura (2023-2024)',
    embedUrl: 'https://www.youtube.com/embed/3pHX3BX7Z2A',
    paragraphs: [
      'Contemplating the idea of stasis and hibernation.',
      'Traditionally and digitally animated using cut paper, graphite, and Processing.',
      'Original sound composed in FL Studio.',
    ],
    left: 74,
    top: 4076,
    width: 758,
    height: 426.375,
  },
  {
    id: '715:1496',
    title: 'Heiki Monogatari Re-dub (2023)',
    embedUrl: 'https://www.youtube.com/embed/IDw8zgnhbXw',
    paragraphs: [
      'Reimagined audio using a clip from Naoko Yamada’s Heiki Monogatari.',
      'Original sound composed in Logic Pro.',
    ],
    left: 175,
    top: 4885.62,
    width: 1178,
    height: 662.625,
  },
  {
    id: '715:1611',
    title: 'FKA Twigs - home with you Re-dub (2023)',
    embedUrl: 'https://www.youtube.com/embed/L4O4bUtly2o',
    paragraphs: [
      'Reimagined audio using the visuals and vocals of FKA Twigs’ “home with you”. Through merging diegetic and non-diegetic sound, I attempted to create a dreamlike atmosphere where reality and the inner world become blurred',
      'Original sound composed in Logic Pro with vocals by FKA Twigs.',
    ],
    left: 175,
    top: 5998.25,
    width: 1178,
    height: 662.625,
  },
];

interface AnimationSoundPageProps {
  onNavigate: NavigateFn;
}

export default function AnimationSoundPage({ onNavigate }: AnimationSoundPageProps) {
  const mobileContent = (
    <main className="mx-auto w-full max-w-[430px] px-[16px] pb-[56px] pt-[68px]">
      <div className="relative aspect-[1173/377] w-full overflow-hidden">
        <img
          alt="Animation & Sound"
          className="pointer-events-none absolute left-0 top-0 h-[155.71%] w-full max-w-none"
          src={imgHeader}
        />
      </div>

      <div className="mt-[28px] space-y-[44px]">
        {VIDEO_ITEMS.map((item) => (
          <article key={item.id} data-node-id={item.id}>
            <div
              className="relative w-full overflow-hidden bg-black"
              style={{ aspectRatio: `${item.width} / ${item.height}` }}
            >
              <iframe
                className="absolute inset-0 size-full border-0"
                src={item.embedUrl}
                title={item.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <h2
              className="mt-[12px] font-['Doto:SemiBold'] text-[24px] font-semibold leading-[1.15] text-black"
              style={{ fontVariationSettings: '"ROND" 0' }}
            >
              {item.title}
            </h2>
            <div className="mt-[8px] space-y-[8px] font-['Helvetica:Regular'] text-[15px] not-italic leading-[1.45] text-black">
              {item.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </main>
  );

  return (
    <ArtboardShell
      height={7000}
      nodeId="688:290"
      name='MacBook Pro 14" - 5'
      onNavigate={onNavigate}
      nav={{
        showHome: true,
        showTop: true,
        topLeft: 1473,
        topWidth: 39,
        topHeight: 22,
        fixed: true,
      }}
      mobileContent={mobileContent}
    >
      <div
        className="absolute left-[169px] top-[96px] h-[377px] w-[1173px]"
        data-node-id="688:291"
        data-name="261210_210033_2523624 1"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            alt="Animation & Sound"
            className="absolute left-0 top-0 h-[155.71%] w-full max-w-none"
            src={imgHeader}
          />
        </div>
      </div>

      {/* Six standard YouTube embeds at exact Figma positions and dimensions */}
      {VIDEO_ITEMS.map((item) => (
        <div
          key={item.id}
          className="absolute overflow-hidden bg-black"
          style={{
            left: item.left,
            top: item.top,
            width: item.width,
            height: item.height,
          }}
          data-node-id={item.id}
        >
          <iframe
            className="absolute inset-0 size-full border-0"
            src={item.embedUrl}
            title={item.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      ))}

        {/* Captions verbatim from Figma */}
        <div
          className="absolute left-[148px] top-[1389px] h-[305px] w-[974px] whitespace-pre-wrap [word-break:break-word] font-['Doto:SemiBold'] text-[0px] font-semibold leading-[0] text-black"
          data-node-id="715:1621"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <p className="mb-0 text-[48px] leading-[normal]">They Sell it at the Market (2022)</p>
          <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
          <p className="mb-0 font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
            {`A wintertime reflection on loss. `}
          </p>
          <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
          <p className="mb-0 font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
            Traditionally and digitally animated using vintage letraset, soft sculpture, Procreate, and Processing.
          </p>
          <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
          <p className="font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
            Original sound composed in FL Studio.
          </p>
        </div>

        <div
          className="absolute left-[148px] top-[2528px] h-[305px] w-[1244px] whitespace-pre-wrap [word-break:break-word] font-['Doto:SemiBold'] text-[0px] font-semibold leading-[0] text-black"
          data-node-id="715:1630"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <p className="mb-0 text-[48px] leading-[normal]">Untitled excerpt (2022-2023)</p>
          <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
          <p className="mb-0 font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
            Part of a longer unfinished animation. This scene was animated traditionally using graphite and sumi ink.
          </p>
          <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
          <p className="font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
            Original sound composed in FL Studio.
          </p>
        </div>

        <div
          className="absolute left-[157px] top-[3636px] h-[305px] w-[1244px] whitespace-pre-wrap [word-break:break-word] font-['Doto:SemiBold'] text-[0px] font-semibold leading-[0] text-black"
          data-node-id="715:1632"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <p className="mb-0 text-[48px] leading-[normal]">Hellbound (2022)</p>
          <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
          <p className="mb-0 font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
            {`Reimagined visuals for Dua Saleh’s “hellbound”. `}
          </p>
          <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
          <p className="font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
            Traditionally animated using vintage letraset.
          </p>
        </div>

        <div
          className="absolute left-[175px] top-[5558px] h-[305px] w-[1244px] whitespace-pre-wrap [word-break:break-word] font-['Doto:SemiBold'] text-[0px] font-semibold leading-[0] text-black"
          data-node-id="715:1637"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <p className="mb-0 text-[48px] leading-[normal]">Heiki Monogatari Re-dub (2023)</p>
          <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
          <p className="mb-0 font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
            Reimagined audio using a clip from Naoko Yamada’s Heiki Monogatari.
          </p>
          <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
          <p className="font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
            Original sound composed in Logic Pro.
          </p>
        </div>

        <div
          className="absolute left-[175px] top-[6671px] h-[305px] w-[1218px] whitespace-pre-wrap [word-break:break-word] font-['Doto:SemiBold'] text-[0px] font-semibold leading-[0] text-black"
          data-node-id="715:1640"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <p className="mb-0 text-[48px] leading-[normal]">FKA Twigs - home with you Re-dub (2023)</p>
          <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
          <p className="mb-0 font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
            Reimagined audio using the visuals and vocals of FKA Twigs’ “home with you”. Through merging diegetic and non-diegetic sound, I attempted to create a dreamlike atmosphere where reality and the inner world become blurred
          </p>
          <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
          <p className="font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
            Original sound composed in Logic Pro with vocals by FKA Twigs.
          </p>
        </div>

        <div
          className="absolute left-[909px] top-[4076px] h-[509px] w-[604px] whitespace-pre-wrap [word-break:break-word] font-['Doto:SemiBold'] text-[0px] font-semibold leading-[0] text-black"
          data-node-id="715:1634"
          style={{ fontVariationSettings: '"ROND" 0' }}
        >
          <p className="mb-0 text-[48px] leading-[normal]">Ikura (2023-2024)</p>
          <p className="mb-0 text-[32px] leading-[normal]">&#8203;</p>
          <p className="mb-0 font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
            Contemplating the idea of stasis and hibernation.
          </p>
          <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
          <p className="mb-0 font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
            Traditionally and digitally animated using cut paper, graphite, and Processing.
          </p>
          <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
          <p className="mb-0 font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
            Original sound composed in FL Studio.
          </p>
        <p className="text-[48px] leading-[normal]">&#8203;</p>
      </div>
    </ArtboardShell>
  );
}
