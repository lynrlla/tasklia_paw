import './style.css'
import { initializeTaskApp } from './taskApp'
import { appName, appVersion } from './types'

const APP_NAME = import.meta.env.VITE_APP_NAME || appName
const APP_VERSION = import.meta.env.VITE_APP_VERSION || String(appVersion)

const app = document.querySelector<HTMLDivElement>('#app')

if (!app) {
  throw new Error('Elemen aplikasi tidak ditemukan!')
}

app.innerHTML = `
  <header class="header">
    <div class="brand">
      <span class="brand-icon">T</span>
      <span>TaskLia</span>
    </div>
    <span class="header-label">Personal Task Manager</span>
  </header>

  <main class="container">
    <section class="welcome">
      <p class="eyebrow">MY STUDY SPACE</p>
      <h1>Kelola Tugas Kuliahmu</h1>
      <p class="welcome-text">
        Catat tugas, atur prioritas, dan selesaikan satu per satu.
      </p>
    </section>

    <section class="summary">
      <div class="summary-card">
        <span>Total Tugas</span>
        <strong id="total-tasks">0</strong>
      </div>
      <div class="summary-card">
        <span>Belum Selesai</span>
        <strong id="pending-tasks">0</strong>
      </div>
      <div class="summary-card">
        <span>Selesai</span>
        <strong id="completed-tasks">0</strong>
      </div>
    </section>

    <section class="task-section">
      <div class="section-heading">
        <div>
          <h2>Daftar Tugas</h2>
          <p>Semua tugas kuliahmu ada di sini.</p>
        </div>
        <button id="add-task-btn" class="add-button">
          + Tambah Tugas
        </button>
      </div>

      <div id="form-container" class="form-container" hidden>
        <h3 id="form-title">Tambah Tugas</h3>

        <form id="task-form">
          <div class="form-group">
            <label for="task-title">Nama Tugas</label>
            <input
              type="text"
              id="task-title"
              placeholder="Contoh: Membuat makalah"
              required
            />
          </div>

          <div class="form-group">
            <label for="task-course">Mata Kuliah</label>
            <input
              type="text"
              id="task-course"
              placeholder="Contoh: Pengembangan Aplikasi Web"
              required
            />
          </div>

          <div class="form-group">
            <label for="task-deadline">Deadline</label>
            <input type="date" id="task-deadline" required />
          </div>

          <div class="form-actions">
            <button type="submit" class="add-button">
              Simpan Tugas
            </button>
            <button type="button" id="cancel-button" class="cancel-button">
              Batal
            </button>
          </div>
        </form>
      </div>

      <div id="task-list" class="task-list">
        <div class="empty-state">
          <span>Belum ada tugas</span>
          <p>Tambahkan tugas kuliah pertamamu!</p>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <p>Made with care by Lia · ${APP_NAME} v${APP_VERSION}</p>
  </footer>
`

initializeTaskApp()
