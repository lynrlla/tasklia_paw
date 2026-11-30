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


  <section class="technology-section">
    <div class="section-heading">
      <div>
        <p class="eyebrow">PROJECT DOCUMENTATION</p>
        <h2>Teknologi yang Digunakan</h2>
        <p>Mengenal teknologi di balik pengembangan TaskLia.</p>
      </div>
    </div>

    <div class="technology-grid">
      <article class="technology-card">
        <h3>1. Git dan GitHub</h3>
        <p>
          Git digunakan untuk mencatat perubahan kode dan mengelola versi
          aplikasi. GitHub digunakan untuk menyimpan repository secara online.
        </p>
        <p>
          Perintah yang digunakan meliputi git init, add, commit, push,
          pull, branch, dan merge.
        </p>
      </article>

      <article class="technology-card">
        <h3>2. npm</h3>
        <p>
          npm (Node Package Manager) digunakan untuk mengelola package
          dan dependensi proyek.
        </p>
        <p>
          Dependencies dibutuhkan aplikasi, sedangkan devDependencies
          digunakan selama pengembangan. npm juga menjalankan script
          seperti dev, build, dan preview.
        </p>
      </article>

      <article class="technology-card">
        <h3>3. TypeScript</h3>
        <p>
          TypeScript merupakan pengembangan JavaScript dengan sistem tipe
          data untuk membantu mengurangi kesalahan dalam penulisan kode.
        </p>
        <p>
          TaskLia menggunakan string, number, boolean, array, interface,
          type alias, union type, dan generics.
        </p>
      </article>

      <article class="technology-card">
        <h3>4. Vite</h3>
        <p>
          Vite merupakan build tool yang menyediakan server pengembangan
          dan membantu proses pembuatan aplikasi untuk produksi.
        </p>
      </article>

      <article class="technology-card">
        <h3>5. Environment Variables</h3>
        <p>
          Environment variables digunakan untuk menyimpan konfigurasi
          aplikasi di luar kode utama.
        </p>
        <p>
          TaskLia menggunakan file .env dan .env.example untuk konfigurasi
          nama serta versi aplikasi. File .env tidak diunggah ke GitHub.
        </p>
        <p>
          Variabel dengan awalan VITE_ dapat diakses browser sehingga
          tidak boleh berisi informasi rahasia.
        </p>
      </article>

      <article class="technology-card">
        <h3>6. Compiler, Transpiler, dan Bundler</h3>
        <p>
          <strong>Compiler:</strong> memproses kode sumber dan dapat
          melakukan pemeriksaan tipe.
        </p>
        <p>
          <strong>Transpiler:</strong> mengubah TypeScript menjadi JavaScript.
        </p>
        <p>
          <strong>Bundler:</strong> menggabungkan dan mengoptimalkan file
          aplikasi untuk produksi.
        </p>
        <p>
          Pada TaskLia, TypeScript diperiksa menggunakan tsc dan Vite
          menangani proses build aplikasi.
        </p>
      </article>
    </div>
  </section>

  <footer>
    <p>Made with care by Lia · ${APP_NAME} v${APP_VERSION}</p>
  </footer>

`

initializeTaskApp()
