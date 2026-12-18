import ArtboardShell, { ASSET_PREFIX } from '../components/ArtboardShell';
import type { NavigateFn } from '../types';

const imgPortrait = `${ASSET_PREFIX}/aae2a8e8141fc0ad.png`;

interface AboutPageProps {
  onNavigate: NavigateFn;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  const mobileContent = (
    <main className="mx-auto w-full max-w-[430px] px-[20px] pb-[48px] pt-[74px]">
      <div className="mx-auto mb-[26px] h-[180px] w-[167px]">
        <img
          alt="Andrew Landay sketch emblem"
          className="pointer-events-none size-full object-cover"
          src={imgPortrait}
        />
      </div>

      <div
        className="space-y-[20px] font-['Helvetica:Regular'] text-[16px] not-italic leading-[1.45] text-black"
        data-node-id="715:1654"
      >
        <p>
          <span
            className="font-['Doto:Bold'] text-[24px] font-bold leading-[normal]"
            style={{ fontVariationSettings: '"ROND" 0' }}
          >
            {'Andrew Landay '}
          </span>
          {
            'is an artist with a focus on empathy and the intersection between\u00a0art, material, and language. His practice centers around exploring imperfect processes as a way to decipher the entropy of interpersonal connection.'
          }
        </p>

        <p>
          {
            'Andrew graduated from the Rhode Island School of Design in 2024 with a BFA in Illustration. He is adopted and of Chinese descent with a multi-cultural background. Currently based in the San Francisco Bay Area, Andrew has also lived in Beijing, Seoul, Seattle, and New York.\u00a0'
          }
        </p>

        <div className="pt-[4px]">
          <p>Contact:</p>
          <p>andrewlanday1 [at] gmail [dot] com</p>
          <p>@uunaiee on instagram</p>
        </div>
      </div>
    </main>
  );

  return (
    <ArtboardShell
      height={982}
      nodeId="715:1646"
      name='MacBook Pro 14" - 6'
      onNavigate={onNavigate}
      nav={{ showHome: true, fixed: false }}
      mobileContent={mobileContent}
    >
      <div
        className="absolute left-[104px] top-[153px] h-[330px] w-[306px]"
        data-node-id="715:1651"
        data-name="image 15"
      >
        <img
          alt="Andrew Landay sketch emblem"
          className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
          src={imgPortrait}
        />
      </div>

      <div
        className="absolute left-[461px] top-[223px] h-[607px] w-[947px] whitespace-pre-wrap [word-break:break-word] font-['Doto:Bold'] text-[0px] font-bold leading-[0] text-black"
        data-node-id="715:1654"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        <p className="mb-0">
          <span className="text-[32px] leading-[normal]">{`Andrew Landay `}</span>
          <span className="font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal] [word-break:break-word]">
            {
              'is an artist with a focus on empathy and the intersection between\u00a0art, material, and language. His practice centers around exploring imperfect processes as a way to decipher the entropy of interpersonal connection.'
            }
          </span>
        </p>
        <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
        <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
        <p className="mb-0 font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
          {
            'Andrew graduated from the Rhode Island School of Design in 2024 with a BFA in Illustration. He is adopted and of Chinese descent with a multi-cultural background. Currently based in the San Fransisco Bay Area, Andrew has also lived in Beijing, Seoul, Seattle, and New York.\u00a0'
          }
        </p>
        <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
        <p className="mb-0 text-[20px] leading-[normal]">&#8203;</p>
        <p className="mb-0 font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
          Contact:
        </p>
        <p className="mb-0 font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
          andrewlanday1 [at] gmail [dot] com
        </p>
        <p className="font-['Helvetica:Regular'] text-[20px] font-normal not-italic leading-[normal]">
          @uunaiee on instagram
        </p>
      </div>
    </ArtboardShell>
  );
}
