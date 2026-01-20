import { useState } from 'react'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Check, X } from 'lucide-react'
import { useLocale } from '@/i18n/intlProviderWrapper'
import { FormattedMessage } from 'react-intl'
import { Label } from '@/components/ui/label'

interface RoleDetailsProps {
  open: boolean
  onClose: () => void
  onAddNewRole:() => void
}

export function RoleDetailsModal({ open, onClose, onAddNewRole}: RoleDetailsProps) {
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  const [formData, setFormData] = useState({
    RoleName: '',
    Description: ''
  })

  const OpenNewModal = () => {
    onAddNewRole()
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] top-5 translate-y-10 p-0 my-0 bg-white [&>button]:hidden">
        {/* Header with custom styling */}
        <DialogHeader className="bg-emerald-500 px-6 py-4 rounded-t-lg">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-white font-bold text-xl"><FormattedMessage id='users.RoleDetails'/></DialogTitle>
            <button 
              onClick={onClose}
              className="text-white hover:bg-emerald-600 rounded p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </DialogHeader>

        {/* Form */}
        <div className="space-y-4 pt-4 px-7">
          <div className='px-3'>
            <label className="text-[12px] text-[rgba(146,146,146,1)] font-medium mb-2"><FormattedMessage id='users.RoleName'/></label>
            <h2 className='text-[14px] sm:text-[16px] text-[rgba(3,31,51)] font-semibold'>System Admin</h2>
          </div>

          <div className='px-3'>
            <label className="text-[12px] text-[rgba(146,146,146,1)] font-medium mb-2"><FormattedMessage id='users.Description'/></label>
            <p className='text-[14px] sm:text-[16px]'> 
              Administrative supervision of system operations within the government entity, 
              monitoring the performance of users and departments, 
              and ensuring compliance with approved organizational procedures.
            </p>
          </div>
          <div className='sm:px-4'>
            <label className="text-[12px] text-[rgba(146,146,146,1)] font-medium mb-2 px-2"><FormattedMessage id='users.Permissions'/></label>
            <div className='grid grid-cols-2 gap-y-3 gap-x-0'>
              
              <div className="flex items-center gap-3">
                <Check className='w-3.5 h-3.5 text-[rgba(0,207,138)]'/>
                <Label className='max-sm:text-[12px]' htmlFor="terms">Role and Permission Management</Label>
              </div>
              
              <div className="flex items-center gap-3">
                <Check className='w-3.5 h-3.5 text-[rgba(0,207,138)]'/>
                <Label className='max-sm:text-[12px]' htmlFor="terms">User Management (Add / Edit / Delete)</Label>
              </div>
              
              <div className="flex items-center gap-3">
                <Check className='w-3.5 h-3.5 text-[rgba(0,207,138)]'/>
                <Label className='max-sm:text-[12px]' htmlFor="terms">System Settings Control</Label>
              </div>
              
              <div className="flex items-center gap-3">
                <Check className='w-3.5 h-3.5 text-[rgba(0,207,138)]'/>
                <Label className='max-sm:text-[12px]' htmlFor="terms">Role and Permission Management</Label>
              </div>
              
              <div className="flex items-center gap-3">
                <Check className='w-3.5 h-3.5 text-[rgba(0,207,138)]'/>
                <Label className='max-sm:text-[12px]' htmlFor="terms">User Management (Add / Edit / Delete)</Label>
              </div>
              
              <div className="flex items-center gap-3">
                <Check className='w-3.5 h-3.5 text-[rgba(0,207,138)]'/>
                <Label className='max-sm:text-[12px]' htmlFor="terms">User Management (Add / Edit / Delete)</Label>
              </div>
            </div>
          </div>


          
        </div>
        {/* Action Buttons */}
        <DialogFooter className="flex gap-3 py-4 px-4 rounded-b-lg border bg-[rgba(249,250,251)] justify-end">
          <Button 
            onClick={OpenNewModal}
            variant={'outline'}
            className="bg-emerald-500  hover:bg-emerald-600 font-bold"
          >
            <FormattedMessage id='users.AddNewRole'/>
          </Button>
          
        </DialogFooter>
      </DialogContent>
      
    </Dialog>
  )
}