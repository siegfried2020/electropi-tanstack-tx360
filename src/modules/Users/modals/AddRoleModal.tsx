import { useState } from 'react'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { X } from 'lucide-react'
import { useLocale } from '@/i18n/intlProviderWrapper'
import { FormattedMessage } from 'react-intl'
import { Label } from '@/components/ui/label'

interface AddUserModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (userData: any) => void
}

export function AddRoleModal({ open, onClose, onSubmit }: AddUserModalProps) {
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  const [formData, setFormData] = useState({
    RoleName: '',
    Description: ''
  })

  const handleSubmit = () => {
    onSubmit(formData)
    onClose()
    // Reset form
    setFormData({ RoleName: '', Description: ''})
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] top-5 translate-y-10 p-0 my-0 bg-white [&>button]:hidden">
        {/* Header with custom styling */}
        <DialogHeader className="bg-emerald-500 px-6 py-4 rounded-t-lg">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-white font-bold text-xl"><FormattedMessage id='users.AddNewRole'/></DialogTitle>
            <button 
              onClick={onClose}
              className="text-white hover:bg-emerald-600 rounded p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </DialogHeader>

        {/* Form */}
        <div className="space-y-4 pt-4 px-2 sm:px-7">
          <div className='px-3'>
            <label className="block text-sm font-bold mb-2"><FormattedMessage id='users.RoleName'/></label>
            <Input
              placeholder="Ahmed Al-Mansouri"
              value={formData.RoleName}
              onChange={(e) => setFormData({...formData, RoleName: e.target.value})}
            />
          </div>

          <div className='px-3'>
            <label className="block text-sm font-bold mb-2"><FormattedMessage id='users.Description'/></label>
            <Input
              type="text"
              placeholder="ahmed.mansouri@company.sa"
              value={formData.Description}
              onChange={(e) => setFormData({...formData, Description: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-2 px-3"><FormattedMessage id='users.Permissions'/></label>
            <div className='grid grid-cols-2 gap-y-3 gap-x-0'>
              
              <div className="flex items-center gap-3">
                <Checkbox id="terms" />
                <Label htmlFor="terms" className='text-[12px] sm:text-[16px]'>Role and Permission Management</Label>
              </div>
              
              <div className="flex items-center gap-3">
                <Checkbox id="terms" />
                <Label htmlFor="terms" className='text-[12px] sm:text-[16px]'>User Management (Add / Edit / Delete)</Label>
              </div>
              
              <div className="flex items-center gap-3">
                <Checkbox id="terms" />
                <Label htmlFor="terms" className='text-[12px] sm:text-[16px]'>System Settings Control</Label>
              </div>
              
              <div className="flex items-center gap-3">
                <Checkbox id="terms" />
                <Label htmlFor="terms" className='text-[12px] sm:text-[16px]'>Role and Permission Management</Label>
              </div>
              
              <div className="flex items-center gap-3">
                <Checkbox id="terms" />
                <Label htmlFor="terms" className='text-[12px] sm:text-[16px]'>User Management (Add / Edit / Delete)</Label>
              </div>
              
              <div className="flex items-center gap-3">
                <Checkbox id="terms" />
                <Label htmlFor="terms" className='text-[12px] sm:text-[16px]'>User Management (Add / Edit / Delete)</Label>
              </div>
            </div>
          </div>


          
        </div>
        {/* Action Buttons */}
        <DialogFooter className={`flex ${isRTL?'max-md:flex-col-reverse':'max-md:flex-col'} gap-3 py-4 px-4 rounded-b-lg border bg-[rgba(249,250,251)] md:justify-end`}>
          <Button 
            onClick={isRTL?onClose:handleSubmit}
            variant={'outline'}
            className={isRTL?"":"bg-emerald-500  hover:bg-emerald-600 font-bold"}
          >
            {isRTL?<FormattedMessage id='users.Cancel'/>:<FormattedMessage id='users.AddNewRole'/>}
          </Button>
          <Button 
            onClick={isRTL?handleSubmit:onClose}
            variant="outline"
            className={isRTL?"bg-emerald-500  hover:bg-emerald-600 font-bold":''}
          >
            {isRTL?<FormattedMessage id='users.AddNewRole'/>:<FormattedMessage id='users.Cancel'/>}
          </Button>
        </DialogFooter>
      </DialogContent>
      
    </Dialog>
  )
}