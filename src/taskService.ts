
import type { Task, TaskList, StorageResult } from './types'

const STORAGE_KEY = 'tasklia-data'

// Mengambil data tugas
export function getTasks(): TaskList {
  const savedTasks = localStorage.getItem(STORAGE_KEY)

  if (!savedTasks) {
    return []
  }

  try {
    return JSON.parse(savedTasks) as TaskList
  } catch {
    return []
  }
}

// Menyimpan data tugas
export function saveTasks(tasks: TaskList): StorageResult<TaskList> {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))

    return {
      data: tasks,
      success: true,
    }
  } catch {
    return {
      data: tasks,
      success: false,
    }
  }
}

// Menambahkan tugas
export function addTask(task: Task): TaskList {
  const tasks = getTasks()
  const updatedTasks = [...tasks, task]

  saveTasks(updatedTasks)
  return updatedTasks
}

// Mengedit tugas
export function updateTask(updatedTask: Task): TaskList {
  const tasks = getTasks()

  const updatedTasks = tasks.map((task) =>
    task.id === updatedTask.id ? updatedTask : task
  )

  saveTasks(updatedTasks)
  return updatedTasks
}

// Menghapus tugas
export function deleteTask(id: number): TaskList {
  const tasks = getTasks()

  const updatedTasks = tasks.filter((task) => task.id !== id)

  saveTasks(updatedTasks)
  return updatedTasks
}
