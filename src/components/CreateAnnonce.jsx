import { useState } from "react";

const categories = [
  "Plomberie",
  "Électricité",
  "Mécanique",
  "Beauté",
  "Ménage",
  "Jardinage",
  "Livraison",
  "Baby sitting",
  "maçonnerie",
  "Peinture",
  "Charpenterie",
  "Autre",
];

const wilayas = [
  "Alger",
  "Chlef",
  "Oran",
  "Blida",
  "Annaba",
  "Constantine",
  "Tlemcen",
  "Sétif",
  "Béjaïa",
  "Batna",
  "Djelfa",
  "Sidi Bel Abbès",
  "Tiaret",
  "Tizi Ouzou",
  "Skikda",
  "Biskra",
  "Béchar",
  "Bouira",
  "Tamanrasset",
  "Tébessa",
  "Médéa",
  "Mostaganem",
  "M'Sila",
  "Mascara",
  "Ouargla",
  "El Bayadh",
  "Illizi",
  "Bordj Bou Arréridj",
  "Boumerdès",
  "El Tarf",
  "Tindouf",
  "Tissemsilt",
  "El Oued",
  "Khenchela",
  "Souk Ahras",
  "Tipaza",
  "Mila",
  "Aïn Defla",
  "Naâma",
  "Aïn Témouchent",
  "Ghardaïa",
  "Relizane",
];

export default function CreateAnnonce() {
  const [form, setForm] = useState({
    category: "",
    title: "",
    description: "",
    phone: "",
    wilaya: "",
    commune: "",
    price: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-[#0b1220] to-[#14213d] p-4">
      <div className="w-full max-w-xl bg-[#0f172a] text-white p-8 rounded-2xl shadow-xl border border-gray-700">
        <h1 className="text-2xl font-bold text-center mb-6">
          🛠️ Créer une annonce
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Category */}
          <select
            name="category"
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-[#020617] border border-gray-600 focus:outline-none"
          >
            <option>Choisir catégorie</option>
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>

          {/* Title */}
          <input
            type="text"
            name="title"
            placeholder="Titre*"
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-[#020617] border border-gray-600 focus:outline-none"
          />

          {/* Description */}
          <textarea
            name="description"
            placeholder="Description*"
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-[#020617] border border-gray-600 focus:outline-none"
          />

          {/* Phone */}
          <input
            type="text"
            name="phone"
            placeholder="Téléphone*"
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-[#020617] border border-gray-600 focus:outline-none"
          />

          {/* Wilaya */}
          <select
            name="wilaya"
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-[#020617] border border-gray-600 focus:outline-none"
          >
            <option>Choisir wilaya</option>
            {wilayas.map((w) => (
              <option key={w}>{w}</option>
            ))}
          </select>

          {/* Commune */}
          <input
            type="text"
            name="commune"
            placeholder="Commune*"
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-[#020617] border border-gray-600 focus:outline-none"
          />

          {/* Price */}
          <input
            type="number"
            name="price"
            placeholder="Prix (DA)*"
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-[#020617] border border-gray-600 focus:outline-none"
          />

          {/* Image Upload */}
          <div className="w-full">
            <label className="block mb-2 text-sm text-gray-400">Image</label>

            <div
              onClick={() => document.getElementById("imageInput").click()}
              className="w-full h-40 border-2 border-dashed border-gray-600 rounded-lg flex items-center justify-center cursor-pointer overflow-hidden bg-[#020617] hover:border-yellow-400 transition"
            >
              {form.image ? (
                <img
                  src={form.image}
                  alt="preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-gray-500 text-sm">
                  Cliquez pour ajouter une image (Optionnel)
                </span>
              )}
            </div>

            <input
              id="imageInput"
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  setForm({ ...form, image: URL.createObjectURL(file) });
                }
              }}
              className="hidden"
            />
          </div>

          {/* Submit */}
          <button className="w-full py-3 rounded-lg bg-linear-to-r from-yellow-400 to-orange-500 text-black font-semibold hover:opacity-90 transition cursor-pointer">
            Publier l'annonce
          </button>
        </form>
      </div>
    </div>
  );
}
