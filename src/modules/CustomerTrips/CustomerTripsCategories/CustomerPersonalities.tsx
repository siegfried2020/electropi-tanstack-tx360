import { useLocale } from '@/i18n/intlProviderWrapper';
import React from 'react'
import { FormattedMessage, useIntl } from 'react-intl'

function CustomerPersonalities() {
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  const intl = useIntl();
  return (
    <div>
      <h5><FormattedMessage id='customer.CustomerJourney'/><FormattedMessage id='customer.CustomerJourney2'/></h5>
      
      <div className='my-5 bg-[rgba(255,255,255)] border border-[rgba(229,231,235)] px-6 py-6 rounded-[10px]'>
        <h1 className='text-[16px] md:text-xl lg:text-2xl'><FormattedMessage id='customer.CustomerJourney2'/></h1>
        <h3 className={`${isRTL ? "text-left":"text-right"} text-[rgba(74,85,101)] text-[12px] md:text-[16px]`}><FormattedMessage id='customer.FirstTrip'/></h3>
      </div>
    </div>
  )
}

export default CustomerPersonalities