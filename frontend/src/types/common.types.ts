export interface SelectOption {
  value: string
  label: string
}

export interface WaterQualityOption {
  id: string
  labelKey: string
  parameters: {
    bod?: number
    cod?: number
    tss?: number
    tn?: number
    tp?: number
  }
}

export interface ProjectTypeOption {
  id: string
  labelKey: string
  descriptionKey: string
  icon: string
}
