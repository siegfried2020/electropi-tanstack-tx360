import { useLocale } from '@/i18n/intlProviderWrapper';
import React from 'react'
import { FormattedMessage } from 'react-intl'

function SystemIntegrationMyappsDetails() {
  const { locale } = useLocale();
    const isRTL = locale === 'ar';
  return (
    <div className='flex flex-col pt-5 gap-3 bg-[rgba(249,250,251)] min-h-screen' style={{fontFamily:"IBMPlexSansArabic"}}>
       <section className="flex flex-col px-5 md:px-10 gap-3">
        <button className="flex gap-2 cursor-pointer text-[rgba(64,85,101,1) text-[16px]"><span>{isRTL?"<":"<"}</span><FormattedMessage id="ReturnCategories"/></button>
        <h1 className="text-xl text-[rgba(3,31,51,1)] sm:text-2xl" style={{fontFamily:"IBMPlexSansArabicSemiBold"}}><FormattedMessage id="MyApps"/></h1>
        <h4 className="text-[rgba(118,118,118,1)] text-[18px]"><FormattedMessage id="Monitor"/></h4>
      </section>
    </div>
  )
}

export default SystemIntegrationMyappsDetails