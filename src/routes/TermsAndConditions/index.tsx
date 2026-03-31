import { createFileRoute } from '@tanstack/react-router'
import "../../index.css";
import "../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-Regular.ttf";
import "../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-SemiBold.ttf";
import { CircleAlert, Copyright, Eye, FileText, Gavel, Lock } from 'lucide-react';
import { FormattedMessage, useIntl } from 'react-intl';
import { useLocale } from '@/i18n/intlProviderWrapper';

export const Route = createFileRoute('/TermsAndConditions/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  const intl = useIntl();
  return (
  <div className='px-6 py-6 bg-[rgba(249,250,251)] min-h-screen' style={{fontFamily:"IBMPlexSansArabic"}}>
    <div className='flex flex-col'>
      <h1 className='lg:text-2xl md:text-xl text-[18px] text-[rgba(3,31,51,1)]' 
      style={{fontFamily:"IBMPlexSansArabicSemiBold"}}
      >
        <FormattedMessage id='TermsAndConditions'/>
      </h1>
      <h4 className='lg:text-[16px] text-[14px] text-[rgba(74,85,101,1)]'><FormattedMessage id='LastUpdated'/></h4>
    </div>
    <div className='px-7 flex flex-col gap-y-10 py-9 mt-5 border-t-[0.8px] rounded-[10px] border-[rgba(229,231,235,1)] shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0_rgba(0,0,0,0.1)]'>
      <section className='flex flex-col gap-y-5'>
        <div className='flex items-center gap-x-3'>
          <span className='bg-[rgb(0,207,138,0.1)] p-2 rounded-[10px] text-[rgba(0,207,138,1)]'><FileText className='max-md:h-5 max-md:w-5'/></span>
          <h2 className='md:text-xl text-[18px] text-[rgba(3,31,51,1)]' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}><FormattedMessage id='Introduction'/></h2>
        </div>
        <p className='lg:text-[16px] text-[14px] text-[rgba(74,85,101,1)] '>
         <FormattedMessage id='WelcomeTX'/>
        </p>
      </section>
      
      <section className='flex flex-col gap-y-5'>
        <div className='flex items-center gap-x-3'>
          <span className='p-2 bg-[rgb(3,31,51,0.05)] rounded-[10px] text-[rgba(3,31,51,1)]'><Gavel className='max-md:h-5 max-md:w-5'/></span>
          <h2 className='md:text-xl text-[18px] text-[rgba(3,31,51,1)]' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}><FormattedMessage id='TermsUse'/></h2>
        </div>
        <ul className='lg:text-[16px] text-[14px] text-[rgba(74,85,101,1)]'>
          <li>
            <FormattedMessage id='InformationAccurate'/>
          </li>
          <li>
            <FormattedMessage id='UnauthorizedPurposes'/>
          </li>
          <li>
            <FormattedMessage id='DataPassword'/>
          </li>
        </ul>
      </section>

      <section className='flex flex-col gap-y-5'>
        <div className='flex items-center gap-x-3'>
          <span className='p-2 bg-[rgb(3,31,51,0.05)] rounded-[10px] text-[rgba(3,31,51,1)]'><Copyright className='max-md:h-5 max-md:w-5'/></span>
          <h2 className='md:text-xl text-[18px] text-[rgba(3,31,51,1)]' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}><FormattedMessage id='IntellectualProperty'/></h2>
        </div>
        <p className='lg:text-[16px] text-[14px] text-[rgba(74,85,101,1)]'><FormattedMessage id='PlatformContents'/></p>
        
      </section>

      <section className='flex flex-col gap-y-5'>
        <div className='flex items-center gap-x-3'>
          <span className='p-2 bg-[rgb(3,31,51,0.05)] rounded-[10px] text-[rgba(3,31,51,1)]'><CircleAlert className='max-md:h-5 max-md:w-5'/></span>
          <h2 className='md:text-xl text-[18px] text-[rgba(3,31,51,1)]' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}><FormattedMessage id='LimitsResponsibility'/></h2>
          
        </div>
        <p className='lg:text-[16px] text-[14px] text-[rgba(74,85,101,1)]'>
          <FormattedMessage id='DirectIndirect'/>
        </p>
        
      </section>
    </div>
  </div>)
}
