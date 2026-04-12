import { Button } from '@/components/ui/button';
import { useLocale } from '@/i18n/intlProviderWrapper';
import { CircleCheck, CircleX, Clock, Edit, RefreshCw } from 'lucide-react';
import React from 'react'
import { FormattedMessage } from 'react-intl'

function SystemIntegrationMyappsDetails() {
  const { locale } = useLocale();
    const isRTL = locale === 'ar';
  return (
    <div className='flex flex-col pt-5 gap-3 bg-[rgba(249,250,251)] min-h-screen' style={{fontFamily:"IBMPlexSansArabic"}}>
      <section className="flex flex-col px-5 md:px-10 gap-3">
        <button className="flex gap-2 cursor-pointer text-[rgba(64,85,101,1) text-[16px]"><span>{isRTL?"<":"<"}</span><FormattedMessage id="ReturnCategories"/></button>
        <div className='flex flex-row justify-between items-center'>
          <div className='flex flex-col'>
            <h1 className="flex text-xl items-center gap-3 text-[rgba(3,31,51,1)] sm:text-2xl" 
              style={{fontFamily:"IBMPlexSansArabicSemiBold"}}
            >
              Oracle HR 
              <span className='py-0.5 px-2 border rounded-2xl text-[rgba(0,134,54,1)] text-[12px] 
              items-center border-[rgba(185,248,207)] bg-[rgba(220,252,231)]'>success</span>
            </h1>
            <h4 className='text-[14px]'><span className='text-[rgba(74,85,101,1)]'>Last sync:</span> 5 minutes ago</h4>

          </div>
          <div className='flex gap-2' style={{fontFamily:"IBMPlexSansArabicMedium"}}>
            <Button className='bg-white border border-[rgba(0,0,0,0.1)] text-[rgba(10,10,10,1)]'><Edit/>Link Edit</Button>
            <Button className='bg-white border border-[rgba(0,153,102,1)] text-[rgba(0,153,102,1)]'><RefreshCw/>Retry</Button>
            <Button className='bg-white border border-[rgba(231,0,11,1)] text-[rgba(231,0,11,1)]'><CircleX/>Cancel Link</Button>
          </div>

        </div>
        
      </section>

      <section className="bg-[rgba(255,255,255)] rounded-2xl pt-4 px-5 md:px-10 lg:px-16">
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
          <div className='Synchronization-Repeat flex flex-col border border-[rgba(229,231,235)] gap-10 p-6 rounded-[14px]'>
            <h5 className='flex items-center text-[14px] text-[rgba(106,114,130,1)] gap-3'><Clock className='w-4 h-4'/>Synchronization Repeat</h5>
            <h3 className='text-xl text-[rgba(16,24,40)]' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}>Daily at 2:00 AM</h3>
          </div>
          
          <div className='Last-Result flex flex-col border border-[rgba(229,231,235)] gap-10 p-6 rounded-[14px]'>
            <h5 className='text-[14px] text-[rgba(106,114,130,1)] gap-3'>Last result</h5>
            <h3 className='flex items-center gap-2 text-[14px] text-[rgba(0,130,54,1)]' style={{fontFamily:"IBMPlexSansArabicMedium"}}><CircleCheck className='w-4 h-4'/>Success</h3>
          </div>
          
          <div className='Open-Problems flex flex-col border border-[rgba(229,231,235)] gap-10 p-6 rounded-[14px]'>
            <h5 className='text-[14px] text-[rgba(106,114,130,1)] gap-3'>Open problems</h5>
            <h3 className='text-xl text-[rgba(16,24,40)]' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}>0</h3>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SystemIntegrationMyappsDetails