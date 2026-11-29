
import type { Task, TaskList, TaskStatus } from './types'
import {
  getTasks,
  addTask,
  updateTask,
  deleteTask,
} from './taskService'

let tasks: TaskList = getTasks()
let editingId: number | null = null

function escapeHTML(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }

    return entities[char]
  })
}

function renderTasks(): void {
  const taskList = document.querySelector<HTMLDivElement>('#task-list')
  const total = document.querySelector<HTMLElement>('#total-tasks')
  const pending = document.querySelector<HTMLElement>('#pending-tasks')
  const completed = document.querySelector<HTMLElement>('#completed-tasks')

  if (!taskList || !total || !pending || !completed) return

  const completedTasks = tasks.filter(
    (task) => task.status === 'Selesai'
  ).length

  total.textContent = String(tasks.length)
  pending.textContent = String(tasks.length - completedTasks)
  completed.textContent = String(completedTasks)

  if (tasks.length === 0) {
    taskList.innerHTML = `
      <div class="empty-state">
        <span>Belum ada tugas</span>
        <p>Tambahkan tugas kuliah pertamamu!</p>
      </div>
    `
    return
  }

  taskList.innerHTML = tasks.map((task) => `
    <article class="task-card">
      <div class="task-info">
        <span class="task-status ${task.status === 'Selesai' ? 'done' : 'pending'}">
          ${escapeHTML(task.status)}
        </span>
        <h3>${escapeHTML(task.title)}</h3>
        <p>${escapeHTML(task.course)}</p>
        <small>Deadline: ${escapeHTML(task.deadline)}</small>
      </div>

      <div class="task-actions">
        <button class="action-button status-button" data-action="status" data-id="${task.id}">
          ${task.status === 'Selesai' ? 'Batalkan' : 'Selesaikan'}
        </button>
        <button class="action-button edit-button" data-action="edit" data-id="${task.id}">
          Edit
        </button>
        <button class="action-button delete-button" data-action="delete" data-id="${task.id}">
          Hapus
        </button>
      </div>
    </article>
  `).join('')
}

function showForm(): void {
  const formContainer = document.querySelector<HTMLDivElement>('#form-container')

  if (!formContainer) return

  formContainer.hidden = false
  document.querySelector<HTMLInputElement>('#task-title')?.focus()
}

function hideForm(): void {
  const formContainer = document.querySelector<HTMLDivElement>('#form-container')
  const form = document.querySelector<HTMLFormElement>('#task-form')

  if (!formContainer || !form) return

  formContainer.hidden = true
  form.reset()
  editingId = null
}

function initializeTaskApp(): void {
  const addButton = document.querySelector<HTMLButtonElement>('#add-task-btn')
  const taskList = document.querySelector<HTMLDivElement>('#task-list')
  const form = document.querySelector<HTMLFormElement>('#task-form')
  const cancelButton = document.querySelector<HTMLButtonElement>('#cancel-button')

  if (!addButton || !taskList || !form || !cancelButton) return

  addButton.addEventListener('click', () => {
    editingId = null
    form.reset()

    const formTitle = document.querySelector<HTMLElement>('#form-title')
    if (formTitle) formTitle.textContent = 'Tambah Tugas'

    showForm()
  })

  cancelButton.addEventListener('click', hideForm)

  form.addEventListener('submit', (event: SubmitEvent) => {
    event.preventDefault()

    const titleInput = document.querySelector<HTMLInputElement>('#task-title')
    const courseInput = document.querySelector<HTMLInputElement>('#task-course')
    const deadlineInput = document.querySelector<HTMLInputElement>('#task-deadline')

    if (!titleInput || !courseInput || !deadlineInput) return

    const title = titleInput.value.trim()
    const course = courseInput.value.trim()
    const deadline = deadlineInput.value

    if (!title || !course || !deadline) {
      alert('Semua kolom wajib diisi!')
      return
    }

    const task: Task = {
      id: editingId ?? Date.now(),
      title,
      course,
      deadline,
      status: 'Belum Selesai',
    }

    if (editingId !== null) {
      const oldTask = tasks.find((item) => item.id === editingId)
      if (oldTask) task.status = oldTask.status

      tasks = updateTask(task)
    } else {
      tasks = addTask(task)
    }

    hideForm()
    renderTasks()
  })

  taskList.addEventListener('click', (event: MouseEvent) => {
    const target = event.target as HTMLElement
    const button = target.closest<HTMLButtonElement>('button[data-action]')

    if (!button) return

    const id = Number(button.dataset.id)
    const action = button.dataset.action
    const selectedTask = tasks.find((task) => task.id === id)

    if (!selectedTask) return

    if (action === 'delete') {
      if (confirm('Yakin ingin menghapus tugas ini?')) {
        tasks = deleteTask(id)
        renderTasks()
      }
    }

    if (action === 'status') {
      const newStatus: TaskStatus =
        selectedTask.status === 'Selesai'
          ? 'Belum Selesai'
          : 'Selesai'

      tasks = updateTask({
        ...selectedTask,
        status: newStatus,
      })

      renderTasks()
    }

    if (action === 'edit') {
      editingId = id

      const titleInput = document.querySelector<HTMLInputElement>('#task-title')
      const courseInput = document.querySelector<HTMLInputElement>('#task-course')
      const deadlineInput = document.querySelector<HTMLInputElement>('#task-deadline')
      const formTitle = document.querySelector<HTMLElement>('#form-title')

      if (!titleInput || !courseInput || !deadlineInput) return

      titleInput.value = selectedTask.title
      courseInput.value = selectedTask.course
      deadlineInput.value = selectedTask.deadline

      if (formTitle) formTitle.textContent = 'Edit Tugas'

      showForm()
    }
  })

  renderTasks()
}

export { initializeTaskApp }
