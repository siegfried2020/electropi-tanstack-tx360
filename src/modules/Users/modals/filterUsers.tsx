import { Button } from '@/components/ui/button';
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import {
  Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

export interface UserFilters {
  role: string;
  department: string;
  status: string;
  lastLoginAfter: string; // 'YYYY-MM-DD' or ''
}

export const EMPTY_FILTERS: UserFilters = {
  role: '',
  department: '',
  status: '',
  lastLoginAfter: '',
};

interface FilterUserProps {
  open: boolean;
  onClose: () => void;
  currentFilters: UserFilters;
  onApply: (filters: UserFilters) => void;
  onClear: () => void;
  roles: string[];
  departments: string[];
  statuses: string[];
}

export function FilterUsers({
  open, onClose, currentFilters, onApply, onClear,
  roles, departments, statuses,
}: FilterUserProps) {
  const [draft, setDraft] = useState<UserFilters>(currentFilters);

  // Reset the draft to whatever is currently applied each time the modal opens,
  // so closing without Apply doesn't keep stale edits around.
  useEffect(() => {
    if (open) setDraft(currentFilters);
  }, [open, currentFilters]);

  const handleApply = () => {
    onApply(draft);
    onClose();
  };

  const handleClear = () => {
    setDraft(EMPTY_FILTERS);
    onClear();
    
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="[&>button]:hidden">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>Filter Users</DialogTitle>
            <button type="button" onClick={onClose}><X /></button>
          </div>
          <DialogDescription>
            Filter users by role, department, or status.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2">
            <label>Role</label>
            <Select
              value={draft.role}
              onValueChange={(v) => setDraft((d) => ({ ...d, role: v }))}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {roles.map((r) => (
                    <SelectItem key={r} value={r}>{r}</SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <label>Department</label>
            <Select
              value={draft.department}
              onValueChange={(v) => setDraft((d) => ({ ...d, department: v }))}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {departments.map((d) => (
                    <SelectItem key={d} value={d}>{d}</SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <label>Status</label>
            <Select
              value={draft.status}
              onValueChange={(v) => setDraft((d) => ({ ...d, status: v }))}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {statuses.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <label>Last Login (on or after)</label>
            <input
              type="date"
              value={draft.lastLoginAfter}
              onChange={(e) =>
                setDraft((d) => ({ ...d, lastLoginAfter: e.target.value }))
              }
              className="border rounded-md px-3 py-2 text-sm"
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            type="button"
            onClick={handleClear}
            className="bg-white text-black border hover:bg-[#00000040]"
          >
            Clear All
          </Button>
          <Button
            type="button"
            onClick={handleApply}
            className="bg-emerald-500 text-white hover:bg-[rgb(0,150,15)]"
          >
            Apply Filters
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default FilterUsers;