import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'
import { useLocale } from '@/i18n/intlProviderWrapper'
import { FormattedMessage, useIntl } from 'react-intl'
import * as z from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMemo } from 'react'
import { Textarea } from '@/components/ui/textarea'

const IdeasSchema=()=>{
  const intl =useIntl();
  
  return useMemo(
    ()=>
      z.object({
        
        IdeaTitle: z
        .string()
        .min(5, intl.formatMessage({id:'customer.MinIdeaTitle'}))
        .max(20, intl.formatMessage({id:'customer.MaxIdeaTitle'})),
        ExpectedImpact: z
        .string()
        .min(5, intl.formatMessage({id:'customer.MinExpectedImpact'}))
        .max(20, intl.formatMessage({id:'customer.MaxExpectedImpact'})),
        Priority: z
        .string()
        .min(5,   intl.formatMessage({id:"customer.MinPriority"}))
        .max(20,  intl.formatMessage({id:"customer.MaxPriority"})),
        description: z
        .string() 
        .min(5,  intl.formatMessage({id:"customer.MinDescription"}))
        .max(20, intl.formatMessage({id:"customer.MaxDescription"}))
        
      }),
      [intl]
    )
  }
    
export type IdeasData = {
  IdeaTitle: string;
  ExpectedImpact: string;
  Priority:string;
  description:string;
}
  interface IdeasModalProps {
    confirm: React.ReactElement;
    title:React.ReactElement;
    open: boolean;
    onClose: () => void;
    onSubmit: (userData: IdeasData) => void
  }
function IdeasModal({confirm, title, open, onClose, onSubmit }: IdeasModalProps) {
  const { locale } = useLocale();
    const isRTL = locale === 'ar';
    const userSchema = IdeasSchema()
    const {
      register,
      handleSubmit,
      formState: { errors, isSubmitting},
      reset,
    } = useForm<IdeasData>({
      resolver: zodResolver(userSchema),
      defaultValues: {
        IdeaTitle: '',
        Priority:'',
        ExpectedImpact: '',
        description:''
      }
    })

    
    const onSubmitForm = async (data: IdeasData) => {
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
                <span className={`${ isRTL ? "text-white font-bold text-[14px]":"text-white font-bold text-[14px]"}`}></span>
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
          <form onSubmit={handleSubmit(onSubmitForm)} className="flex flex-col flex-1 overflow-hidden min-h-0">
            <div className="overflow-y-auto space-y-4 pt-4 px-5 py-3 flex-1">
              
              <div className='w-full'>
                <label className="block text-sm font-bold mb-2"><FormattedMessage id='customer.TitleIdea'/></label>
                <Input
                  type="text"
                  {...register('IdeaTitle')}
                  className={errors.IdeaTitle? 'border-red-500' : ''}
                  />
                {errors.IdeaTitle && (
                  <p className="text-red-500 text-sm mt-1">{errors.IdeaTitle.message}</p>
                )}
              </div>

              <div className='w-full'>
                <label className="block text-sm font-bold mb-2"><FormattedMessage id='customer.Priority'/></label>
                <Input
                  type="text"
                  {...register('Priority')}
                  className={errors.Priority? 'border-red-500' : ''}
                />
                {errors.Priority && (
                  <p className="text-red-500 text-sm mt-1">{errors.Priority.message}</p>
                )}
              </div>

              <div className='w-full'>
                <label className="block text-sm font-bold mb-2"><FormattedMessage id='customer.Description'/></label>
                  <Textarea
                    {...register('description')}
                    className={`${errors.description? 'border-red-500' : ''} w-full resize-none  rounded-xl`}
                  />
                {errors.description && (
                  <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
                )}
              </div>
              <div className='w-full'>
                <label className="block text-sm font-bold mb-2">{<FormattedMessage id='customer.ExpectedImpact'/>}</label>
                <Textarea
                  {...register('ExpectedImpact')}
                  className={`${errors.ExpectedImpact? 'border-red-500' : ''} w-full resize-none  rounded-xl`}
                />
                {errors.ExpectedImpact && (
                  <p className="text-red-500 text-sm mt-1">{errors.ExpectedImpact.message}</p>
                )}
              </div>
              

            {/* Action Buttons */}
  
            </div>
            <DialogFooter className={`${isRTL?'max-md:flex-col-reverse':'max-md:flex-col'}shrink-0 flex gap-3 py-4 px-4 rounded-b-lg border bg-[rgba(249,250,251)] justify-end`}>
              <Button 
                type={isRTL ? 'button' : 'submit'}
                onClick={isRTL ? handleClose : undefined}
                variant={'outline'}
                className={isRTL ? "" : "bg-emerald-500 text-white hover:text-white hover:bg-emerald-600 font-bold"}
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

export default IdeasModal