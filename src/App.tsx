import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Network,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_HISTORY,
  GALLERY_PHOTOS,
  PROFILE,
  PROJECT_TABS,
  SKILL_TOPICS,
  TEACHING_EXPERIENCES,
  WEB_PROJECTS,
  type GalleryPhoto,
  type ProjectCategory,
  type SkillTopicItem,
  type WebProjectItem,
} from './data/zulhamData';
import { Navbar } from './components/Navbar';
import { EditorialImage } from './components/EditorialImage';
import { ProjectMockup } from './components/ProjectMockup';
import { ProjectModal } from './components/ProjectModal';
import { GalleryLightbox } from './components/GalleryLightbox';
import { CvModal } from './components/CvModal';
import { ContactSection } from './components/ContactSection';

function renderSkillIcon(name: SkillTopicItem['iconName'], color: string) {
  const props = { className: 'w-5 h-5', style: { color }, strokeWidth: 2 };
  switch (name) {
    case 'code':
      return <Code2 {...props} />;
    case 'network':
      return <Network {...props} />;
    case 'cpu':
      return <Cpu {...props} />;
    case 'database':
      return <Database {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
  }
}

const FOOTER_LINKS = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#pendidikan', label: 'Pendidikan' },
  { href: '#pengalaman', label: 'Pengalaman' },
  { href: '#keahlian', label: 'Keahlian' },
  { href: '#proyek', label: 'Proyek' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#kontak', label: 'Kontak' },
];

export default function App() {
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('semua');
  const [selectedProject, setSelectedProject] = useState<WebProjectItem | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const visibleProjects = useMemo(() => {
    if (projectFilter === 'semua') return WEB_PROJECTS;
    return WEB_PROJECTS.filter((item) => item.category === projectFilter);
  }, [projectFilter]);

  return (
    <div id="beranda" className="min-h-screen bg-white text-[#0f1115] flex flex-col">
      <Navbar onOpenCv={() => setCvModalOpen(true)} />

      <main className="flex-1">
        {/* 1. HERO UTAMA — Kartu Monokrom Modern + Aksen Merah (hanya foto dan nama) */}
        <section
          aria-label="Hero utama"
          className="relative bg-white overflow-hidden min-h-[82vh] md:min-h-[86vh] flex items-center justify-center pt-28 pb-16 md:pt-32 md:pb-20"
        >
          {/* Ultra-subtle atmospheric radial white-to-alabaster wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(220,28,40,0.045),transparent_58%)]"
          />

          <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-10 flex flex-col items-center">
            {/* Monochrome Arch Card + Vivid Red Corner Accents */}
            <div className="group relative flex flex-col items-center">
              {/* Subtle offset thin architectural outline behind arch */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 translate-x-3 -translate-y-2 rounded-t-[999px] rounded-b-[48px] border border-slate-200/90"
              />

              {/* Crisp vivid crimson accent — top-right corner */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 -right-3 md:-right-5 w-16 h-16 md:w-20 md:h-20 rounded-tr-[28px] rounded-bl-[24px] rounded-tl-[8px] rounded-br-[8px] bg-[#dc1c28] shadow-[0_12px_30px_rgba(220,28,40,0.28)]"
              />

              {/* Crisp vivid crimson accent bar — bottom-left edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-16 md:bottom-20 -left-4 md:-left-6 w-3 h-16 md:w-3.5 md:h-20 rounded-full bg-[#dc1c28]"
              />

              {/* Framed Monochrome Arch Portrait */}
              <div className="relative z-10 w-[268px] sm:w-[320px] md:w-[368px] aspect-[3/4] rounded-t-[999px] rounded-b-[42px] bg-white p-2.5 border border-slate-200 shadow-[0_24px_70px_rgba(15,17,21,0.09)]">
                <div className="relative w-full h-full overflow-hidden rounded-t-[999px] rounded-b-[34px] bg-[#f4f5f7]">
                  <EditorialImage
                    src={PROFILE.heroPortrait}
                    alt={PROFILE.heroPortraitAlt}
                    fallbackTitle={PROFILE.fullName}
                    className="w-full h-full object-cover object-top grayscale contrast-[1.08] brightness-[1.02] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-[1.025]"
                  />
                  {/* Soft bottom white fade so overlapping typography stays crisp */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/70 to-transparent"
                  />
                </div>
              </div>

              {/* Bold Name crossing the bottom edge of the monochrome frame */}
              <h1 className="relative z-20 -mt-11 sm:-mt-12 md:-mt-14 px-5 py-1.5 text-center text-[clamp(2.65rem,7.2vw,5.4rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#0f1115] select-none">
                <span className="drop-shadow-[0_2px_16px_rgba(255,255,255,0.95)]">
                  {PROFILE.firstName}
                </span>{' '}
                <span className="text-[#dc1c28] drop-shadow-[0_2px_16px_rgba(255,255,255,0.95)]">
                  {PROFILE.lastName}
                </span>
              </h1>
            </div>
          </div>
        </section>

        {/* 2. TENTANG SAYA — Paragraf singkat diadaptasi sebagai Guru Informatika */}
        <section id="tentang" className="bg-white border-t border-slate-100 py-20 md:py-28">
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left candid photo framed with red geometric backdrop */}
              <div className="lg:col-span-5 relative flex justify-center">
                <div className="relative w-full max-w-[420px]">
                  <div
                    aria-hidden="true"
                    className="absolute -right-3 bottom-4 w-36 h-48 rounded-[32px] bg-[#dc1c28] rotate-12"
                  />
                  <div className="relative z-10 aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-[#f7f8fa] shadow-md border border-slate-100">
                    <EditorialImage
                      src={PROFILE.aboutPhoto}
                      alt={PROFILE.aboutPhotoAlt}
                      fallbackTitle={PROFILE.fullName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Clean crisp stat badge echoing reference */}
                  <div className="relative z-20 -mt-10 ml-4 inline-flex items-center gap-3.5 bg-white px-5 py-3.5 rounded-2xl border border-slate-100 shadow-lg">
                    <div className="w-10 h-10 rounded-full bg-[#dc1c28] text-white flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-[#0f1115] leading-tight">
                        PPG Informatika
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                        UNM · 2024–2025
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right copy */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-xs font-bold tracking-wide text-[#dc1c28] mb-2">
                    Tentang Saya
                  </p>
                  <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#0f1115] text-balance">
                    Pendidik Informatika dengan latar belakang rekayasa web.
                  </h2>
                </div>

                <p className="text-[15px] md:text-base leading-[1.8] text-slate-600 max-w-2xl">
                  {PROFILE.aboutParagraph}
                </p>

                <div className="grid grid-cols-3 gap-6 pt-2 max-w-lg border-t border-slate-100">
                  {PROFILE.aboutHighlights.map((item) => (
                    <div key={item.label} className="pt-4">
                      <p className="text-2xl font-extrabold text-[#0f1115] tabular-nums">
                        {item.value}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">{item.label}</p>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <a
                    href="#kontak"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#dc1c28] hover:bg-[#b91520] rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    Mari Berkolaborasi
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. HISTORY PENDIDIKAN (SMK, S1, PPG) + SERTIFIKAT KOMPETENSI */}
        <section
          id="pendidikan"
          className="bg-[#f7f8fa] border-y border-slate-200/70 py-20 md:py-24"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10 space-y-12">
            <div className="max-w-xl space-y-2.5">
              <p className="text-xs font-bold tracking-wide text-[#dc1c28]">
                Pendidikan &amp; Sertifikasi
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#0f1115] text-balance">
                Riwayat pendidikan dan sertifikat kompetensi.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Education Timeline Cards */}
              <div className="lg:col-span-7 space-y-4">
                {EDUCATION_HISTORY.map((edu) => (
                  <article
                    key={edu.id}
                    className="bg-white rounded-2xl border border-slate-200/90 p-6 md:p-7 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6 transition-shadow hover:shadow-sm"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#fff1f2] text-[#dc1c28] flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                        <span className="font-semibold text-[#dc1c28] tabular-nums">
                          {edu.period}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{edu.level}</span>
                      </div>
                      <h3 className="text-lg font-bold text-[#0f1115]">{edu.institution}</h3>
                      <p className="text-sm font-medium text-slate-700">{edu.major}</p>
                      <p className="text-sm leading-relaxed text-slate-600 pt-1">
                        {edu.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              {/* Certification Card */}
              <div className="lg:col-span-5 space-y-4">
                {CERTIFICATIONS.map((cert) => (
                  <article
                    key={cert.id}
                    className="bg-[#0b0d12] text-white rounded-2xl p-7 md:p-8 relative overflow-hidden space-y-5"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -top-10 w-36 h-36 rounded-full bg-[#dc1c28]/25 blur-xl"
                    />
                    <div className="relative z-10 flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-[#dc1c28] text-white flex items-center justify-center">
                        <Award className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-[#fca5a5] tabular-nums">
                        Sertifikasi · {cert.year}
                      </span>
                    </div>
                    <div className="relative z-10 space-y-2">
                      <h3 className="text-xl font-bold leading-snug">{cert.title}</h3>
                      <p className="text-sm font-medium text-slate-200">{cert.program}</p>
                      <p className="text-xs leading-relaxed text-slate-400">{cert.organizer}</p>
                    </div>
                    <p className="relative z-10 text-sm leading-relaxed text-slate-300 pt-3 border-t border-white/10">
                      {cert.description}
                    </p>
                  </article>
                ))}

                <div className="bg-white rounded-2xl border border-slate-200/90 p-6 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#0f1115] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Basis Pendidikan &amp; Karier</p>
                    <p className="text-sm font-bold text-[#0f1115] mt-0.5">{PROFILE.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. PENGALAMAN MENGAJAR */}
        <section id="pengalaman" className="bg-white py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="max-w-xl space-y-2.5 mb-10">
              <p className="text-xs font-bold tracking-wide text-[#dc1c28]">
                Pengalaman Mengajar
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#0f1115] text-balance">
                Praktik pembelajaran dan pendampingan teknis.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {TEACHING_EXPERIENCES.map((exp) => (
                <article
                  key={exp.id}
                  className="bg-white rounded-2xl border border-slate-200 p-7 md:p-8 flex flex-col justify-between space-y-5 hover:border-slate-300 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                      <span className="font-bold text-[#dc1c28] tabular-nums">{exp.period}</span>
                      <span aria-hidden="true">·</span>
                      <span>{exp.location}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#0f1115] leading-snug">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-slate-600 mt-1">{exp.context}</p>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600">{exp.summary}</p>
                  </div>

                  <ul className="space-y-2 pt-4 border-t border-slate-100 text-sm text-slate-700 list-disc pl-5 marker:text-[#dc1c28]">
                    {exp.points.map((pt) => (
                      <li key={pt} className="leading-relaxed">
                        {pt}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. KEAHLIAN & TOPIK INFORMATIKA — mirroring reference's Skills row */}
        <section
          id="keahlian"
          className="bg-[#f7f8fa] border-y border-slate-200/70 py-20 md:py-24"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-4 space-y-4">
                <p className="text-xs font-bold tracking-wide text-[#dc1c28]">
                  Keahlian &amp; Topik Ajar
                </p>
                <h2 className="text-3xl font-extrabold tracking-tight text-[#0f1115] leading-tight text-balance">
                  Kompetensi Informatika yang siap diajarkan.
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  Mencakup materi inti kurikulum Informatika sekolah menengah serta keterampilan praktis pengembangan aplikasi web dan jaringan komputer.
                </p>
                <div className="pt-2">
                  <a
                    href="#proyek"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#dc1c28] border border-[#dc1c28] hover:bg-[#dc1c28] hover:text-white rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    Lihat Proyek
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {SKILL_TOPICS.map((skill) => (
                  <article
                    key={skill.id}
                    className="bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between gap-4 hover:shadow-sm transition-shadow"
                  >
                    <div className="space-y-3">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: skill.accentTint }}
                      >
                        {renderSkillIcon(skill.iconName, skill.iconColor)}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-[#0f1115]">{skill.title}</h3>
                        <p className="text-xs text-slate-500 mt-0.5">{skill.subtitle}</p>
                      </div>
                      <p className="text-xs leading-relaxed text-slate-600">{skill.topics}</p>
                    </div>

                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full ${skill.barWidth} bg-[#dc1c28] rounded-full`} />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. HISTORY PROYEK WEBSITE (TIK) — All 8 real projects */}
        <section id="proyek" className="bg-white py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-xl space-y-2">
                <p className="text-xs font-bold tracking-wide text-[#dc1c28]">
                  Portofolio Website
                </p>
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#0f1115] text-balance">
                  History proyek website berbasis TIK.
                </h2>
                <p className="text-sm text-slate-600">
                  Kumpulan {WEB_PROJECTS.length} aplikasi dan sistem informasi berbasis web yang pernah dikembangkan. Klik kartu untuk melihat rincian proyek.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter kategori proyek"
                className="flex flex-wrap items-center gap-1 p-1 bg-[#f7f8fa] border border-slate-200/80 rounded-full self-start md:self-auto"
              >
                {PROJECT_TABS.map((tab) => {
                  const isActive = projectFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setProjectFilter(tab.id)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#dc1c28] text-white'
                          : 'text-slate-600 hover:text-[#0f1115]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {visibleProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="group text-left bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col hover:shadow-md hover:border-slate-300 transition-all duration-200"
                >
                  <div className="h-36 w-full overflow-hidden">
                    <ProjectMockup theme={project.theme} title={project.title} />
                  </div>

                  <div className="p-4 flex items-start justify-between gap-3 flex-1">
                    <div className="min-w-0 space-y-1">
                      <h3 className="text-sm font-bold text-[#0f1115] leading-snug group-hover:text-[#dc1c28] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                        {project.shortSubtitle}
                      </p>
                    </div>
                    <span className="w-7 h-7 rounded-full bg-[#fff1f2] text-[#dc1c28] group-hover:bg-[#dc1c28] group-hover:text-white flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 7. SEDIKIT GALERI FOTO */}
        <section
          id="galeri"
          className="bg-[#f7f8fa] border-y border-slate-200/70 py-20 md:py-24"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="max-w-xl space-y-2 mb-10">
              <p className="text-xs font-bold tracking-wide text-[#dc1c28]">Galeri Foto</p>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#0f1115] text-balance">
                Dokumentasi singkat aktivitas Informatika.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {GALLERY_PHOTOS.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setSelectedPhoto(photo)}
                  className="group text-left bg-white rounded-2xl border border-slate-200/90 overflow-hidden hover:shadow-md transition-all"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <EditorialImage
                      src={photo.src}
                      alt={photo.alt}
                      fallbackTitle={photo.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-bold text-[#0f1115] group-hover:text-[#dc1c28] transition-colors">
                      {photo.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{photo.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 8. KONTAK (Obsidian red-accent banner + clean contact grid) */}
        <ContactSection />
      </main>

      {/* 9. FOOTER — Matching reference layout */}
      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="max-w-6xl mx-auto px-6 md:px-10 space-y-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <a href="#beranda" className="inline-flex items-center gap-2.5">
              <span className="font-extrabold text-xl tracking-tighter leading-none">
                <span className="text-[#dc1c28]">Z</span>
                <span className="text-[#0f1115]">A</span>
              </span>
              <span className="text-sm font-bold text-[#0f1115]">{PROFILE.fullName}</span>
            </a>

            <nav
              aria-label="Navigasi footer"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600"
            >
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#dc1c28] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Kirim email ke Zulham Abidin"
                className="w-9 h-9 rounded-full bg-[#f7f8fa] border border-slate-200 text-slate-600 hover:bg-[#dc1c28] hover:border-[#dc1c28] hover:text-white flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="#form-kontak"
                aria-label="Hubungi via telepon atau formulir"
                className="w-9 h-9 rounded-full bg-[#f7f8fa] border border-slate-200 text-slate-600 hover:bg-[#dc1c28] hover:border-[#dc1c28] hover:text-white flex items-center justify-center transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
            <p>© 2026 {PROFILE.fullName}. Seluruh hak cipta dilindungi.</p>
            <p>{PROFILE.roleLabel}</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        projects={visibleProjects}
        onClose={() => setSelectedProject(null)}
        onSelect={setSelectedProject}
      />
      <GalleryLightbox
        photo={selectedPhoto}
        photos={GALLERY_PHOTOS}
        onClose={() => setSelectedPhoto(null)}
        onSelect={setSelectedPhoto}
      />
      <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}
