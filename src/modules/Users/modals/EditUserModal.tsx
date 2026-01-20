import { useState } from 'react'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { X } from 'lucide-react'
import { useLocale } from '@/i18n/intlProviderWrapper'
import { FormattedMessage } from 'react-intl'

interface AddUserModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (userData: any) => void
}

export function EditUserModal({ open, onClose, onSubmit }: AddUserModalProps) {
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    role: '',
    department: ''
  })

  const handleSubmit = () => {
    onSubmit(formData)
    onClose()
    // Reset form
    setFormData({ fullName: '', email: '', role: '', department: '' })
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] p-0 top-5 translate-y-10 bg-white [&>button]:hidden">
        {/* Header with custom styling */}
        <DialogHeader className="bg-emerald-500 px-6 py-4 rounded-t-lg">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-white font-bold text-xl"><FormattedMessage id='users.Edit'/></DialogTitle>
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
          <div>
            <label className="block text-sm font-bold mb-2"><FormattedMessage id='users.Name'/></label>
            <Input
              placeholder="Ahmed Al-Mansouri"
              value={formData.fullName}
              onChange={(e) => setFormData({...formData, fullName: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-bold mb-2"><FormattedMessage id='users.Email'/></label>
            <Input
              type="email"
              placeholder="ahmed.mansouri@company.sa"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div  >
            <label className="block text-sm font-bold mb-2"><FormattedMessage id='users.Role'/></label>
            <Select value={formData.role} onValueChange={(val) => setFormData({...formData, role: val})}>
              <SelectTrigger className={`w-full`}>
                <SelectValue placeholder="System Admin" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">System Admin</SelectItem>
                <SelectItem value="user">User</SelectItem>
                <SelectItem value="manager">Manager</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-bold mb-2"><FormattedMessage id='users.Department'/></label>
            <Input
              placeholder="Finance"
              value={formData.department}
              onChange={(e) => setFormData({...formData, department: e.target.value})}
            />
          </div>

        </div>
        {/* Action Buttons */}
        <DialogFooter className={`flex ${isRTL?'max-md:flex-col-reverse':'max-md:flex-col'} gap-3 py-4 px-4 rounded-b-lg border bg-[rgba(249,250,251)] justify-end`}>
          <Button 
            onClick={isRTL?onClose:handleSubmit}
            variant={'outline'}
            className={isRTL?"":"bg-emerald-500  hover:bg-emerald-600 font-bold"}
          >
            {isRTL?<FormattedMessage id='users.Cancel'/>:<FormattedMessage id='users.SaveEdits'/>}
          </Button>
          <Button 
            onClick={isRTL?handleSubmit:onClose}
            variant="outline"
            className={isRTL?"bg-emerald-500  hover:bg-emerald-600 font-bold":''}
          >
            {isRTL?<FormattedMessage id='users.SaveEdits'/>:<FormattedMessage id='users.Cancel'/>}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}