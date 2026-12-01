import { create } from 'zustand';

interface WorkspaceState {
  selectedDeskId: string;
  selectedChairId: string;
  selectedAccessoryIds: string[];
  rentalWeeks: number;
  setDesk: (id: string) => void;
  setChair: (id: string) => void;
  toggleAccessory: (id: string) => void;
  setRentalWeeks: (weeks: number) => void;
  applyPreset: (preset: 'nomad' | 'pro-dev') => void;
}

export const useWorkspaceStore = create<WorkspaceState>((set) => ({
  selectedDeskId: 'desk-teak',
  selectedChairId: 'chair-ergo',
  selectedAccessoryIds: ['acc-monitor-27', 'acc-plant'],
  rentalWeeks: 4,

  setDesk: (id) => set({ selectedDeskId: id }),
  setChair: (id) => set({ selectedChairId: id }),
  toggleAccessory: (id) =>
    set((state) => ({
      selectedAccessoryIds: state.selectedAccessoryIds.includes(id)
        ? state.selectedAccessoryIds.filter((item) => item !== id)
        : [...state.selectedAccessoryIds, id],
    })),
  setRentalWeeks: (weeks) => set({ rentalWeeks: weeks }),
  applyPreset: (preset) => {
    if (preset === 'nomad') {
      set({
        selectedDeskId: 'desk-teak',
        selectedChairId: 'chair-task',
        selectedAccessoryIds: ['acc-monitor-27', 'acc-lamp'],
      });
    } else {
      set({
        selectedDeskId: 'desk-standing',
        selectedChairId: 'chair-ergo',
        selectedAccessoryIds: ['acc-monitor-27', 'acc-dual-monitor', 'acc-lamp', 'acc-plant', 'acc-coffee'],
      });
    }
  },
}));