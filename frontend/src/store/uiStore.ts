import { create } from 'zustand'

interface ReportConfig {
  showCover: boolean
  showSummary: boolean
  showCapexTable: boolean
  showChart: boolean
  showAssumptions: boolean
  companyName: string
  companyLogo: string | null
}

interface UiStoreState {
  sidebarCollapsed: boolean
  reportConfig: ReportConfig
  setSidebarCollapsed: (v: boolean) => void
  toggleSidebar: () => void
  updateReportConfig: (partial: Partial<ReportConfig>) => void
}

export const useUiStore = create<UiStoreState>((set) => ({
  sidebarCollapsed: false,
  reportConfig: {
    showCover: true,
    showSummary: true,
    showCapexTable: true,
    showChart: true,
    showAssumptions: true,
    companyName: '',
    companyLogo: null,
  },

  setSidebarCollapsed: (v) => set({ sidebarCollapsed: v }),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  updateReportConfig: (partial) =>
    set((s) => ({ reportConfig: { ...s.reportConfig, ...partial } })),
}))
