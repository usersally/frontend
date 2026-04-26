"use client";

import { Icon } from "@iconify/react";
import { useState } from "react";

export default function Navbar({
  showLinks = true,
  showAuth = true,
  showSidebar = true,
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [filters, setFilters] = useState({
    wilaya: "",
    category: "",
  });

  const wilayas = [
    "Alger",
    "Oran",
    "Blida",
    "Constantine",
    "Chlef",
    "Annaba",
    "Setif",
    "Tlemcen",
    "Bejaia",
    "Sidi Bel Abbes",
    "Batna",
    "Tizi Ouzou",
    "Skikda",
    "Biskra",
    "Tiaret",
    "Bechar",
    "Jijel",
    "Guelma",
    "Medea",
    "Mostaganem",
    "Ouargla",
    "Relizane",
    "Naama",
    "Tindouf",
    "Tipaza",
    "M'Sila",
    "Ain Defla",
    "Tamanghasset",
    "Saida",
    "Ghriss",
    "El Oued",
    "Khenchela",
    "Souk Ahras",
    "Illizi",
    "Bordj Bou Arreridj",
    "Boumerdes",
    "El Tarf",
    "Mila",
    "Adrar",
    "Tissemsilt",
    "El Bayadh",
    "In Salah",
    "In Guezzam",
    "Touggourt",
    "Djanet",
    "El Meniaa",
  ];
  const categories = [
    "Beauté",
    "Plomberie",
    "Électricité",
    "Peinture",
    "Mécanique",
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 flex items-center justify-between h-20">
        {/* ☰ MENU (Home only) */}
        {showSidebar && (
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="mr-3 p-2 rounded-lg bg-gray-100"
          >
            <Icon icon="mdi:menu" className="text-xl text-gray-900" />
          </button>
        )}

        {/* LOGO */}
        <a href="/" className="flex items-center gap-2">
          <span className="bg-orange-500 text-white rounded-lg w-8 h-8 flex items-center justify-center font-bold">
            F
          </span>
          <span className="text-2xl font-bold text-gray-900">
            Fix<span className="text-orange-500">It</span>
          </span>
        </a>

        {/* LINKS (Home only) */}
        {showLinks && (
          <ul className="hidden md:flex items-center gap-6">
            <li>
              <a href="#home" className="text-gray-600 hover:text-orange-500">
                Accueil
              </a>
            </li>
            <li>
              <a
                href="#services"
                className="text-gray-600 hover:text-orange-500"
              >
                Services
              </a>
            </li>
            <li>
              <a href="#about" className="text-gray-600 hover:text-orange-500">
                Pourquoi nous
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="text-gray-600 hover:text-orange-500"
              >
                Contact
              </a>
            </li>
          </ul>
        )}

        {/* SEARCH BAR (always visible) */}
        <div className="hidden md:flex items-center border border-orange-400 rounded-full px-3 py-1">
          <Icon icon="mdi:magnify" className="text-xl text-gray-500 mr-2" />
          <input
            type="search"
            placeholder="Catégoryie,wilaya,prix ..."
            className="outline-none w-40"
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="hidden md:flex items-center gap-3">
          {/* CREATE (Home only) */}

          <a
            href="/create-annonce"
            className="border border-orange-500 text-orange-500 font-semibold px-4 py-2 rounded-lg hover:bg-orange-50 transition"
          >
            Créer une annonce
          </a>

          {/* LOGIN or AVATAR */}
          {showAuth ? (
            <a
              href="/login"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-2 rounded-lg transition"
            >
              Login
            </a>
          ) : (
            <a
              href="/profile"
              className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold"
            >
              U
            </a>
          )}
        </div>
      </nav>

      {/* 🌫 overlay */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-black/40 z-40"
        />
      )}

      {/* 🧭 SIDEBAR (HOME ONLY STYLE) */}
      {showSidebar && (
        <div
          className={`fixed top-0 left-0 h-full w-80 bg-white z-50 shadow-xl transform transition-transform duration-300
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="p-5 border-b">
            <h2 className="text-lg font-bold text-orange-500">
              Filtrer les résultats
            </h2>
          </div>

          <div className="p-5 space-y-4 text-sm">
            <p className="font-semibold text-gray-700">Filtres </p>

            <input
              className="w-full border p-2 rounded"
              placeholder="Prix min"
            />
            <input
              className="w-full border p-2 rounded"
              placeholder="Prix max"
            />
          </div>

          <div className=" w-70 ml-5 space-y-4 ">
            <select
              value={filters.wilaya}
              onChange={(e) =>
                setFilters({ ...filters, wilaya: e.target.value })
              }
              className="w-full border p-2 rounded"
            >
              <option value="">Toutes les wilayas</option>
              {wilayas.map((w) => (
                <option key={w}>{w}</option>
              ))}
            </select>

            <select
              value={filters.category}
              onChange={(e) =>
                setFilters({ ...filters, category: e.target.value })
              }
              className="w-full border p-2 rounded"
            >
              <option value="">Toutes les catégories</option>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="absolute bottom-0 w-full p-5 border-t">
            <button className="w-full bg-orange-500 text-white py-3 rounded-lg">
              Appliquer
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
