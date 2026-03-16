# Todo App

## Informasi Mahasiswa
- Nama : Rafa Umar Abdus Syakur
- NIM : 2410501045

## Deskripsi Aplikasi
Aplikasi terbuat menggunakan React Native untuk membuat tugas yang membantu mencatat, mengelola, dan memantau progres aktivitas harian. Pengguna dapat menambah tugas, menandai selesai atau belum, menghapus tugas, serta menghapus semua item yang sudah selesai. Selain itu tersedia mode gelap atau terang, menambahkan deadline untuk tugas, filter (All/Active/Done), drag & reorder tugas, dan sorting berdasarkan prioritas (Overdue/Today/Upcoming) untuk mengatur urutan todo sesuai kebutuhan.

## Fitur yang Diimplementasikan
- Implementasi `TodoReducer` untuk mengelola data todo dan `ThemeConntext` untuk mengelola mode yang digunakan user
- Penggunaan `useReducer` pada `TodoContext` melalui `TodoProvider`
- Custom hook `useTodos()` dengan fitur filter todo dan `useTheme()` dengan tombol toggle mode gelap/terang
- Komponen `TodoItem`, `AddTodoForm`, dan `FilterBar`
- Persist data todo dan tema user menggunakan `AsyncStorage`
- `HomeScreen` menggabungkan semua komponen dan hooks
- Dark Mode: toggle terang/gelap mode menggunakan Context API terpisah
- Due Date: menambahkan tanggal deadline pada setiap todo item
- Drag & Reorder: mengubah urutan todo menggunakan `react-native-reanimated`
- Priority: sorting berdasarkan prioritas (Overdue/Today/Upcoming)

## Screenshot

### Light Mode
<p align="center">
  <img width="250" alt="light-mode" src="https://github.com/user-attachments/assets/eaeb8eee-c559-4b9c-bd3d-f1f457f5e070" />
</p>

### Dark Mode
<p align="center">
  <img width="250" alt="dark-mode" src="https://github.com/user-attachments/assets/f4107c25-68a1-4dd2-8a45-4f26c79544c0" />
</p>

## Cara Menjalankan
```bash
npm install && npx expo start
```
