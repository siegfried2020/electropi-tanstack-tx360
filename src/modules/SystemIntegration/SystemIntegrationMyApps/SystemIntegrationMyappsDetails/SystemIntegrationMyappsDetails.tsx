import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useLocale } from '@/i18n/intlProviderWrapper';
import { Link } from '@tanstack/react-router';
import { CircleAlert, CircleCheck, CircleX, Clock, Edit, RefreshCw } from 'lucide-react';
import React, { useState } from 'react'
import { FormattedMessage } from 'react-intl'


interface syncLog{
  id:number,
  time:string,
  result:string,
  notes:string
}

const syncLogSuccess:syncLog[]=[
  {
    id:1,
    time:"TodayAM",
    result:"Success",
    notes:"ConcurrentRecords"
  },
  {
    id:2,
    time:"TodayAM",
    result:"Success",
    notes:"ConcurrentRecords"
  },
  {
    id:3,
    time:"TodayAM",
    result:"Success",
    notes:"ConcurrentRecords"
  },
  {
    id:4,
    time:"TodayAM",
    result:"Success",
    notes:"ConcurrentRecords"
  }
]

function SystemIntegrationMyappsDetails() {
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  const [status, setStatus]=useState("Failure")
  return (
    <div className='flex flex-col pt-5 gap-3 bg-[rgba(249,250,251)]' style={{fontFamily:"IBMPlexSansArabic"}}>
      <section className="flex flex-col px-5 md:px-10 gap-3">
        <Link to='/SystemIntegration/SystemIntegrationMyApps'>
          <button  className="flex gap-2 cursor-pointer text-[rgba(64,85,101,1) text-[16px]">
            <span>{isRTL?"<":"<"}</span><FormattedMessage id="ReturnCategories"/>
          </button>
        </Link>
        <div className='flex flex-col sm:flex-row md:justify-between gap-4 sm:items-center'>
          <div className='flex flex-col'>
            <h1 className="flex text-xl items-center gap-3 text-[rgba(3,31,51,1)] sm:text-2xl" 
              style={{fontFamily:"IBMPlexSansArabicSemiBold"}}
            >
              Oracle HR 
              <span className={status==='Success'?
              `py-0.5 px-2 border rounded-2xl text-[rgba(0,134,54,1)] text-[12px] 
              items-center border-[rgba(185,248,207)] bg-[rgba(220,252,231)]`
              :`hidden`}
              style={{fontFamily:"IBMPlexSansArabicMedium"}}
              >
                <FormattedMessage id='Success'/>
              </span>
              <span className={status==="Failure"?`py-0.5 px-2 border rounded-2xl text-[rgba(193,0,7,1)] text-[12px] 
              items-center border-[rgba(255,201,201)] bg-[rgba(255,226,226)]`:`hidden`} 
              style={{fontFamily:"IBMPlexSansArabicMedium"}}
              >
                <FormattedMessage id='Failure'/>
              </span>
              
              <span className={status==="Warning"?`py-0.5 px-2 border rounded-2xl text-[rgba(202,53,0,1)] text-[12px] 
              items-center border-[rgba(255,214,168)] bg-[rgba(255,237,212)]`:`hidden`} 
              style={{fontFamily:"IBMPlexSansArabicMedium"}}
              >
                <FormattedMessage id='Warning'/>
              </span>
            </h1>
            <h4 className='text-[14px]'><span className='text-[rgba(74,85,101,1)]'>
              <FormattedMessage id='Sync'/></span> <FormattedMessage id='5min'/>
            </h4>

          </div>
          <div className='flex gap-2' style={{fontFamily:"IBMPlexSansArabicMedium"}}>
            <Button className='bg-white border cursor-pointer hover:bg-white 
            border-[rgba(0,0,0,0.1)] text-[rgba(10,10,10,1)]'>
              <Edit/><FormattedMessage id='LinkEdit'/>
            </Button>
            <Button className='bg-white border cursor-pointer hover:bg-white 
            border-[rgba(0,153,102,1)] text-[rgba(0,153,102,1)]'>
              <RefreshCw/><FormattedMessage id='Retry'/>
            </Button>
            <Button className='bg-white border cursor-pointer hover:bg-white 
            border-[rgba(231,0,11,1)] text-[rgba(231,0,11,1)]'>
              <CircleX/><FormattedMessage id='CancelLink'/>
            </Button>
          </div>

        </div>
        
      </section>

      <section className="bg-[rgba(255,255,255)] pb-5 flex flex-col gap-4 rounded-2xl pt-4 px-5 md:px-10 lg:px-16">
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
          <div className='Synchronization-Repeat flex flex-col border border-[rgba(229,231,235)] gap-10 p-6 rounded-[14px]'>
            <h5 className='flex items-center text-[14px] text-[rgba(106,114,130,1)] gap-3'><Clock className='w-4 h-4'/><FormattedMessage id='Synchronization'/></h5>
            <h3 className='text-xl text-[rgba(16,24,40)]' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}><FormattedMessage id='Daily'/></h3>
          </div>
          
          <div className='Last-Result flex flex-col border border-[rgba(229,231,235)] gap-10 p-6 rounded-[14px]'>
            <h5 className='text-[14px] text-[rgba(106,114,130,1)] gap-3'><FormattedMessage id='LastResult'/></h5>
            <h3 className={`flex items-center gap-2 text-[14px] ${status==='Success'?`text-[rgba(0,130,54,1)]`:`hidden`}`} 
              style={{fontFamily:"IBMPlexSansArabicMedium"}}
            >
              <CircleCheck className='w-4 h-4'/><FormattedMessage id='Success'/>
            </h3>
            <h3 className={`flex items-center gap-2 text-[14px] ${status==='Warning'?`text-[rgba(202,53,0,1)]`:`hidden`}`} 
              style={{fontFamily:"IBMPlexSansArabicMedium"}}
            >
              <CircleAlert className='w-4 h-4'/><FormattedMessage id='Warning'/>
            </h3>
            
            <h3 className={`flex items-center gap-2 text-[14px] ${status==='Failure'?`text-[rgba(231,0,11,1)]`:`hidden`}`} 
              style={{fontFamily:"IBMPlexSansArabicMedium"}}
            >
              <CircleX className='w-4 h-4'/><FormattedMessage id='Failure'/>
            </h3>

          </div>
          
          <div className='Open-Problems flex flex-col border border-[rgba(229,231,235)] gap-10 p-6 rounded-[14px]'>
            <h5 className='text-[14px] text-[rgba(106,114,130,1)] gap-3'><FormattedMessage id='Daily'/></h5>
            <h3 className='text-xl text-[rgba(16,24,40)]' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}>0</h3>
          </div>
        </div>

        <div className={status==="Warning" || status==="Failure"?'flex flex-col gap-4 ':"hidden"}>
          <h1 className='text-xl text-[rgba(16,24,40,1)]' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}><FormattedMessage id='ActiveProblems'/></h1>
          
          <Alert className={status==='Failure'?`border-[rgba(255,201,201,1)] bg-[rgba(254,242,242)] 
            text-[rgba(231,0,11,1)] gap-y-1`:`hidden`}>
            <CircleX className='w-4 h-4 '/>
            <AlertTitle className='text-[rgba(130,24,26,1)] text-[18px]' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}><FormattedMessage id='AuthFailed'/></AlertTitle>
            <AlertDescription className='text-[14px] text-[rgba(193,0,7,1)]'>
              <FormattedMessage id='APIError'/>
            </AlertDescription>
            <AlertDescription className='text-[12px] text-[rgba(74,85,101,1)]'>
              <FormattedMessage id='3hours'/>
            </AlertDescription>
          </Alert>

          <Alert className='border-[rgba(255,214,168,1)] bg-[rgba(255,247,237)] text-[rgba(245,73,0)] gap-y-1'>
            <CircleAlert className='w-4 h-4 '/>
            <AlertTitle className='text-[rgba(128,42,12,1)] text-[18px]' 
              style={{fontFamily:"IBMPlexSansArabicSemiBold"}}><FormattedMessage id='FailedAttempts'/></AlertTitle>
            <AlertDescription className='text-[14px] text-[rgba(202,53,0,1)]'>
              <FormattedMessage id='System'/>
            </AlertDescription>
            <AlertDescription className='text-[12px] text-[rgba(74,85,101,1)]'>
              <FormattedMessage id='45min'/>
            </AlertDescription>
          </Alert>
        </div>

        <div className='flex flex-col gap-4'>
          <h1 className='text-xl text-[rgba(16,24,40,1)]' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}><FormattedMessage id='SyncLog'/></h1>
          <Table className='border p-2 rounded-3xl border-separate border-spacing-0'>
            <TableHeader>
              <TableRow className='hover:bg-white'>
                <TableHead className={`${isRTL?"text-right":"text-left"}`}><FormattedMessage id='Time'/></TableHead>
                <TableHead className={`${isRTL?"text-right":"text-left"}`}><FormattedMessage id='Result'/></TableHead>
                <TableHead className={`${isRTL?"text-right":"text-left"}`}><FormattedMessage id='Time'/></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {syncLogSuccess.map((log)=>(
                <TableRow className='hover:bg-white'>
                  <TableCell><FormattedMessage id={log.time}/></TableCell>
                  <TableCell className={status==="Success"?`flex flex-row gap-2 items-center text-[rgba(0,130,54,1)]`:`hidden`}>
                    <CircleCheck/><FormattedMessage id={log.result}/>
                  </TableCell>
                  <TableCell className={status==="Failure"?`flex flex-row gap-2 items-center text-[rgba(231,0,11,1)]`:`hidden`}>
                    <CircleX/><FormattedMessage id={log.result}/>
                  </TableCell>
                  <TableCell className={status==="Warning"?`flex flex-row gap-2 items-center text-[rgba(202,53,0,1)]`:`hidden`}>
                    <CircleAlert/><FormattedMessage id={log.result}/>
                  </TableCell>
                  <TableCell><FormattedMessage id={log.notes}/></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
    </div>
  )
}

export default SystemIntegrationMyappsDetails