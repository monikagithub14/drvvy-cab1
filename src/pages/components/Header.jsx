import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fullbody sticky top-0 z-50 bg-white shadow">
      <div className="flex justify-between items-center px-4 py-3">
        
        <figure className="flex items-center">
          <img
            src="/images/logo.png"
            alt="Logo"
            className="h-[auto] w-[95px] object-contain"
          />
        </figure>

        <nav className="hidden md:flex items-center gap-6 font-medium">
          <a href="#home">Home</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#features">Features</a>
          <a href="#about">About Us</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>

          <button className="bg-[#CDFF00] px-6 py-3 rounded-lg font-bold">
            Download App
          </button>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white shadow-lg">
          
          <ul className="flex flex-col gap-4 px-6 py-5 font-medium">
            <a href="#homem" onClick={() => setOpen(false)}>Home</a>
            <a href="#how-it-works" onClick={() => setOpen(false)}>How It Works</a>
            <a href="#features" onClick={() => setOpen(false)}>Features</a>
            <a href="#about" onClick={() => setOpen(false)}>About Us</a>
            <a href="#pricing" onClick={() => setOpen(false)}>Pricing</a>
            <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
          </ul>

        </div>
      )}
    </header>
  );
}
