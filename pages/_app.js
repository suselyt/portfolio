import "@/styles/globals.css";
import { useState } from "react";
import Navbar from '@/components/Navbar'
import Footer from "@/components/Footer";

export default function App({ Component, pageProps }) {
  const [darkMode, setDarkMode] = useState(true)

  return (
    <div className={darkMode ? 'dark bg-black' : 'bg-pink-50'}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Component {...pageProps} darkMode={darkMode} />
      <Footer darkMode={darkMode} />
    </div>
  )
}