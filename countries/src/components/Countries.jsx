import axios from "axios";
import React from "react";
import { useState, useEffect } from "react";
import { IoMoonSharp } from "react-icons/io5";

export default function Countries() {
  const [data, setData] = useState([]);
  const [dark, setDark] = useState(false);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");


  const getData = async () => {
    setLoading(true);
    try {
      const result = await axios.get(
        `https://restcountries.com/v3.1/all?fields=name,flags,capital,population,currencies`,
      );
      setData(result.data);
      console.log(result.data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (

    <div className={`min-h-screen ${dark ? "dark" : ""}  bg-gray-50 dark:bg-[#202c37] transition-colors duration-300`}>
      <header className="bg-white dark:bg-[#2b3945] dark:text-white shadow-md py-6 px-4 md:px-16 mb-8 lg:mb-12">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-[#111517] dark:text-white text-lg md:text-2xl font-extrabold tracking-tight">
            Where in the world?
          </h1>

          <button
            onClick={() => setDark((prev) => !prev)}
            className="flex cursor-pointer items-center gap-2 font-semibold text-sm md:text-base text-[#111517] dark:text-white hover:opacity-70 transition-opacity"
          >
            <IoMoonSharp />
            Dark Mode
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-16">
        <div className="flex flex-col md:flex-row md:justify-between gap-8 mb-12">
          <div className="relative group w-full md:max-w-md">
            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
              <svg
                className="w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                />
              </svg>
            </div>
        <input
  placeholder="Search for a country..."
  className="w-full pl-16 pr-6 py-4 bg-white dark:bg-[#2b3945] dark:text-white rounded-lg shadow-md outline-none border-none text-sm focus:ring-2 focus:ring-blue-400 transition-all"
  name="search"
  type="search"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

          </div>

          <select className="px-6 py-4 bg-white dark:bg-[#2b3945] dark:text-white rounded-lg shadow-md border-none outline-none text-sm w-52">
            <option value="">Filter by Region</option>
            <option value="africa">Africa</option>
            <option value="america">America</option>
            <option value="asia">Asia</option>
            <option value="europe">Europe</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 lg:gap-16 pb-12">
        {data.length > 0 ? (
  data
    .filter((country) =>
      country.name.common
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .map((country, index) => (

              <div
                key={index}
                className="bg-white dark:bg-[#2b3945] dark:text-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all cursor-pointer group"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img  
                    src={country.flags.svg}
                    alt={country.name.common}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-7">
                  <h2 className="font-extrabold text-xl mb-4 truncate">
                    {country.name.common}
                  </h2>
                  <div className="space-y-1.5 text-sm">
                    <p>
                      <span className="font-semibold">Population:</span>{" "}
                      {country.population.toLocaleString()}
                    </p>
                    <p>
                      <span className="font-semibold">Region:</span>{" "}
                      {country.region || "N/A"}
                    </p>
                    <p>
                      <span className="font-semibold">Capital:</span>{" "}
                      {country.capital ? country.capital[0] : "No Capital"}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <p className="text-xl font-medium text-gray-500">
                Ma'lumot topilmadi...
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
