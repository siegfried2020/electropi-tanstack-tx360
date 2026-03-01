'use client'
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardFooter, CardTitle } from '@/components/ui/card';
import { useLocale } from '@/i18n/intlProviderWrapper';
import {  Copy, Edit, Eye, Lightbulb, Minus, Plus, Target, Trash2, TrendingUp } from 'lucide-react';
import React, { useState } from 'react'
import { FormattedMessage, useIntl } from 'react-intl';
import VisionModal, { type VisionsData } from '../modals/VisionModal';
import { Link } from 'react-router-dom';

interface KeyList{
  id:number;
  condition:React.ReactElement;
  conditionTextColor:String;
  conditionBgColor:String;
  Description:React.ReactElement;
  ProposedProcedure:React.ReactElement;
  Source:React.ReactElement;
}


function CustomerVisions() {
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  const intl = useIntl();
  const [isVisionOpen, setIsVisionOpen]=useState<boolean>(false);
  const [isVisionEditOpen, setIsVisionEditOpen]=useState<boolean>(false);
  const handleAddVision = (VisionData: VisionsData) => {
    console.log('New Vision:', VisionData)
    // Add your API call here
    }
  const ideaList:KeyList[]=[
    {
      id:1,
      condition:<FormattedMessage id='customer.Preferences'/>,
      conditionTextColor:"text-[rgba(130,0,219,1)]",
      conditionBgColor:"bg-[rgba(243,232,255,1)]",
      Description:<FormattedMessage id='customer.ElectronicPayment'/>,
      ProposedProcedure:<FormattedMessage id='customer.ImprovingElectronicPayment'/>,
      Source:<FormattedMessage id='customer.CustomerSurvey'/>
    },
    {
      id:2,
      condition:<FormattedMessage id='customer.High'/>,
      conditionTextColor:"text-[rgba(193,0,7,1)]",
      conditionBgColor:"bg-[rgba(255,226,226,1)]",
      Description:<FormattedMessage id='customer.Redesigning'/>,
      ProposedProcedure:<FormattedMessage id='customer.ImprovingElectronicPayment'/>,
      Source:<FormattedMessage id='customer.CustomerSurvey'/>
    }
  ]

  return (
    <div className='px-10 pt-7 bg-[rgba(249,250,251)] min-h-screen' style={{fontFamily:"IBMPlexSansArabic"}}>
      <h5 className='text-[14px] md:text-[16px] lg:text-[18px]'>
        <Link to={'/customer-Trip'} className='text-[rgba(113,113,130,1)] hover:text-[rgb(99,99,103)]'>
          <FormattedMessage id='customer.CustomerJourney2'/>
        </Link>{isRTL?" < ":" > "}<FormattedMessage id='customer.Visions'/></h5>
      
      <div className='my-5 bg-[rgba(255,255,255)] border border-[rgba(229,231,235)] px-2 md:px-6 py-6 rounded-[10px] flex items-start max-sm:flex-col max-sm:gap-y-5 sm:justify-between sm:items-center'>
        <div className='flex flex-col gap-y-2'>
          <h1 className='text-[14px] sm:text-[16px] md:text-xl lg:text-2xl flex gap-x-3' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}>
            <Link to={'/customer-Trip'}>{isRTL?" < ":" < "}</Link> 
            <Eye className='w-8 h-8 text-[rgba(0,207,138)]'/><FormattedMessage id='customer.Visions'/>
          </h1>
          <p className='rtl:mr-10 text-[rgba(74,85,101,1)] text-[12px] md:text-[14px] lg:text-[16px]'><FormattedMessage id='customer.Insights'/></p>
        </div>

        <button onClick={()=>setIsVisionOpen(true)} className={`p-2 flex ${isRTL ? 'flex-row-reverse':"flex-row"} 
        text-[12px] md:text-[14px] justify-between items-center xl:transition-all xl:duration-200
        hover:from-[rgb(27,134,98)] hover:to-[rgb(20,135,97)] hover:to-50% cursor-pointer
        px-4 rounded-xl text-white bg-linear-to-b from-[rgba(0,207,138)] to-[rgba(0,165,110)] to-50%`} style={{fontFamily:"IBMPlexSansArabicSemiBold"}}> 
          <FormattedMessage id='customer.AddVision'/> <Plus className='w-4 h-4'/>
        </button>

      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'>

        {ideaList.map((idea)=>(
          <Card key={idea.id} className='flex flex-col gap-y-5 overflow-hidden group relative
          border-[rgba(229,231,235)] rounded-xl bg-[rgba(255,255,255)] p-2 lg:px-5 pt-5'>
            <CardTitle className='flex gap-x-5 items-center '>
              <div className='flex flex-row items-end'>
                <div className='rounded-xl p-2 text-white bg-linear-to-b 
                from-[rgba(0,207,138)] to-[rgba(0,165,110)] to-50%'
                >
                  <Eye className='w-6 h-6 md:w-8 md:h-8'/>
                </div>
                <span className='text-[12px] text-[rgba(106,114,130)]'></span>  
              </div>
              
              <div className='flex flex-col gap-y-3 items-start'>
                <h4 className='text-[rgba(3,31,51,1)] text-[18px]' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}><FormattedMessage id='customer.ImprovedUser'/></h4>
                <h5 className={`${idea.conditionBgColor} ${idea.conditionTextColor} py-1 px-3 rounded-2xl`} style={{fontFamily:"IBMPlexSansArabicMedium"}}>{idea.condition}</h5>
              </div>
            
            </CardTitle>
            <CardDescription className='flex flex-col gap-5'>
              <div className='flex items-start flex-col '>
                <h4 className='text-[14px] text-[rgba(106,114,130,1)]'><FormattedMessage id='customer.Description'/>:</h4>
                <h5 className='text-[16px] text-[rgba(54,65,83,1)]'>{idea.Description}</h5>
                
              </div>
              
              <div className='flex items-start flex-col '>
                <h4 className='text-[14px] text-[rgba(106,114,130,1)]'><FormattedMessage id='customer.ProposedProcedure'/>:</h4>
                <h5 className='text-[16px] text-[rgba(54,65,83,1)]'>{idea.ProposedProcedure}</h5>
              </div>

              <div className='flex items-start flex-col '>
                <h4 className='text-[14px] text-[rgba(106,114,130,1)]'><FormattedMessage id='customer.Source'/>:</h4>
                <h5 className='text-[16px] text-[rgba(54,65,83,1)]'>{idea.Source}</h5>
              </div>
              
            </CardDescription>
            <CardFooter className='border-t gap-2 border-[rgba(243,244,246)] mt-2 flex max-xl:flex-col py-4 px-2'>
              <Button className='w-full font-semibold xl:group-hover:w-auto xl:group-hover:min-w-50 text-[rgba(54,65,83,1)] 
              max-md:text-[12px] hover:text-white flex items-center justify-center  hover:bg-[rgba(0,207,138,1)] bg-[rgba(243,246,246)] p-3 rounded-xl xl:transition-all xl:duration-500 xl:ease-in-out' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}><Eye/><FormattedMessage id='customer.Offer'/></Button>
              <div className='flex gap-2 xl:opacity-0 xl:translate-x-4 xl:group-hover:opacity-100 xl:group-hover:translate-x-0 xl:transition-all xl:duration-200 xl:ease-in-out'>
                <Button onClick={()=>setIsVisionEditOpen(true)} className='bg-[rgba(243,246,246)] text-[rgba(54,65,83,1)] hover:text-white p-3 rounded-xl'><Edit/></Button>
                <Button className='bg-[rgba(243,246,246)] text-[rgba(54,65,83,1)] hover:text-white p-3 rounded-xl'><Copy/></Button>
                <Button className='bg-[rgba(254,242,242)] hover:bg-[#9d030b] p-3 rounded-xl'><Trash2 className='text-[rgba(231,0,11,1)]'/></Button>    
              </div>
                    
            </CardFooter>
          </Card>
        
          ))
        }
        
        
        <Card onClick={()=>setIsVisionOpen(true)} className={`flex flex-col border-2 border-[rgb(0,207,138)] 
          cursor-pointer xl:hover:bg-[rgba(238,255,238,0.41)] xl:transition-all xl:duration-200 items-center justify-center py-5 min-h-[320px]`}>
          {/* Icon */}
          <div className=" rounded-full bg-[rgba(0,207,138,0.1)] p-4">
            <Plus className="h-6 w-6 text-[rgb(0,207,138)]" />
          </div>
          
          {/* Heading */}
          <h3 className="text-[24px] text-[rgb(0,207,138)] font-semibold text-center mb-2" style={{fontFamily:"IBMPlexSansArabicSemiBold"}}>
            <FormattedMessage id='customer.AddNewVision'/>
          </h3>
          
        </Card>
      </div>
      <VisionModal confirm={<FormattedMessage id='customer.Add'/>} title={<FormattedMessage id='customer.AddNewVision'/>} 
       open={isVisionOpen} onClose={()=>setIsVisionOpen(false)} onSubmit={handleAddVision}/>
      
      <VisionModal confirm={<FormattedMessage id='customer.SaveChanges'/>} title={<FormattedMessage id='customer.ModifyingIdea'/>} 
        open={isVisionEditOpen} onClose={()=>setIsVisionEditOpen(false)} onSubmit={handleAddVision}/>
    </div>
  )
}

export default CustomerVisions