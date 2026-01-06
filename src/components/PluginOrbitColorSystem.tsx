import { useState, useRef, useEffect } from 'react';
import svgPaths from "../imports/svg-vemxirwc5t";
import clsx from "clsx";

// Helper functions for color manipulation
function hslToHex(h: number, s: number, l: number): string {
  l /= 100;
  const a = s * Math.min(l, 1 - l) / 100;
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return { h: 0, s: 0, l: 0 };
  
  let r = parseInt(result[1], 16) / 255;
  let g = parseInt(result[2], 16) / 255;
  let b = parseInt(result[3], 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

function generateColorScale(baseH: number, baseS: number, baseL: number) {
  const scales = [
    { name: '50', l: 97, s: baseS * 0.4 },
    { name: '100', l: 93, s: baseS * 0.5 },
    { name: '200', l: 86, s: baseS * 0.6 },
    { name: '300', l: 76, s: baseS * 0.7 },
    { name: '400', l: 65, s: baseS * 0.85 },
    { name: '500', l: 56, s: baseS * 0.95 },
    { name: '600', l: baseL, s: baseS, isBase: true },
    { name: '700', l: baseL - 9, s: baseS * 1.05 },
    { name: '800', l: baseL - 18, s: baseS * 0.95 },
    { name: '900', l: baseL - 25, s: baseS * 0.85 },
    { name: '950', l: baseL - 35, s: baseS * 0.75 },
  ];

  return scales.map(scale => ({
    name: scale.name,
    hex: hslToHex(baseH, Math.min(100, Math.max(0, scale.s)), Math.min(100, Math.max(0, scale.l))),
    hsl: `${baseH}, ${Math.round(Math.min(100, Math.max(0, scale.s)))}%, ${Math.round(Math.min(100, Math.max(0, scale.l)))}%`,
    isBase: scale.isBase || false
  }));
}

type SliderProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  gradient: string;
};

function Slider({ value, onChange, min = 0, max = 100, gradient }: SliderProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const updateValue = (clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const newValue = min + percent * (max - min);
    onChange(Math.round(newValue));
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    updateValue(e.clientX);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        updateValue(e.clientX);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div 
      ref={sliderRef}
      className="basis-0 grow min-h-px min-w-px relative rounded-[100px] shrink-0 cursor-pointer"
      style={{ background: gradient }}
      onMouseDown={handleMouseDown}
    >
      <div aria-hidden="true" className="absolute border border-[rgba(49,48,46,0.11)] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div 
          className="content-stretch flex items-center justify-center px-[44px] py-0 relative w-full pointer-events-none"
          style={{ paddingLeft: `${percentage}%`, paddingRight: `${100 - percentage}%` }}
        >
          <div className="relative rounded-[1000px] shrink-0 size-[8px] bg-white transition-transform" style={{ transform: isDragging ? 'scale(1.2)' : 'scale(1)' }}>
            <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-[-2px] pointer-events-none rounded-[1002px] shadow-[0px_2px_5px_0px_rgba(0,0,0,0.32)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

type ColorPickerProps = {
  color: string;
  onChange: (color: string) => void;
};

function ColorPicker({ color, onChange }: ColorPickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const textInputRef = useRef<HTMLInputElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(color);

  const handleColorPickerClick = () => {
    inputRef.current?.click();
  };

  const handleTextClick = () => {
    setIsEditing(true);
    setEditValue(color);
    setTimeout(() => textInputRef.current?.select(), 0);
  };

  const handleTextChange = (value: string) => {
    setEditValue(value);
  };

  const handleTextBlur = () => {
    const hex = editValue.startsWith('#') ? editValue : `#${editValue}`;
    if (/^#[0-9A-Fa-f]{6}$/.test(hex)) {
      onChange(hex);
    } else {
      setEditValue(color);
    }
    setIsEditing(false);
  };

  const handleTextKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleTextBlur();
    } else if (e.key === 'Escape') {
      setEditValue(color);
      setIsEditing(false);
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        type="color"
        value={color}
        onChange={(e) => onChange(e.target.value)}
        className="absolute opacity-0 pointer-events-none"
      />
      <div className="bg-[#f9f9f9] basis-0 grow h-[32px] min-h-px min-w-px relative rounded-[4px] shrink-0">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
            <div 
              className="rounded-[4px] shrink-0 size-[16px] border border-gray-300 cursor-pointer hover:opacity-80 transition-opacity"
              style={{ backgroundColor: color }}
              onClick={handleColorPickerClick}
            />
            {isEditing ? (
              <input
                ref={textInputRef}
                type="text"
                value={editValue}
                onChange={(e) => handleTextChange(e.target.value)}
                onBlur={handleTextBlur}
                onKeyDown={handleTextKeyDown}
                className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#868686] text-[12px] bg-transparent outline-none uppercase"
                maxLength={7}
              />
            ) : (
              <p 
                className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#868686] text-[12px] text-nowrap cursor-text hover:text-[#30302f] transition-colors"
                onClick={handleTextClick}
              >
                {color.toUpperCase()}
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default function PluginOrbitColorSystem() {
  const [baseColor, setBaseColor] = useState('#1f80f1');
  const [hsl, setHsl] = useState(hexToHsl('#1f80f1'));
  const [colorName, setColorName] = useState('Primary');
  const [displayMode, setDisplayMode] = useState<'HEX' | 'HSL'>('HEX');
  const [isCollectionOpen, setIsCollectionOpen] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState('+ Create New');

  const colorScale = generateColorScale(hsl.h, hsl.s, hsl.l);

  const updateHue = (h: number) => {
    const newHsl = { ...hsl, h };
    setHsl(newHsl);
    setBaseColor(hslToHex(newHsl.h, newHsl.s, newHsl.l));
  };

  const updateSaturation = (s: number) => {
    const newHsl = { ...hsl, s };
    setHsl(newHsl);
    setBaseColor(hslToHex(newHsl.h, newHsl.s, newHsl.l));
  };

  const updateLightness = (l: number) => {
    const newHsl = { ...hsl, l };
    setHsl(newHsl);
    setBaseColor(hslToHex(newHsl.h, newHsl.s, newHsl.l));
  };

  const handleColorChange = (color: string) => {
    setBaseColor(color);
    setHsl(hexToHsl(color));
  };

  const generateRandomColor = () => {
    const randomHex = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0').toUpperCase();
    handleColorChange(randomHex);
  };

  const hueGradient = "linear-gradient(90deg, rgb(255, 0, 0) 0%, rgb(255, 255, 0) 16.6%, rgb(0, 255, 0) 33.3%, rgb(0, 255, 255) 50%, rgb(0, 0, 255) 65%, rgb(158, 0, 255) 75%, rgb(255, 0, 167) 89.525%, rgb(255, 0, 0) 100%)";
  const saturationGradient = `linear-gradient(90deg, hsl(${hsl.h}, 0%, ${hsl.l}%), hsl(${hsl.h}, 100%, ${hsl.l}%))`;
  const lightnessGradient = `linear-gradient(90deg, hsl(${hsl.h}, ${hsl.s}%, 0%), hsl(${hsl.h}, ${hsl.s}%, 50%), hsl(${hsl.h}, ${hsl.s}%, 100%))`;

  const copyToClipboard = (text: string) => {
    // Fallback method for copying text
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
      document.execCommand('copy');
      textArea.remove();
      // Optional: Show a visual feedback
      console.log('Copied:', text);
    } catch (err) {
      console.error('Failed to copy text: ', err);
      textArea.remove();
    }
  };

  return (
    <div className="bg-[#f7f7f4] content-stretch flex flex-col gap-[4px] items-end overflow-clip p-[4px] relative rounded-[16px] size-full">
      {/* Header */}
      <div className="bg-white h-[56px] relative rounded-[12px] shrink-0 w-full">
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[15px] relative size-full">
            <div className="h-[18px] relative shrink-0 w-[66.254px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 66.2538 18">
                <g>
                  <path clipRule="evenodd" d={svgPaths.p3441e400} fill="#D97757" fillRule="evenodd" />
                  <path d={svgPaths.p2d98af40} fill="black" />
                  <path d={svgPaths.p32413c00} fill="black" />
                  <path d={svgPaths.p3d321e00} fill="black" />
                  <path d={svgPaths.pabdb880} fill="black" />
                  <path d={svgPaths.p259e1200} fill="black" />
                </g>
              </svg>
            </div>
            <div className="bg-gradient-to-r content-stretch flex from-[rgba(203,97,68,0.1)] h-[16px] items-center justify-center px-[8px] py-0 relative rounded-[1000px] shrink-0 to-[rgba(101,48,34,0)]">
              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#cb6144] text-[10px] text-nowrap">Color System</p>
            </div>
            <p className="basis-0 font-['Inter:Medium',sans-serif] font-medium grow leading-[normal] min-h-px min-w-px not-italic relative shrink-0 text-[#868686] text-[12px] text-right">by @murylorique</p>
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[rgba(49,48,46,0.11)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_5px_0px_rgba(0,0,0,0.02)]" />
      </div>

      {/* Main Content */}
      <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full">
        {/* Sidebar */}
        <div className="content-stretch flex flex-col gap-[4px] items-end relative shrink-0 w-[238px]">
          {/* Base Colors */}
          <div className="bg-white relative rounded-[12px] shrink-0 w-full">
            <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[4px] items-start justify-center p-[8px] relative w-full">
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#30302f] text-[12px] text-nowrap">Base Colors</p>
                <div className="content-stretch flex items-start relative shrink-0 w-full gap-[4px]">
                  <ColorPicker color={baseColor} onChange={handleColorChange} />
                  <button 
                    className="content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[32px] hover:bg-gray-100 transition-colors active:scale-95"
                    onClick={generateRandomColor}
                  >
                    <div className="overflow-clip relative shrink-0 size-[24px]">
                      <div className="absolute left-1/2 size-[20px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
                        <svg fill="none" preserveAspectRatio="none" viewBox="0 0 20 20" className="block size-full">
                          <path d={svgPaths.p32543780} fill="#868686" />
                        </svg>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
            <div aria-hidden="true" className="absolute border border-[rgba(49,48,46,0.11)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_5px_0px_rgba(0,0,0,0.02)]" />
          </div>

          {/* HSL Sliders */}
          <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
            {/* Hue Slider */}
            <div className="bg-white relative rounded-[12px] shrink-0 w-full">
              <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex gap-[16px] items-center justify-center p-[8px] relative w-full">
                  <div className="bg-[#f9f9f9] content-stretch flex font-['Inter:Medium',sans-serif] font-medium gap-[8px] h-[32px] items-center leading-[normal] not-italic p-[8px] relative rounded-[4px] shrink-0 text-[12px] text-nowrap">
                    <p className="relative shrink-0 text-[#868686]">H</p>
                    <p className="relative shrink-0 text-[#30302f]">{hsl.h}</p>
                  </div>
                  <Slider value={hsl.h} onChange={updateHue} min={0} max={360} gradient={hueGradient} />
                </div>
              </div>
              <div aria-hidden="true" className="absolute border border-[rgba(49,48,46,0.11)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_5px_0px_rgba(0,0,0,0.02)]" />
            </div>

            {/* Saturation Slider */}
            <div className="bg-white relative rounded-[12px] shrink-0 w-full">
              <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex gap-[16px] items-center justify-center p-[8px] relative w-full">
                  <div className="bg-[#f9f9f9] content-stretch flex font-['Inter:Medium',sans-serif] font-medium gap-[8px] h-[32px] items-center leading-[normal] not-italic p-[8px] relative rounded-[4px] shrink-0 text-[12px] text-nowrap">
                    <p className="relative shrink-0 text-[#868686]">S</p>
                    <p className="relative shrink-0 text-[#30302f]">{hsl.s}</p>
                  </div>
                  <Slider value={hsl.s} onChange={updateSaturation} min={0} max={100} gradient={saturationGradient} />
                </div>
              </div>
              <div aria-hidden="true" className="absolute border border-[rgba(49,48,46,0.11)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_5px_0px_rgba(0,0,0,0.02)]" />
            </div>

            {/* Lightness Slider */}
            <div className="bg-white relative rounded-[12px] shrink-0 w-full">
              <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex gap-[16px] items-center justify-center p-[8px] relative w-full">
                  <div className="bg-[#f9f9f9] content-stretch flex font-['Inter:Medium',sans-serif] font-medium gap-[8px] h-[32px] items-center leading-[normal] not-italic p-[8px] relative rounded-[4px] shrink-0 text-[12px] text-nowrap">
                    <p className="relative shrink-0 text-[#868686]">L</p>
                    <p className="relative shrink-0 text-[#30302f]">{hsl.l}</p>
                  </div>
                  <Slider value={hsl.l} onChange={updateLightness} min={0} max={100} gradient={lightnessGradient} />
                </div>
              </div>
              <div aria-hidden="true" className="absolute border border-[rgba(49,48,46,0.11)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_5px_0px_rgba(0,0,0,0.02)]" />
            </div>
          </div>

          {/* Name Input */}
          <div className="bg-white relative rounded-[12px] shrink-0 w-full">
            <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[8px] items-start justify-center p-[8px] relative w-full">
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#30302f] text-[12px] text-nowrap">Name</p>
                <div className="content-stretch flex items-start relative shrink-0 w-full gap-[4px]">
                  <div className="basis-0 bg-[#f9f9f9] grow h-[32px] min-h-px min-w-px relative rounded-[4px] shrink-0">
                    <div className="flex flex-row items-center size-full">
                      <input
                        type="text"
                        value={colorName}
                        onChange={(e) => setColorName(e.target.value)}
                        className="content-stretch flex font-['Inter:Medium',sans-serif] font-medium items-center leading-[normal] not-italic p-[8px] relative size-full text-[#30302f] text-[12px] bg-transparent outline-none"
                        placeholder="Color name"
                      />
                    </div>
                  </div>
                  <button className="content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[32px] hover:bg-gray-100 transition-colors">
                    <div className="overflow-clip relative shrink-0 size-[24px]">
                      <div className="absolute left-1/2 size-[20px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
                        <svg fill="none" preserveAspectRatio="none" viewBox="0 0 20 20" className="block size-full">
                          <path d={svgPaths.p22ff09f0} fill="#868686" />
                        </svg>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
            <div aria-hidden="true" className="absolute border border-[rgba(49,48,46,0.11)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_5px_0px_rgba(0,0,0,0.02)]" />
          </div>

          {/* Collection */}
          <div className="bg-white relative rounded-[12px] shrink-0 w-full">
            <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex flex-col gap-[8px] items-start justify-center p-[8px] relative w-full">
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#30302f] text-[12px] text-nowrap">Collection</p>
                <button 
                  className="bg-[#f9f9f9] h-[32px] relative rounded-[4px] shrink-0 w-full hover:bg-gray-200 transition-colors"
                  onClick={() => setIsCollectionOpen(!isCollectionOpen)}
                >
                  <div className="flex flex-row items-center size-full">
                    <div className="content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
                      <p className="basis-0 font-['Inter:Medium',sans-serif] font-medium grow leading-[normal] min-h-px min-w-px not-italic relative shrink-0 text-[#868686] text-[12px]">{selectedCollection}</p>
                      <div className="relative shrink-0 size-[20px]">
                        <svg fill="none" preserveAspectRatio="none" viewBox="0 0 20 20" className="block size-full">
                          <path d={svgPaths.p3c55300} fill="#868686" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </div>
            <div aria-hidden="true" className="absolute border border-[rgba(49,48,46,0.11)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_5px_0px_rgba(0,0,0,0.02)]" />
          </div>

          {/* Create Variables Button */}
          <button className="bg-[#30302f] h-[40px] relative rounded-[12px] shrink-0 w-full hover:bg-[#454544] active:scale-[0.98] transition-all">
            <div className="flex flex-row items-center justify-center size-full">
              <div className="content-stretch flex items-center justify-center p-[8px] relative size-full">
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[12px] text-nowrap text-white">Create variables</p>
              </div>
            </div>
          </button>
        </div>

        {/* Color List */}
        <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[240px]">
          {/* Toggle HEX/HSL */}
          <div className="bg-white relative rounded-[12px] shrink-0 w-full">
            <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex gap-[4px] items-center justify-center p-[4px] relative w-full">
                <button
                  onClick={() => setDisplayMode('HEX')}
                  className={clsx(
                    "basis-0 grow h-[32px] min-h-px min-w-px relative rounded-[8px] shrink-0 transition-colors",
                    displayMode === 'HEX' ? 'bg-[#f9f9f9]' : ''
                  )}
                >
                  <div className="flex flex-row items-center justify-center size-full">
                    <div className="content-stretch flex items-center justify-center p-[8px] relative size-full">
                      <p className={clsx(
                        "font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[12px] text-nowrap",
                        displayMode === 'HEX' ? 'text-[#30302f]' : 'text-[#868686]'
                      )}>HEX</p>
                    </div>
                  </div>
                </button>
                <button
                  onClick={() => setDisplayMode('HSL')}
                  className={clsx(
                    "basis-0 grow h-[32px] min-h-px min-w-px relative rounded-[8px] shrink-0 transition-colors",
                    displayMode === 'HSL' ? 'bg-[#f9f9f9]' : ''
                  )}
                >
                  <div className="flex flex-row items-center justify-center size-full">
                    <div className="content-stretch flex items-center justify-center p-[8px] relative size-full">
                      <p className={clsx(
                        "font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[12px] text-nowrap",
                        displayMode === 'HSL' ? 'text-[#30302f]' : 'text-[#868686]'
                      )}>HSL</p>
                    </div>
                  </div>
                </button>
              </div>
            </div>
            <div aria-hidden="true" className="absolute border border-[rgba(49,48,46,0.11)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_5px_0px_rgba(0,0,0,0.02)]" />
          </div>

          {/* Color Scale Items */}
          {colorScale.map((scale, index) => {
            const isLight = hexToHsl(scale.hex).l > 60;
            return (
              <div key={scale.name} className="bg-white relative rounded-[12px] shrink-0 w-full">
                <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
                  <button
                    onClick={() => copyToClipboard(scale.hex)}
                    className="content-stretch flex items-center justify-center p-[4px] relative w-full hover:opacity-90 transition-opacity"
                  >
                    <div 
                      className="basis-0 grow h-[40px] min-h-px min-w-px relative rounded-[8px] shrink-0"
                      style={{ backgroundColor: scale.hex }}
                    >
                      <div className="flex flex-row items-center size-full">
                        <div className={clsx(
                          "content-stretch flex font-['Inter:Medium',sans-serif] font-medium items-center justify-between leading-[normal] not-italic p-[8px] relative size-full text-[12px] text-nowrap",
                          isLight ? 'text-[#152d56]' : 'text-[#eef8ff]'
                        )}>
                          <p className="relative shrink-0">{scale.name}{scale.isBase ? ' •' : ''}</p>
                          <p className="relative shrink-0">{displayMode === 'HEX' ? scale.hex : scale.hsl}</p>
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
                <div aria-hidden="true" className="absolute border border-[rgba(49,48,46,0.11)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_5px_0px_rgba(0,0,0,0.02)]" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}