'use client'
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardFooter, CardTitle } from '@/components/ui/card';
import { useLocale } from '@/i18n/intlProviderWrapper';
import { CircleAlert, Copy, Edit, Eye, Plus, Trash2 } from 'lucide-react';
import React, { useState } from 'react'
import { FormattedMessage, useIntl } from 'react-intl';
import PainsModal, { type PainData } from '../modals/PainsModal';
import { Link } from '@tanstack/react-router';


function CustomerPains() {
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  const intl = useIntl();
  const [isPainOpen, setIsPainOpen]=useState<boolean>(false);
  const [isPainEditOpen, setIsPainEditOpen]=useState<boolean>(false);
  const handleAddPain = (PainData: PainData) => {
      console.log('New Pain:', PainData)
      // Add your API call here
    }
  return (
    <div className='px-10 pt-7 bg-[rgba(249,250,251)] min-h-screen' style={{fontFamily:"IBMPlexSansArabic"}}>
      <h5 className='text-[14px] md:text-[16px] lg:text-[18px]'>
        <Link to={'/CustomerTrips'} className='text-[rgba(113,113,130,1)] hover:text-[rgb(99,99,103)]'>
          <FormattedMessage id='customer.CustomerJourney2'/>
        </Link>{isRTL?" < ":" > "}<FormattedMessage id='customer.Pain'/></h5>
      
      <div className='my-5 bg-[rgba(255,255,255)] border border-[rgba(229,231,235)] px-2 md:px-6 py-6 rounded-[10px] flex items-start max-sm:flex-col max-sm:gap-y-5 sm:justify-between sm:items-center'>
        <div className='flex flex-col gap-y-2'>
          <h1 className='text-[14px] sm:text-[16px] md:text-xl lg:text-2xl flex gap-x-3' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}>
            <Link to={'/CustomerTrips'}>{isRTL?" < ":" < "}</Link> 
            <CircleAlert className='w-6 h-6 md:w-8 md:h-8 text-[rgba(0,207,138,1)]'/><FormattedMessage id='customer.Pain'/>
          </h1>
          <p className='rtl:mr-10 text-[rgba(74,85,101,1)] text-[12px] md:text-[14px] lg:text-[16px]'><FormattedMessage id='customer.Identifying'/></p>
        </div>

        <button onClick={()=>setIsPainOpen(true)} className={`p-2 flex ${isRTL ? 'flex-row-reverse':"flex-row"} 
        text-[12px] md:text-[14px] justify-between items-center xl:transition-all xl:duration-200
        hover:from-[rgb(27,134,98)] hover:to-[rgb(20,135,97)] hover:to-50% cursor-pointer
        px-4 rounded-xl text-white bg-linear-to-b from-[rgba(0,207,138)] to-[rgba(0,165,110)] to-50%`} style={{fontFamily:"IBMPlexSansArabicSemiBold"}}> 
          <FormattedMessage id='customer.AddPainPoint'/> <Plus className='w-4 h-4'/>
        </button>

      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'>
        
        <Card className='flex flex-col gap-y-5 overflow-hidden group relative
            border-[rgba(229,231,235)] rounded-xl bg-[rgba(255,255,255)] p-4 px-5 pt-10'>
          <CardTitle className='flex gap-x-5 items-center justify-between'>
            <div className='rounded-full p-2 text-white bg-linear-to-b from-[rgba(0,207,138)] to-[rgba(0,165,110)] to-50%'><CircleAlert className='w-6 h-6 md:w-8 md:h-8'/></div>
            <h4 className='text-[rgba(3,31,51,1)] text-[18px]' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}><FormattedMessage id='customer.DifficultySite'/></h4>
          </CardTitle>

          <CardDescription className='flex flex-col gap-5'>
            <div className='flex flex-col items-start'>
              <h5 className='bg-[rgba(255,226,226,1)] text-[rgba(193,0,7,1)] py-1 px-3 rounded-2xl' style={{fontFamily:"IBMPlexSansArabicMedium"}}><FormattedMessage id='customer.High'/></h5>
            </div>
            <div className='flex flex-col items-start'>
              <h4><FormattedMessage id='customer.Description'/>:</h4>
              <h5><FormattedMessage id='customer.CustomersDifficulty'/></h5>
            </div>
            <div className='flex flex-col items-start'>
              <h4 className='text-[rgba(106,114,130)]'><FormattedMessage id='customer.Interest'/>:</h4>
              <h5><FormattedMessage id='customer.HighAndLow'/></h5>
            </div>
          </CardDescription>

          <CardFooter className='border-t gap-2 border-[rgba(243,244,246)] mt-2 flex max-xl:flex-col py-4 px-2'>
            <Button className='w-full font-semibold xl:group-hover:w-auto xl:group-hover:min-w-50 text-[rgba(54,65,83,1)] 
            max-md:text-[12px] hover:text-white flex items-center justify-center  hover:bg-[rgba(0,207,138,1)] bg-[rgba(243,246,246)] p-3 rounded-xl xl:transition-all xl:duration-500 xl:ease-in-out' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}><Eye/><FormattedMessage id='customer.Offer'/></Button>
            <div className='flex gap-2 xl:opacity-0 xl:translate-x-4 xl:group-hover:opacity-100 xl:group-hover:translate-x-0 xl:transition-all xl:duration-200 xl:ease-in-out'>
              <Button onClick={()=>setIsPainEditOpen(true)} className='bg-[rgba(243,246,246)] text-[rgba(54,65,83,1)] hover:text-white p-3 rounded-xl'><Edit/></Button>
              <Button className='bg-[rgba(243,246,246)] text-[rgba(54,65,83,1)] hover:text-white p-3 rounded-xl'><Copy/></Button>
              <Button className='bg-[rgba(254,242,242)] hover:bg-[#9d030b] p-3 rounded-xl'><Trash2 className='text-[rgba(231,0,11,1)]'/></Button>    
            </div>
                  
          </CardFooter>
        </Card>
        
        
        <Card onClick={()=>setIsPainOpen(true)} className={`flex flex-col border-2 cursor-pointer xl:hover:bg-[rgba(238,255,238,0.41)] 
          xl:transition-all xl:duration-200 border-[rgb(0,207,138)] items-center justify-center py-5 min-h-[320px]`}>
          {/* Icon */}
          <div className=" rounded-full bg-[rgba(0,207,138,0.1)] p-4">
            <Plus className="h-6 w-6 text-[rgb(0,207,138)]" />
          </div>
          
          {/* Heading */}
          <h3 className="text-[24px] text-[rgb(0,207,138)] font-semibold text-center mb-2" style={{fontFamily:"IBMPlexSansArabicSemiBold"}}>
            <FormattedMessage id='customer.AddNewPainPoint'/>
          </h3>
          
        </Card>
      </div>
      <PainsModal confirm={<FormattedMessage id='customer.Add'/>} title={<FormattedMessage id='customer.AddNewPainPoint'/>} 
      miniTitle={isRTL?"قم بإضافة نقطة ألم جديدة":<FormattedMessage id='customer.AddNewPainPoint'/>} 
      open={isPainOpen} onClose={()=>setIsPainOpen(false)} onSubmit={handleAddPain}/>

      <PainsModal confirm={<FormattedMessage id='customer.SaveChanges'/>} title={<FormattedMessage id='customer.PainAdjustment'/>} 
      miniTitle={<FormattedMessage id='customer.UpdatePainInformation'/>} 
      open={isPainEditOpen} onClose={()=>setIsPainEditOpen(false)} onSubmit={handleAddPain}/>
    </div>
  )
}

export default CustomerPains