import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  const calonPeserta = [
{ nama: 'Tariq', nilaiUjian: 85 },
{ nama: 'Ziyad', nilaiUjian: 60 },
{ nama: 'Aisyah', nilaiUjian: 92 },
{ nama: 'Fulan', nilaiUjian: 70 },
{ nama: 'Khadijah', nilaiUjian: 88 }
];

// Tugas 1
const pesertaLolos = calonPeserta.filter(peserta => peserta.nilaiUjian >= 80 )
console.log("misi 1", pesertaLolos)


// Tugas 2
const daftarNamaLolos = pesertaLolos.map(lolos => lolos.nama)
console.log("Daftar Peserta Lulus", daftarNamaLolos)

  return (
    <>
      
    </>
  )
}

export default App
