import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { X } from 'lucide-react'
import { useLocale } from '@/i18n/intlProviderWrapper'
import { FormattedMessage, useIntl } from 'react-intl'
import * as z from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMemo, useState } from 'react'
import { Textarea } from '@/components/ui/textarea'

const ChannelsSchema=()=>{
  const intl =useIntl();
  
  return useMemo(
    ()=>
      z.object({
        
        Name: z
        .string()
        .min(5, intl.formatMessage({id:'customer.MinPersonName'}))
        .max(20, intl.formatMessage({id:'customer.MaxPersonName'})),
        Type: z
        .string()
        .min(5, intl.formatMessage({id:'customer.MinType'}))
        .max(20, intl.formatMessage({id:'customer.MaxType'})),
        Relationship: z
        .string()
        .min(5, intl.formatMessage({id: "customer.MinRelationship"}))
        .max(20, intl.formatMessage({id:"customer.MaxRelationship"})),
        Description: z
        .string()
        .min(5,   intl.formatMessage({id:"customer.MinDescription"}))
        .max(20,  intl.formatMessage({id:"customer.MaxDescription"}))
        
      }),
      [intl]
    )
  }
    
export type ChannelsData = {
  Name: string;
  Type: string;
  Relationship:string;
  Description:string;
}
  interface ChannelsModalProps {
    confirm: React.ReactElement;
    title:React.ReactElement;
    miniTitle:React.ReactElement;
    open: boolean;
    onClose: () => void;
    onSubmit: (userData: ChannelsData) => void
  }

function ChannelsModal({confirm, title, miniTitle, open, onClose, onSubmit }: ChannelsModalProps) {
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  const userSchema = ChannelsSchema()
    const {
      register,
      handleSubmit,
      formState: { errors, isSubmitting },
      reset,
      setValue,
      watch
    } = useForm<ChannelsData>({
      resolver: zodResolver(userSchema),
      defaultValues: {
        Name: '',
        Type: '',
        Relationship:'',
        Description:''
      }
    })

    const roleValue = watch('Type');
    
    const onSubmitForm = async (data: ChannelsData) => {
      try{
      await onSubmit(data)
      reset()
      onClose()
    }catch(error){
      console.error('Error submitting form:', error)
    }
      
    }
  
    const handleClose = () => {
      reset()
      onClose()
    }
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-150 p-0 bg-white [&>button]:hidden
             max-h-[90vh] flex flex-col
             top-1/2 -translate-y-1/2" style={{fontFamily:"IBMPlexSansArabic"}}>
          {/* Header with custom styling */}
          <DialogHeader className="bg-emerald-500 px-6 py-4 rounded-t-lg">
            <div className="flex items-center justify-between">
              <div className='flex flex-col items-start'>
                <DialogTitle className={`text-white font-bold text-xl ${isRTL?"text-right":""}`} style={{fontFamily:"IBMPlexSansArabicSemiBold"}}>{title}</DialogTitle>
                <span className={`${isRTL?"text-right text-white font-bold text-[14px]":"text-white font-bold text-[14px]"}`}>{miniTitle}</span>
              </div>
              <button 
                onClick={handleClose}
                className="text-white hover:bg-emerald-600 rounded p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </DialogHeader>
  
          {/* Form */}
          <form onSubmit={handleSubmit(onSubmitForm)} className='flex flex-col flex-1 overflow-hidden min-h-0'>
            <div className="overflow-y-auto max-h-[65vh] space-y-4 pt-4 px-5 py-3 flex-1">
              
              <div>
                <label className="block text-sm font-bold mb-2">{<FormattedMessage id='customer.NameStake'/>}</label>
                <Input
                  type="text"
                  {...register('Name')}
                  className={errors.Name? 'border-red-500' : ''}
                />
                {errors.Name && (
                  <p className="text-red-500 text-sm mt-1">{errors.Name.message}</p>
                )}
              </div>

              <div className='flex flex-col sm:flex-row gap-x-5 items-center'>
                <div className='w-full'>
                  <label className="block text-sm font-bold mb-2">{<FormattedMessage id='customer.Type'/>}</label>
                  <Input
                    type="text"
                    {...register('Type')}
                    className={errors.Type? 'border-red-500' : ''}
                  />
                  {errors.Type && (
                    <p className="text-red-500 text-sm mt-1">{errors.Type.message}</p>
                  )}
                </div>
                <div className='w-full'>
                  <label className="block text-sm font-bold mb-2"><FormattedMessage id='customer.Relationship'/></label>
                  <Input
                    type="text"
                    {...register('Relationship')}
                    className={errors.Relationship? 'border-red-500' : ''}
                  />
                  {errors.Relationship && (
                    <p className="text-red-500 text-sm mt-1">{errors.Relationship.message}</p>
                  )}
                </div>
              </div>

              <div className='w-full'>
                <label className="block text-sm font-bold mb-2">{<FormattedMessage id='customer.Description'/>}</label>
                <Textarea
                  {...register('Description')}
                  className={`${errors.Description? 'border-red-500' : ''} w-full resize-none rounded-xl`}
                />
                {errors.Description && (
                  <p className="text-red-500 text-sm mt-1">{errors.Description.message}</p>
                )}
              </div>
              
  
            </div>
            {/* Action Buttons */}
            <DialogFooter className={`flex ${isRTL?'max-md:flex-col-reverse':'max-md:flex-col'} gap-3 py-4 px-4 rounded-b-lg border bg-[rgba(249,250,251)] justify-end`}>
              <Button 
                type={isRTL ? 'button' : 'submit'}
                onClick={isRTL ? handleClose : undefined}
                variant={'outline'}
                className={isRTL ? "" : "bg-emerald-500 text-white hover:bg-emerald-600 font-bold"}
                disabled={isSubmitting}
              >
                {isRTL?<FormattedMessage id='users.Cancel'/>:confirm}
              </Button>
              <Button 
                type={isRTL ? 'submit' : 'button'}
                onClick={isRTL ? undefined : handleClose}
                variant="outline"
                className={isRTL ? "bg-emerald-500 text-white hover:text-white hover:bg-emerald-600 font-bold" : ''}
                disabled={isSubmitting}
              >
                {isRTL?confirm:<FormattedMessage id='users.Cancel'/>}
              
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    )
}

export default ChannelsModal