import {
  FileText,
  FolderArchive,
  MapPin,
  Music,
  Newspaper,
  Radio,
  ShieldAlert,
  Users,
  Wallet,
} from 'lucide-react';
import type { WebProjectItem } from '../data/zulhamData';

interface ProjectMockupProps {
  theme: WebProjectItem['theme'];
  title: string;
}

export function ProjectMockup({ theme, title }: ProjectMockupProps) {
  switch (theme) {
    case 'rfid':
      return (
        <div className="relative h-full w-full bg-[#0f1115] p-4 flex flex-col justify-between overflow-hidden text-white">
          <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-[#dc1c28]/25 blur-xl" />
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span className="inline-flex items-center gap-1.5 font-medium text-white">
              <Radio className="w-3.5 h-3.5 text-[#dc1c28]" />
              Absensi RFID
            </span>
            <span className="tabular-nums">07:14 WIB</span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-2">
            <div className="col-span-2 bg-white/10 rounded-lg p-2.5 border border-white/10 space-y-1.5">
              <div className="h-1.5 w-16 rounded-full bg-[#dc1c28]" />
              <div className="h-1.5 w-full rounded-full bg-white/30" />
              <div className="h-1.5 w-4/5 rounded-full bg-white/20" />
            </div>
            <div className="bg-[#dc1c28] rounded-lg p-2 flex flex-col items-center justify-center text-center">
              <span className="text-base font-bold tabular-nums leading-none">98%</span>
              <span className="text-[9px] text-white/80 mt-0.5">Hadir</span>
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-full rounded bg-white/10" />
            <div className="h-2 w-3/4 rounded bg-white/10" />
          </div>
        </div>
      );

    case 'pelanggaran':
      return (
        <div className="h-full w-full bg-[#f7f8fa] p-4 flex flex-col justify-between border-b border-slate-100">
          <div className="bg-white rounded-lg border border-slate-200 p-3 shadow-xs space-y-2.5 flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#0f1115]">
                <ShieldAlert className="w-3.5 h-3.5 text-[#dc1c28]" />
                Rekap Poin BK
              </span>
              <span className="text-[9px] font-semibold text-[#dc1c28] bg-[#fff1f2] px-1.5 py-0.5 rounded">
                Laporan
              </span>
            </div>
            <div className="space-y-2">
              {[
                { label: 'Kedisiplinan', width: 'w-4/5', tone: 'bg-[#dc1c28]' },
                { label: 'Kehadiran', width: 'w-3/5', tone: 'bg-[#0f1115]' },
                { label: 'Pembinaan', width: 'w-2/5', tone: 'bg-slate-300' },
              ].map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="flex justify-between text-[9px] text-slate-500">
                    <span>{row.label}</span>
                    <span className="tabular-nums">•</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${row.width} ${row.tone} rounded-full`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'dana-desa':
      return (
        <div className="h-full w-full bg-[#131720] p-4 flex flex-col justify-between text-white">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold">
              <Wallet className="w-3.5 h-3.5 text-[#dc1c28]" />
              Dana Desa
            </span>
            <span className="text-[9px] text-slate-400">TA 2025</span>
          </div>
          <div className="flex items-end gap-2 h-16 mt-2">
            {[42, 68, 55, 86, 74, 92].map((height, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-t-sm transition-transform"
                style={{
                  height: `${height}%`,
                  backgroundColor: idx === 5 ? '#dc1c28' : idx === 3 ? '#f87171' : 'rgba(255,255,255,0.2)',
                }}
              />
            ))}
          </div>
          <div className="flex items-center justify-between text-[9px] text-slate-400 pt-2 border-t border-white/10">
            <span>Anggaran</span>
            <span className="text-white font-semibold tabular-nums">Realisasi 92%</span>
          </div>
        </div>
      );

    case 'paduan-suara':
      return (
        <div className="relative h-full w-full bg-gradient-to-br from-[#dc1c28] to-[#7f1d1d] p-4 flex flex-col justify-between text-white overflow-hidden">
          <div className="absolute -bottom-8 -right-8 w-28 h-28 rounded-full border-[14px] border-white/10" />
          <div className="flex items-center justify-between">
            <Music className="w-4 h-4 text-white/90" />
            <span className="text-[9px] font-medium text-white/80">UNM Makassar</span>
          </div>
          <div className="space-y-1 relative z-10">
            <p className="text-xs font-bold leading-tight">UKM Paduan Suara</p>
            <p className="text-[10px] text-white/80">Profil · Agenda · Dokumentasi</p>
          </div>
          <div className="flex gap-1.5 relative z-10">
            <div className="h-1.5 w-8 rounded-full bg-white" />
            <div className="h-1.5 w-5 rounded-full bg-white/40" />
            <div className="h-1.5 w-5 rounded-full bg-white/40" />
          </div>
        </div>
      );

    case 'edocument':
      return (
        <div className="h-full w-full bg-[#f4f5f8] p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#0f1115]">
              <FolderArchive className="w-3.5 h-3.5 text-[#dc1c28]" />
              Arsip E-Document
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 flex-1">
            {['Surat Masuk', 'Surat Keluar', 'SK Resmi', 'Lampiran'].map((doc, idx) => (
              <div
                key={doc}
                className="bg-white rounded-md border border-slate-200 p-2 flex flex-col justify-between"
              >
                <FileText
                  className={`w-3.5 h-3.5 ${idx === 0 ? 'text-[#dc1c28]' : 'text-slate-400'}`}
                />
                <span className="text-[9px] font-medium text-slate-700 truncate">{doc}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'pariwisata':
      return (
        <div className="relative h-full w-full bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#dc1c28]/80 p-4 flex flex-col justify-between text-white overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold">
              <MapPin className="w-3.5 h-3.5 text-[#fca5a5]" />
              Soppeng
            </span>
            <span className="text-[9px] text-white/75">Direktori</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 my-2">
            <div className="h-12 rounded-md bg-white/20 backdrop-blur-xs border border-white/15" />
            <div className="h-12 rounded-md bg-white/30 backdrop-blur-xs border border-white/20" />
            <div className="h-12 rounded-md bg-white/15 backdrop-blur-xs border border-white/15" />
          </div>
          <p className="text-[11px] font-bold tracking-tight">E-Pariwisata Daerah</p>
        </div>
      );

    case 'majalah':
      return (
        <div className="h-full w-full bg-[#fffaf8] p-4 flex flex-col justify-between border-b border-slate-100">
          <div className="flex items-center justify-between border-b border-slate-900 pb-1.5">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-tight text-[#0f1115]">
              <Newspaper className="w-3.5 h-3.5 text-[#dc1c28]" />
              Majalah Nusantara
            </span>
            <span className="text-[9px] text-slate-500">Edisi Digital</span>
          </div>
          <div className="grid grid-cols-5 gap-2 mt-2 flex-1">
            <div className="col-span-3 rounded bg-[#0f1115] p-2 flex flex-col justify-end">
              <div className="h-1.5 w-10 bg-[#dc1c28] rounded-full mb-1" />
              <div className="h-1.5 w-full bg-white/80 rounded-full" />
            </div>
            <div className="col-span-2 flex flex-col gap-1.5 justify-center">
              <div className="h-1.5 w-full bg-slate-300 rounded-full" />
              <div className="h-1.5 w-4/5 bg-slate-300 rounded-full" />
              <div className="h-1.5 w-full bg-slate-200 rounded-full" />
              <div className="h-1.5 w-3/5 bg-slate-200 rounded-full" />
            </div>
          </div>
        </div>
      );

    case 'osis':
    default:
      return (
        <div className="h-full w-full bg-[#ffffff] p-4 flex flex-col justify-between border-b border-slate-100">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#0f1115]">
              <Users className="w-3.5 h-3.5 text-[#dc1c28]" />
              Portal OSIS
            </span>
            <span className="w-2 h-2 rounded-full bg-[#dc1c28]" aria-hidden="true" />
          </div>
          <div className="bg-[#f7f8fa] rounded-lg p-3 border border-slate-200/80 space-y-2 my-2">
            <div className="h-2 w-24 rounded-full bg-[#0f1115]" />
            <div className="h-1.5 w-full rounded-full bg-slate-300" />
            <div className="h-1.5 w-2/3 rounded-full bg-slate-200" />
          </div>
          <div className="flex items-center justify-between text-[9px] text-slate-500">
            <span>Program Kerja</span>
            <span className="font-semibold text-[#dc1c28] truncate max-w-[120px]">{title}</span>
          </div>
        </div>
      );
  }
}
