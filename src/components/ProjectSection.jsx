import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import BrandGuidelines from "../assets/Brand-Guidelines.png";
import Emoney from "../assets/E-money.png";
import EndySport from "../assets/Endy-Sport.png";
import PressureSampah from "../assets/Pressure-Sampah.png";
import LaundryBlues from "../assets/Laundry-Blues.png";
import PijatIn from "../assets/Pijatin.png";
import AmbilPaket from "../assets/Ambil-Paket.png";
import PustakaSyabab from "../assets/Pustaka-Syabab.png";

const simrsProjects = [
  {
    id: "simrs-erm",
    category: "Enterprise Systems",
    badge: "PT Indo Techno Medic • SIMRS",
    title: "Electronic Medical Records (ERM)",
    desc: "Developed and standardized clinical assessment forms, inpatient/outpatient medical records, and legal PDF printouts with strict relational PostgreSQL schemas.",
    tags: ["CodeIgniter 3", "HMVC", "PostgreSQL", "PDF"],
    accent: "from-teal-500/20 to-cyan-500/10",
    icon: (
      <svg className="w-7 h-7 text-teal-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    id: "simrs-tte",
    category: "Enterprise Systems",
    badge: "PT Indo Techno Medic • Security",
    title: "TTE BSrE & Healthcare Bridging",
    desc: "Integrated BSrE (BSSN) electronic signatures and QR verification on medical documents, alongside BPJS (VClaim, Antrean, E-Klaim) and SatuSehat Kemkes APIs.",
    tags: ["BSrE TTE", "BPJS API", "SatuSehat", "REST"],
    accent: "from-cyan-500/20 to-indigo-500/10",
    icon: (
      <svg className="w-7 h-7 text-cyan-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    id: "simrs-laporan",
    category: "Enterprise Systems",
    badge: "PT Indo Techno Medic • Analytics",
    title: "Dynamic Hospital Reporting Engine",
    desc: "Built and maintained configurable dynamic reports and unit registers across 37+ hospital units with multi-parameter filtering and PDF/Excel export.",
    tags: ["PostgreSQL", "JSON Config", "Excel", "mPDF"],
    accent: "from-emerald-500/20 to-teal-500/10",
    icon: (
      <svg className="w-7 h-7 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    id: "simrs-epasien",
    category: "Enterprise Systems",
    badge: "PT Indo Techno Medic • Portal",
    title: "E-Pasien & Clinical Modules",
    desc: "Contributed to patient-facing E-Pasien portal and core SIMRS modules including Pelayanan, Pendaftaran, Farmasi, Penunjang, and Audit Casemix.",
    tags: ["PHP", "AJAX", "Bootstrap", "LIS/RIS"],
    accent: "from-sky-500/20 to-teal-500/10",
    icon: (
      <svg className="w-7 h-7 text-sky-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
];

const webProjects = [
  {
    img: PressureSampah,
    category: "Web Apps",
    title: "Website Pressure Sampah",
    desc: "Percentage of Recycling Success — an application to track and assess waste recycling effectiveness.",
    link: "https://medium.com/@ahmadrozaq34/pressure-sampah-sistem-monitoring-efektivitas-daur-ulang-sampah-b3e7f75f15f3",
    tags: ["Web App", "Monitoring"],
  },
  {
    img: Emoney,
    category: "Web Apps",
    title: "Website Keuangan Pribadi",
    desc: "A web-based personal finance application designed to help users manage and track their finances efficiently.",
    link: "https://medium.com/@ahmadrozaq34/e-money-aplikasi-manajemen-keuangan-pribadi-ef527e520498",
    tags: ["Finance", "Dashboard"],
  },
  {
    img: EndySport,
    category: "Web Apps",
    title: "Web E-Commerce UMKM Sepatu",
    desc: "A clean e-commerce & company profile website empowering small businesses (UMKM) for online sales.",
    link: "https://medium.com/@ahmadrozaq34/endy-sport-website-company-profile-umkm-sepatu-olahraga-9b5b3173b1bc",
    tags: ["E-Commerce", "UMKM"],
  },
  {
    img: PustakaSyabab,
    category: "Web Apps",
    title: "E-Commerce Pustaka Syabab",
    desc: "Web-based bookstore e-commerce platform offering a wide collection of literature with fast checkout.",
    link: "https://medium.com/@ahmadrozaq34/e-commerce-pustaka-syabab-3a6e652f21f5",
    tags: ["E-Commerce", "Full-Stack"],
  },
  {
    img: LaundryBlues,
    category: "Web Apps",
    title: "Website Laundry Blues",
    desc: "Online laundry pick-up and delivery ordering platform for seamless customer service.",
    link: "https://drive.google.com/drive/folders/1lbJq-LpKGeU08042w-sykOI8Wcj7DRpR?usp=sharing",
    tags: ["Service App", "UI/UX"],
  },
  {
    img: PijatIn,
    category: "Web Apps",
    title: "Website Pijat.in",
    desc: "Online massage booking web application connecting professional therapists with customers.",
    link: "https://drive.google.com/drive/folders/1lbJq-LpKGeU08042w-sykOI8Wcj7DRpR?usp=sharing",
    tags: ["Booking", "Web App"],
  },
  {
    img: AmbilPaket,
    category: "Web Apps",
    title: "Website Ambil Paket",
    desc: "Courier and package delivery web platform streamlining shipping workflows across destinations.",
    link: "https://drive.google.com/drive/folders/1lbJq-LpKGeU08042w-sykOI8Wcj7DRpR?usp=sharing",
    tags: ["Logistics", "Web App"],
  },
  {
    img: BrandGuidelines,
    category: "UI & Brand",
    title: "Brand Guidelines Design",
    desc: "Logo design and visual brand guidelines crafted for the Pustaka Syabab bookstore.",
    link: "https://drive.google.com/drive/folders/1lbJq-LpKGeU08042w-sykOI8Wcj7DRpR?usp=sharing",
    tags: ["Branding", "Design"],
  },
];

const categories = ["All", "Enterprise Systems", "Web Apps", "UI & Brand"];

const ProjectSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    AOS.init({
      duration: 750,
      easing: "ease-out-cubic",
      once: true,
    });
  }, []);

  const showSimrs = activeCategory === "All" || activeCategory === "Enterprise Systems";
  const filteredWebProjects =
    activeCategory === "All"
      ? webProjects
      : webProjects.filter((p) => p.category === activeCategory);

  return (
    <section id="project" className="py-20 md:py-28 px-2 sm:px-6 md:px-9">
      <div className="max-w-6xl mx-auto w-full">
        <div className="text-center mb-10" data-aos="fade-down">
          <span className="font-mono-code text-xs uppercase tracking-widest text-teal-400">
            Selected Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            My <span className="text-teal-400">Projects</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto mt-3">
            A collection of web applications, enterprise systems (including SIMRS modules at PT Indo
            Techno Medic), and design projects I&apos;ve built.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" data-aos="fade-up">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                activeCategory === cat
                  ? "bg-teal-400/15 text-teal-300 border border-teal-400/40 shadow-sm shadow-teal-500/10"
                  : "bg-slate-900/60 text-slate-400 border border-white/10 hover:text-white hover:border-white/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* SIMRS Enterprise Cards */}
        {showSimrs && (
          <div className="mb-12">
            {activeCategory === "All" && (
              <div className="flex items-center gap-3 mb-5">
                <span className="h-2 w-2 rounded-full bg-teal-400" />
                <h3 className="text-lg sm:text-xl font-semibold text-white">
                  Enterprise Systems (SIMRS)
                </h3>
                <span className="text-xs font-mono-code px-2.5 py-0.5 rounded-full bg-teal-400/10 text-teal-300 border border-teal-400/20">
                  Production
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {simrsProjects.map((item, idx) => (
                <div
                  key={item.id}
                  data-aos="fade-up"
                  data-aos-delay={idx * 80}
                  className="group relative rounded-2xl p-6 bg-slate-900/70 backdrop-blur-md border border-white/10 hover:border-teal-400/40 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                >
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />
                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                        {item.icon}
                      </div>
                      <span className="font-mono-code text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                        {item.badge}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-white mb-2 group-hover:text-teal-300 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-400 leading-relaxed mb-4">{item.desc}</p>

                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-code text-[11px] px-2.5 py-1 rounded-lg bg-slate-950/70 text-teal-300/90 border border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Web & Design Projects */}
        {filteredWebProjects.length > 0 && (
          <div>
            {activeCategory === "All" && (
              <div className="flex items-center gap-3 mb-5">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                <h3 className="text-lg sm:text-xl font-semibold text-white">
                  Web Applications &amp; Design
                </h3>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredWebProjects.map((project, index) => (
                <a
                  key={project.title}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-aos="fade-up"
                  data-aos-delay={(index % 4) * 70}
                  className="group flex flex-col rounded-2xl overflow-hidden bg-slate-900/70 backdrop-blur-md border border-white/10 hover:border-teal-400/40 transition-all duration-300 hover:-translate-y-1.5 shadow-lg"
                >
                  <div className="relative h-44 bg-slate-950/80 p-3 flex items-center justify-center overflow-hidden">
                    <img
                      src={project.img}
                      alt={project.title}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2.5 right-2.5 text-[10px] font-mono-code px-2 py-0.5 rounded-full bg-slate-900/90 border border-white/10 text-slate-300">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex-1 p-4 flex flex-col justify-between">
                    <div>
                      <h4 className="text-base font-semibold text-white mb-1.5 group-hover:text-teal-300 transition-colors">
                        {project.title}
                      </h4>
                      <p className="text-xs text-slate-400 leading-relaxed line-clamp-3 mb-3">
                        {project.desc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-white/5 text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="text-xs font-medium text-teal-400 group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                        View
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectSection;
