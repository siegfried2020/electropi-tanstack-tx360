import { createFileRoute } from '@tanstack/react-router'
import "../../index.css";
import "../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-Regular.ttf";
import "../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-SemiBold.ttf";
import "../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-Medium.ttf";
import { FormattedMessage, useIntl } from 'react-intl';
import { useLocale } from '@/i18n/intlProviderWrapper';
import { useRef, useState } from "react";
import { Globe, RefreshCw, Sun, Type, Upload } from "lucide-react";
import { Toggle } from '@/components/Toggle';

const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/svg+xml"];
const MAX_SIZE_MB = 2;

interface LogoUploadProps {
  onFileSelect?: (file: File) => void;
}
export const Route = createFileRoute('/Settings/')({
  component: RouteComponent,
})

function RouteComponent({ onFileSelect }: LogoUploadProps) {
  
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  const intl = useIntl();
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFile = (file: File) => {
    setError(null);

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError(`${isRTL?"الصيغة غير مدعومة. استخدم PNG أو JPG أو SVG.":"The format is not supported. Use PNG, JPG, or SVG."}`);
      return;
    }

    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`${isRTL?`الحجم الأقصى هو ${MAX_SIZE_MB} ميجابايت.`:`The maximum size is ${MAX_SIZE_MB} megabytes.`}`);
      return;
    }

    const url = URL.createObjectURL(file);
    setPreview(url);
    onFileSelect?.(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    // Reset so the same file can be re-selected
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };
  return (
  <div className='p-4 md:px-16 flex flex-col gap-5 bg-[rgba(249,250,251)] min-h-screen' style={{fontFamily:"IBMPlexSansArabic"}}>
    <section className='flex flex-col'>
      <h1 className='lg:text-2xl md:text-xl text-[18px] text-[rgba(3,31,51,1)]' 
      style={{fontFamily:"IBMPlexSansArabicSemiBold"}}
      >
        General settings
      </h1>
    </section>

    <section className='flex flex-col gap-2 border-[0.8px] border-[rgba(0,0,0,0.1)] bg-[rgba(255,255,255)] rounded-xl p-4'>
      <div>
        <h5>entity identity</h5>
        <h6>Customize the logo and the entity's link that appears at the top of the page.</h6>
        <p>entity logo</p>
      </div>
      
      <div className='flex flex-row justify-start items-center gap-5 '>
        <div className='bg-[rgba(249,250,251,1)] flex justify-center items-center px- h-24 w-24 rounded-[10px] border-[1.6px] border-[rgba(209,213,220)]'>
          {preview ? (
            <img
            src={preview}
            alt="Logo preview"
            className="h-full w-full rounded-md object-contain p-1"
            />
          ) : (
            <span className="text-xs text-[rgba(153,161,175,1)]">There is no logo</span>
          )}
        </div>
        <div onDrop={handleDrop} onDragOver={(e) => e.preventDefault()} className='flex flex-col gap-3'>
          <button type="button" onClick={() => inputRef.current?.click()} 
            className='cursor-pointer hover:bg-[rgb(211,211,211)] duration-500 flex gap-2 
            border-[0.8px] bg-[rgba(255,255,255,1)] rounded-xl p-2 border-[rgba(0,0,0,0.1)]' 
            style={{fontFamily:"IBMPlexSansArabicMedium"}}
          >
            <Upload className='w-4 h-4'/>Raising a new slogan
          </button>
          <h4 className='text-[12px] text-[rgba(106,114,130,1)]'>{isRTL?`الصيغ المدعومة: PNG، JPG، SVG. الحجم الأقصى: ${MAX_SIZE_MB} ميجابايت.`:`Supported formats: PNG, JPG, SVG. Maximum size: ${MAX_SIZE_MB} megabytes.`}</h4>
          {error && <p className="text-xs text-red-500">{error}</p>}

          {/* Hidden file input */}
          <input
            ref={inputRef}
            type="file"
            accept=".png,.jpg,.jpeg,.svg"
            className="hidden"
            onChange={handleChange}
          />
        </div>

      </div>

      <div className='flex flex-col gap-2'>
        <h4 className='' style={{fontFamily:"IBMPlexSansArabicMedium"}}>Link to the entity</h4>
        <div className='flex flex-row gap-2'>
          <div className='flex w-full p-2 bg-[rgba(243,243,245,1)] border-[0.8px] items-center rounded-xl'>
            <input type="text" className='w-full p-1 outline-0' placeholder='https://example.com' />
            <Globe className='w-4 h-4 text-[rgba(153,161,175)]'/>
          </div>
          <button className='bg-[rgba(3,2,19,1)] text-[rgba(255,255,255)] rounded-xl p-2 px-4 cursor-pointer duration-500 hover:text-[rgb(151,151,151)]'>save</button>
        </div>
        <h6 className='text-[12px] text-[rgba(106,114,130)]'>The user will be directed to this link when clicking on the organization's logo.</h6>
      </div>
    </section>

    <section className='flex flex-col gap-2 border-[0.8px] border-[rgba(0,0,0,0.1)] bg-[rgba(255,255,255)] rounded-xl p-4'>
      <h3 className='text-[16px] text-[rgba(10,10,10,1)]' style={{fontFamily:"IBMPlexSansArabicMedium"}}>Appearance</h3>
      <h3 className='text-[rgba(113,113,113)]'>Customize the app's appearance</h3>
      <div className='flex flex-row justify-between items-center'>
        <p className='flex items-center gap-2' style={{fontFamily:"IBMPlexSansArabicMedium"}}><Sun className='w-4 h-4'/>الوضع الليلي (Dark Mode)</p>
        <Toggle onChange={(val) => console.log(val)}/>
      </div>
    </section>

    <section className='flex flex-col gap-4 border-[0.8px] border-[rgba(0,0,0,0.1)] items-start
    bg-[rgba(255,255,255)] rounded-xl p-4' style={{fontFamily:"IBMPlexSansArabicMedium"}}
    >
      <div className='flex flex-col gap-2 items-start'>
        <h4>Terminology modification</h4>
        <h5 className='text-[rgba(113,113,130,1)]' style={{fontFamily:"IBMPlexSansArabic"}}>Customize the names of the strategy and analysis departments to suit your organization.</h5>
        <button 
        className='flex flex-row gap-2 p-2 rounded-xl text-[14px] cursor-pointer hover:bg-[rgb(211,211,211)] duration-500
        items-center bg-[rgba(255,255,255,1)] border border-[rgba(0,0,0,0.1)]'
        >
          <RefreshCw className='w-4 h-4'/>Restore default
        </button>
      </div>
      
      <div className='grid grid-cols-2 w-full gap-5'>
        <div className='1st-col flex flex-col gap-3'>
          <h1 className='flex flex-row gap-2 text-[18px] items-center'><Type className='w-4 h-4'/>House of Strategy</h1>
          
          <div className='flex flex-col text-[14px] gap-1'>
            <label>Vision</label>
            <input type="text" className='outline-0 bg-[rgba(243,243,245)] py-2 
            px-3 text-[rgba(113,113,130)] rounded-[8px]' style={{fontFamily:"IBMPlexSansArabic"}} placeholder='Vision'/>
          </div>
          
          <div className='flex flex-col text-[14px] gap-1'>
            <label>Message</label>
            <input type="text" className='outline-0 bg-[rgba(243,243,245)] py-2 
            px-3 text-[rgba(113,113,130)] rounded-[8px]' style={{fontFamily:"IBMPlexSansArabic"}} placeholder='message'/>
          </div>
          
          <div className='flex flex-col text-[14px] gap-1'>
            <label>Core Values</label>
            <input type="text" className='outline-0 bg-[rgba(243,243,245)] py-2 
            px-3 text-[rgba(113,113,130)] rounded-[8px]' style={{fontFamily:"IBMPlexSansArabic"}} placeholder='Core Values'/>
          </div>
          
          <div className='flex flex-col text-[14px] gap-1'>
            <label>Strategic goals</label>
            <input type="text" className='outline-0 bg-[rgba(243,243,245)] py-2 
            px-3 text-[rgba(113,113,130)] rounded-[8px]' style={{fontFamily:"IBMPlexSansArabic"}} placeholder='Strategic goals'/>
          </div>
          
          <div className='flex flex-col text-[14px] gap-1'>
            <label>Roadmap</label>
            <input type="text" className='outline-0 bg-[rgba(243,243,245)] py-2 
            px-3 text-[rgba(113,113,130)] rounded-[8px]' style={{fontFamily:"IBMPlexSansArabic"}} placeholder='Roadmap'/>
          </div>
        </div>
        
        
        <div className='2nd-col flex flex-col gap-3'>
          <h1 className='flex flex-row gap-2 text-[18px] items-center' style={{fontFamily:"IBMPlexSansArabicMedium"}}><Type className='w-4 h-4'/>Strategic Analysis</h1>
          <div className='flex flex-col text-[14px] gap-1'>
            <label>Title of the strategic analysis</label>
            <input type="text" className='outline-0 bg-[rgba(243,243,245)] py-2 
            px-3 text-[rgba(113,113,130)] rounded-[8px]' style={{fontFamily:"IBMPlexSansArabic"}} placeholder='Title of the strategic analysis'/>
          </div>
          <div className='flex flex-col text-[14px] gap-1'>
            <label>SWOT analysis</label>
            <input type="text" className='outline-0 bg-[rgba(243,243,245)] py-2 
            px-3 text-[rgba(113,113,130)] rounded-[8px]' style={{fontFamily:"IBMPlexSansArabic"}} placeholder='SWOT analysis'/>
          </div>
          <div className='grid grid-cols-2 grid-rows-2 gap-3'>
            
            <div className='flex flex-col text-[14px] gap-1'>
              <label className='text-[rgba(0,166,62,1)]'>Strength points</label>
              <input type="text" className='outline-0 bg-[rgba(243,243,245)] py-2 
              px-3 text-[rgba(113,113,130)] rounded-[8px]' style={{fontFamily:"IBMPlexSansArabic"}} placeholder='Strengths'/>
            </div>
            
            <div className='flex flex-col text-[14px] gap-1'>
              <label className='text-[rgba(231,0,11,1)]'>Weakness points</label>
              <input type="text" className='outline-0 bg-[rgba(243,243,245)] py-2 
              px-3 text-[rgba(113,113,130)] rounded-[8px]' style={{fontFamily:"IBMPlexSansArabic"}} placeholder='Weaknesses'/>
            </div>
            
            <div className='flex flex-col text-[14px] gap-1'>
              <label className='text-[rgba(21,93,252,1)]'>Opportunities</label>
              <input type="text" className='outline-0 bg-[rgba(243,243,245)] py-2 
              px-3 text-[rgba(113,113,130)] rounded-[8px]' style={{fontFamily:"IBMPlexSansArabic"}} placeholder='Opportunities'/>
            </div>

            <div className='flex flex-col text-[14px] gap-1'>
              <label className='text-[rgba(245,73,0)]'>Threats</label>
              <input type="text" className='outline-0 bg-[rgba(243,243,245)] py-2 
              px-3 text-[rgba(113,113,130)] rounded-[8px]' style={{fontFamily:"IBMPlexSansArabic"}} placeholder='Threats'/>
            </div>
          </div>

        </div>
      </div>
    </section>

  </div>)
}
