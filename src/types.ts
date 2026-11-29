
// Primitive Types
export const appName: string = 'TaskLia'
export const appVersion: number = 1.0
export const isAppActive: boolean = true

// Type Alias dan Union Type
export type TaskStatus = 'Belum Selesai' | 'Selesai'

// Interface
export interface Task {
  id: number
  title: string
  course: string
  deadline: string
  status: TaskStatus
}

// Array Type Alias
export type TaskList = Task[]

// Generic Interface
export interface StorageResult<T> {
  data: T
  success: boolean
}
