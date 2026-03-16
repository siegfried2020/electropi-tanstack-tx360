'use client'
import { Card, CardContent, CardDescription, CardFooter, CardTitle } from '@/components/ui/card';
import { useLocale } from '@/i18n/intlProviderWrapper';
import { Copy, Edit, Eye, Plus, Trash2, User } from 'lucide-react';
import React, { useState } from 'react'
import "../../../index.css";
import "../../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-Regular.ttf";
import "../../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-SemiBold.ttf";
import { FormattedMessage, useIntl } from 'react-intl'
import { Button } from '@/components/ui/button';
import PesonalitiesModal, { type PersonalityData } from '../modals/PesonalitiesModal';
import { Link } from '@tanstack/react-router';
function CustomerPersonalities() {
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  const intl = useIntl();
  const [isPersonalityOpen, setIsPersonalityOpen]=useState<boolean>(false);
  const [isPersonalityEditOpen, setIsPersonalityEditOpen]=useState<boolean>(false);
  const handleAddPersonlaty = (personalityData: PersonalityData) => {
      console.log('New Personality:', personalityData)
      // Add your API call here
    }
  return (
    <div className='px-10 pt-7 bg-[rgba(249,250,251)] min-h-screen' style={{fontFamily:"IBMPlexSansArabic"}}>
      <h5 className='text-[14px] md:text-[16px] lg:text-[18px]'>
        <Link to={'/CustomerTrips'} className='text-[rgba(113,113,130,1)] hover:text-[rgb(99,99,103)]'>
          <FormattedMessage id='customer.CustomerJourney2'/>
        </Link>{isRTL?" < ":" > "}<FormattedMessage id='customer.Personality'/>
      </h5>
      
      <div className='my-5 bg-[rgba(255,255,255)] border border-[rgba(229,231,235)] px-2  md:px-6 py-6 rounded-[10px] flex items-start max-sm:flex-col max-md:gap-y-5 justify-between sm:items-center'>
        <div className='flex flex-col gap-y-2'>
          <h1 className='text-[14px] sm:text-[16px] md:text-xl lg:text-2xl flex gap-x-3' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}>
            <Link to={'/CustomerTrips'}>{isRTL?" < ":" < "}</Link> 
            <User className='text-[rgb(0,207,138)] rtl:mr-2 w-9 h-9'/><FormattedMessage id='customer.Personality' />  
          </h1>
          <p className='rtl:mr-10 text-[rgba(74,85,101,1)] text-[12px] md:text-[14px] lg:text-[16px]'><FormattedMessage id='customer.Patterns'/></p>
        </div>

        <button onClick={()=>setIsPersonalityOpen(true)} className={`p-2 flex ${isRTL ? 'flex-row-reverse':"flex-row"} 
        text-[12px] md:text-[14px] justify-between items-center px-4 rounded-xl text-white xl:transition-all xl:duration-200
        hover:from-[rgb(27,134,98)] hover:to-[rgb(20,135,97)] hover:to-50% cursor-pointer bg-linear-to-b from-[rgba(0,207,138)] to-[rgba(0,165,110)] to-50%`} style={{fontFamily:"IBMPlexSansArabicSemiBold"}}>
          
          <FormattedMessage id='customer.PersonalAddition'/> <Plus className='w-4 h-4'/>
        </button>

      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'>
        
        <Card className='flex flex-col gap-y-5 overflow-hidden group relative
            border-[rgba(229,231,235)] rounded-xl bg-[rgba(255,255,255)] p-4 pt-10'>
          <CardTitle className='flex gap-x-2 items-center justify-start'>
            <div className='rounded-full p-2 text-white bg-linear-to-b from-[rgba(0,207,138)] to-[rgba(0,165,110)] to-50%'><User/></div>
            <h4 className='text-[rgba(3,31,51,1)] text-[18px]' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}><FormattedMessage id='customer.Name'/></h4>
          </CardTitle>

          <CardDescription className='flex flex-col gap-5'>
            <div className='flex gap-x-3'>
              <User/> <p className='text-[18px]'><FormattedMessage id='customer.Executive'/><span></span></p>
            </div>
            <div>
              <h4 className='text-[rgba(106,114,130)]'><FormattedMessage id='customer.Goal'/>:</h4>
              <h5 className='text-[rgba(106,114,130)]'><FormattedMessage id='customer.ImprovingOperation'/></h5>
            </div>
            <div>
              <h4 className='text-[rgba(106,114,130)]'><FormattedMessage id='customer.Challenges'/>:</h4>
              <h5 ><FormattedMessage id='customer.TimeConstraints'/></h5>
            </div>

          </CardDescription>

          <CardFooter className='border-t gap-2 border-[rgba(243,244,246)] mt-2 flex max-xl:flex-col p-4'>
            <Button className='w-full font-semibold xl:group-hover:w-auto xl:group-hover:min-w-[200px] 
            text-[rgba(54,65,83,1)] max-md:text-[12px] hover:text-white flex items-center justify-center 
            hover:bg-[rgba(0,207,138,1)] bg-[rgba(243,246,246)] p-3 rounded-xl xl:transition-all xl:duration-500 xl:ease-in-out' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}><Eye/><FormattedMessage id='customer.Offer'/></Button>
            <div className='flex gap-2 xl:opacity-0 xl:translate-x-4 xl:group-hover:opacity-100 xl:group-hover:translate-x-0 xl:transition-all xl:duration-200 xl:ease-in-out'>
              <Button onClick={()=>setIsPersonalityEditOpen(true)} className='bg-[rgba(243,246,246)] text-[rgba(54,65,83,1)] hover:text-white p-3 rounded-xl'><Edit/></Button>
              <Button className='bg-[rgba(243,246,246)] text-[rgba(54,65,83,1)] hover:text-white p-3 rounded-xl'><Copy/></Button>
              <Button className='bg-[rgba(254,242,242)] hover:bg-[#9d030b] p-3 rounded-xl'><Trash2 className='text-[rgba(231,0,11,1)]'/></Button>    
            </div>
                  
          </CardFooter>
        </Card>
        
        
        <Card onClick={()=>setIsPersonalityOpen(true)} className={`flex flex-col border-2 cursor-pointer xl:hover:bg-[rgba(238,255,238,0.41)] xl:transition-all xl:duration-200 border-[rgb(0,207,138)] items-center justify-center py-5 min-h-[320px]`}>
          {/* Icon */}
          <div className=" rounded-full bg-[rgba(0,207,138,0.1)] p-4">
            <Plus className="h-6 w-6 text-[rgb(0,207,138)]" />
          </div>
          
          {/* Heading */}
          <h3 className="text-[24px] text-[rgb(0,207,138)] font-semibold text-center mb-2">
            <FormattedMessage id='customer.PersonalAdditionNew'/>
          </h3>
          
        </Card>
      </div>
      <PesonalitiesModal confirm={<FormattedMessage id='customer.Add'/>} title={<FormattedMessage id='customer.PersonalAdditionNew'/>} 
      miniTitle={<FormattedMessage id='customer.miniAddTitle'/>}  open={isPersonalityOpen} onClose={()=>setIsPersonalityOpen(false)} onSubmit={handleAddPersonlaty} />

      <PesonalitiesModal confirm={<FormattedMessage id='customer.SaveChanges'/>} title={<FormattedMessage id='customer.PersonalityModification'/>} 
      miniTitle={<FormattedMessage id='customer.miniEditTitle'/>} open={isPersonalityEditOpen} onClose={()=>setIsPersonalityEditOpen(false)} onSubmit={handleAddPersonlaty} />
    
    </div>
  )
}

export default CustomerPersonalities