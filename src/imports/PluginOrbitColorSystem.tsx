import svgPaths from "./svg-vemxirwc5t";
import clsx from "clsx";

function BackgroundImage6({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex flex-row items-center justify-center size-full">
      <div className="content-stretch flex items-center justify-center p-[8px] relative size-full">{children}</div>
    </div>
  );
}

function BackgroundImage5({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex flex-row items-center size-full">
      <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">{children}</div>
    </div>
  );
}

function BackgroundImage4({ children }: React.PropsWithChildren<{}>) {
  return (
    <svg fill="none" preserveAspectRatio="none" viewBox="0 0 20 20" className="block size-full">
      <g id="Icon Frame">{children}</g>
    </svg>
  );
}

function BackgroundImage3({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">{children}</div>
      <div aria-hidden="true" className="absolute border border-[rgba(49,48,46,0.11)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_5px_0px_rgba(0,0,0,0.02)]" />
    </div>
  );
}

function BackgroundImage2({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">{children}</div>
      <div aria-hidden="true" className="absolute border border-[rgba(49,48,46,0.11)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_5px_0px_rgba(0,0,0,0.02)]" />
    </div>
  );
}

function ColorListItemBackgroundImage({ children }: React.PropsWithChildren<{}>) {
  return (
    <BackgroundImage2>
      <div className="content-stretch flex items-center justify-center p-[4px] relative w-full">{children}</div>
    </BackgroundImage2>
  );
}

function BackgroundImage1({ children }: React.PropsWithChildren<{}>) {
  return (
    <BackgroundImage3>
      <div className="content-stretch flex flex-col gap-[8px] items-start justify-center p-[8px] relative w-full">{children}</div>
    </BackgroundImage3>
  );
}

function HslRowBackgroundImage({ children }: React.PropsWithChildren<{}>) {
  return (
    <BackgroundImage2>
      <div className="content-stretch flex gap-[16px] items-center justify-center p-[8px] relative w-full">{children}</div>
    </BackgroundImage2>
  );
}

function IconFrameBackgroundImage({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="absolute left-1/2 size-[20px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
      <BackgroundImage4>{children}</BackgroundImage4>
    </div>
  );
}
type ColorListValueBackgroundImage1Props = {
  text: string;
  text1: string;
  additionalClassNames?: string;
};

function ColorListValueBackgroundImage1({ text, text1, additionalClassNames = "" }: ColorListValueBackgroundImage1Props) {
  return (
    <div className={clsx("basis-0 grow h-[40px] min-h-px min-w-px relative rounded-[8px] shrink-0", additionalClassNames)}>
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex font-['Inter:Medium',sans-serif] font-medium items-center justify-between leading-[normal] not-italic p-[8px] relative size-full text-[#eef8ff] text-[12px] text-nowrap">
          <p className="relative shrink-0">{text}</p>
          <p className="relative shrink-0">{text1}</p>
        </div>
      </div>
    </div>
  );
}
type ColorListValueBackgroundImageProps = {
  text: string;
  text1: string;
  additionalClassNames?: string;
};

function ColorListValueBackgroundImage({ text, text1, additionalClassNames = "" }: ColorListValueBackgroundImageProps) {
  return (
    <div className={clsx("basis-0 grow h-[40px] min-h-px min-w-px relative rounded-[8px] shrink-0", additionalClassNames)}>
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex font-['Inter:Medium',sans-serif] font-medium items-center justify-between leading-[normal] not-italic p-[8px] relative size-full text-[#152d56] text-[12px] text-nowrap">
          <p className="relative shrink-0">{text}</p>
          <p className="relative shrink-0">{text1}</p>
        </div>
      </div>
    </div>
  );
}
type BackgroundImageAndTextProps = {
  text: string;
  additionalClassNames?: string;
};

function BackgroundImageAndText({ text, additionalClassNames = "" }: BackgroundImageAndTextProps) {
  return (
    <div className={clsx("content-stretch flex items-center p-[8px] relative size-full", additionalClassNames)}>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#868686] text-[12px] text-nowrap">{text}</p>
    </div>
  );
}

function BackgroundImage() {
  return (
    <div className="flex flex-row items-center justify-center size-full">
      <div className="content-stretch flex items-center justify-center px-[44px] py-0 relative w-full">
        <div className="relative rounded-[1000px] shrink-0 size-[8px]">
          <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-[-2px] pointer-events-none rounded-[1002px] shadow-[0px_2px_5px_0px_rgba(0,0,0,0.32)]" />
        </div>
      </div>
    </div>
  );
}
type HslValueBackgroundImageProps = {
  text: string;
  text1: string;
};

function HslValueBackgroundImage({ text, text1 }: HslValueBackgroundImageProps) {
  return (
    <div className="bg-[#f9f9f9] content-stretch flex font-['Inter:Medium',sans-serif] font-medium gap-[8px] h-[32px] items-center leading-[normal] not-italic p-[8px] relative rounded-[4px] shrink-0 text-[12px] text-nowrap">
      <p className="relative shrink-0 text-[#868686]">{text}</p>
      <p className="relative shrink-0 text-[#30302f]">{text1}</p>
    </div>
  );
}

export default function PluginOrbitColorSystem() {
  return (
    <div className="bg-[#f7f7f4] content-stretch flex flex-col gap-[4px] items-end overflow-clip p-[4px] relative rounded-[16px] size-full" data-name="Plugin Orbit Color System">
      <div className="bg-white h-[56px] relative rounded-[12px] shrink-0 w-full" data-name="Header">
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[15px] relative size-full">
            <div className="h-[18px] relative shrink-0 w-[66.254px]" data-name="logo">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 66.2538 18">
                <g id="logo">
                  <path clipRule="evenodd" d={svgPaths.p3441e400} fill="#D97757" fillRule="evenodd" />
                  <path d={svgPaths.p2d98af40} fill="var(--fill-0, black)" />
                  <path d={svgPaths.p32413c00} fill="var(--fill-0, black)" />
                  <path d={svgPaths.p3d321e00} fill="var(--fill-0, black)" />
                  <path d={svgPaths.pabdb880} fill="var(--fill-0, black)" />
                  <path d={svgPaths.p259e1200} fill="var(--fill-0, black)" />
                </g>
              </svg>
            </div>
            <div className="bg-gradient-to-r content-stretch flex from-[rgba(203,97,68,0.1)] h-[16px] items-center justify-center px-[8px] py-0 relative rounded-[1000px] shrink-0 to-[rgba(101,48,34,0)]" data-name="Subtitle">
              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#cb6144] text-[10px] text-nowrap">Color System</p>
            </div>
            <p className="basis-0 font-['Inter:Medium',sans-serif] font-medium grow leading-[normal] min-h-px min-w-px not-italic relative shrink-0 text-[#868686] text-[12px] text-right">by @murylorique</p>
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[rgba(49,48,46,0.11)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_5px_0px_rgba(0,0,0,0.02)]" />
      </div>
      <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Main Content">
        <div className="content-stretch flex flex-col gap-[4px] items-end relative shrink-0 w-[238px]" data-name="Sidebar">
          <BackgroundImage3>
            <div className="content-stretch flex flex-col gap-[4px] items-start justify-center p-[8px] relative w-full">
              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#30302f] text-[12px] text-nowrap">Base Colors</p>
              <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Color Picker">
                <div className="basis-0 bg-[#f9f9f9] grow h-[32px] min-h-px min-w-px relative rounded-[4px] shrink-0" data-name="Color Value">
                  <BackgroundImage5>
                    <div className="bg-[#1f80f1] rounded-[4px] shrink-0 size-[16px]" data-name="Color Swatch" />
                    <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#868686] text-[12px] text-nowrap">#A4D65E</p>
                  </BackgroundImage5>
                </div>
                <div className="content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[32px]" data-name="Color Actions">
                  <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Action Button">
                    <IconFrameBackgroundImage>
                      <path d={svgPaths.p32543780} fill="var(--fill-0, #868686)" id="Vector" />
                    </IconFrameBackgroundImage>
                  </div>
                </div>
              </div>
            </div>
          </BackgroundImage3>
          <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="HSL Section">
            <HslRowBackgroundImage>
              <HslValueBackgroundImage text="H" text1="208" />
              <div className="basis-0 grow min-h-px min-w-px relative rounded-[100px] shrink-0" data-name="Slider" style={{ backgroundImage: "linear-gradient(90deg, rgb(255, 0, 0) 0%, rgb(255, 255, 0) 16.6%, rgb(0, 255, 0) 33.3%, rgb(0, 255, 255) 50%, rgb(0, 0, 255) 65%, rgb(158, 0, 255) 75%, rgb(255, 0, 167) 89.525%, rgb(255, 0, 0) 100%)" }}>
                <div aria-hidden="true" className="absolute border border-[rgba(49,48,46,0.11)] border-solid inset-0 pointer-events-none rounded-[100px]" />
                <BackgroundImage />
              </div>
            </HslRowBackgroundImage>
            <HslRowBackgroundImage>
              <HslValueBackgroundImage text="S" text1="208" />
              <div className="basis-0 bg-gradient-to-r from-[#707c89] grow min-h-px min-w-px relative rounded-[100px] shrink-0 to-[#1f80f1]" data-name="Slider">
                <div aria-hidden="true" className="absolute border border-[rgba(49,48,46,0.11)] border-solid inset-0 pointer-events-none rounded-[100px]" />
                <BackgroundImage />
              </div>
            </HslRowBackgroundImage>
            <HslRowBackgroundImage>
              <HslValueBackgroundImage text="L" text1="208" />
              <div className="basis-0 bg-gradient-to-r from-[#1d2023] grow min-h-px min-w-px relative rounded-[100px] shrink-0 to-[#ffffff] via-50% via-[#1f80f1]" data-name="Slider">
                <div aria-hidden="true" className="absolute border border-[rgba(49,48,46,0.11)] border-solid inset-0 pointer-events-none rounded-[100px]" />
                <BackgroundImage />
              </div>
            </HslRowBackgroundImage>
          </div>
          <BackgroundImage1>
            <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#30302f] text-[12px] text-nowrap">Name</p>
            <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Name Input">
              <div className="basis-0 bg-[#f9f9f9] grow h-[32px] min-h-px min-w-px relative rounded-[4px] shrink-0" data-name="Name Value">
                <div className="flex flex-row items-center size-full">
                  <BackgroundImageAndText text="Primary" />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[32px]" data-name="Name Actions">
                <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Action Button">
                  <IconFrameBackgroundImage>
                    <path d={svgPaths.p22ff09f0} fill="var(--fill-0, #868686)" id="Vector" />
                  </IconFrameBackgroundImage>
                </div>
              </div>
            </div>
          </BackgroundImage1>
          <BackgroundImage1>
            <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#30302f] text-[12px] text-nowrap">Collection</p>
            <div className="bg-[#f9f9f9] h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Collection Input">
              <BackgroundImage5>
                <p className="basis-0 font-['Inter:Medium',sans-serif] font-medium grow leading-[normal] min-h-px min-w-px not-italic relative shrink-0 text-[#868686] text-[12px]">+ Create New</p>
                <div className="relative shrink-0 size-[20px]" data-name="Icon Frame">
                  <BackgroundImage4>
                    <path d={svgPaths.p3c55300} fill="var(--fill-0, #868686)" id="Vector" />
                  </BackgroundImage4>
                </div>
              </BackgroundImage5>
            </div>
          </BackgroundImage1>
          <div className="bg-[#30302f] h-[40px] relative rounded-[12px] shrink-0 w-full" data-name="Name Value">
            <BackgroundImage6>
              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[12px] text-nowrap text-white">Create variables</p>
            </BackgroundImage6>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[240px]" data-name="Color List">
          <BackgroundImage2>
            <div className="content-stretch flex gap-[4px] items-center justify-center p-[4px] relative w-full">
              <div className="basis-0 bg-[#f9f9f9] grow h-[32px] min-h-px min-w-px relative rounded-[8px] shrink-0" data-name="Color List Tab">
                <BackgroundImage6>
                  <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#30302f] text-[12px] text-nowrap">HEX</p>
                </BackgroundImage6>
              </div>
              <div className="basis-0 grow h-[32px] min-h-px min-w-px relative rounded-[8px] shrink-0" data-name="Color List Tab">
                <div className="flex flex-row items-center justify-center size-full">
                  <BackgroundImageAndText text="HSL" additionalClassNames="justify-center" />
                </div>
              </div>
            </div>
          </BackgroundImage2>
          <ColorListItemBackgroundImage>
            <ColorListValueBackgroundImage text="50" text1="#EEF8FF" additionalClassNames="bg-[#eef8ff]" />
          </ColorListItemBackgroundImage>
          <ColorListItemBackgroundImage>
            <ColorListValueBackgroundImage text="100" text1="#DAEFFF" additionalClassNames="bg-[#daefff]" />
          </ColorListItemBackgroundImage>
          <ColorListItemBackgroundImage>
            <ColorListValueBackgroundImage text="200" text1="#BDE5FF" additionalClassNames="bg-[#bde5ff]" />
          </ColorListItemBackgroundImage>
          <ColorListItemBackgroundImage>
            <ColorListValueBackgroundImage text="300" text1="#90D5FF" additionalClassNames="bg-[#90d5ff]" />
          </ColorListItemBackgroundImage>
          <ColorListItemBackgroundImage>
            <ColorListValueBackgroundImage text="400" text1="#5BBCFF" additionalClassNames="bg-[#5bbcff]" />
          </ColorListItemBackgroundImage>
          <ColorListItemBackgroundImage>
            <ColorListValueBackgroundImage1 text="500" text1="#3AA0FC" additionalClassNames="bg-[#3aa0fc]" />
          </ColorListItemBackgroundImage>
          <ColorListItemBackgroundImage>
            <ColorListValueBackgroundImage1 text="600 •" text1="#1F80F1" additionalClassNames="bg-[#1f80f1]" />
          </ColorListItemBackgroundImage>
          <ColorListItemBackgroundImage>
            <ColorListValueBackgroundImage1 text="700" text1="#1768DE" additionalClassNames="bg-[#1768de]" />
          </ColorListItemBackgroundImage>
          <ColorListItemBackgroundImage>
            <ColorListValueBackgroundImage1 text="800" text1="#1955B4" additionalClassNames="bg-[#1955b4]" />
          </ColorListItemBackgroundImage>
          <ColorListItemBackgroundImage>
            <ColorListValueBackgroundImage1 text="900" text1="#1B498D" additionalClassNames="bg-[#1b498d]" />
          </ColorListItemBackgroundImage>
          <ColorListItemBackgroundImage>
            <ColorListValueBackgroundImage1 text="950" text1="#152D56" additionalClassNames="bg-[#152d56]" />
          </ColorListItemBackgroundImage>
        </div>
      </div>
    </div>
  );
}