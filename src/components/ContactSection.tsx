import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/zulhamData';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Mohon masukkan nama Anda.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Mohon masukkan alamat email yang valid.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Pesan minimal 10 karakter.';
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="kontak" className="bg-white py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 md:px-10 space-y-10">
        {/* Signature Obsidian Banner with Red Geometric Accents matching reference */}
        <div className="relative overflow-hidden rounded-[24px] bg-[#0b0d12] px-8 py-10 md:px-14 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Decorative red rounded shapes echoing reference */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 -bottom-14 w-44 h-44 rounded-[36px] bg-[#dc1c28] opacity-85 rotate-12"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 -top-16 w-28 h-28 rounded-full bg-[#dc1c28]/35 blur-md"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -bottom-16 w-48 h-48 rounded-[36px] bg-[#dc1c28]/80 -rotate-12"
          />

          <div className="relative z-10 max-w-xl">
            <p className="text-xs font-semibold text-[#fca5a5] mb-2">Mari Berkolaborasi</p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight text-balance">
              Punya kebutuhan pembelajaran TIK atau proyek website?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              Terbuka untuk kesempatan mengajar, kolaborasi pendidikan Informatika, maupun pengembangan aplikasi web.
            </p>
          </div>

          <a
            href="#form-kontak"
            className="relative z-10 inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#dc1c28] hover:bg-[#b91520] rounded-full transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            Hubungi Saya
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Clean White Contact Grid */}
        <div
          id="form-kontak"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-2 items-start"
        >
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="text-xl font-bold text-[#0f1115]">Informasi Kontak</h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                Hubungi langsung melalui email atau kirim pesan singkat melalui formulir di samping.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#f7f8fa] border border-slate-200/80">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#fff1f2] text-[#dc1c28] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-slate-500">Email</p>
                    <p className="text-sm font-semibold text-[#0f1115] truncate">{PROFILE.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-full hover:border-[#dc1c28] hover:text-[#dc1c28] transition-colors whitespace-nowrap shrink-0"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#dc1c28]" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Tersalin' : 'Salin'}
                </button>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-[#f7f8fa] border border-slate-200/80">
                <div className="w-10 h-10 rounded-xl bg-[#fff1f2] text-[#dc1c28] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-slate-500">Telepon / WhatsApp</p>
                  <p className="text-sm font-semibold text-[#0f1115] tabular-nums">{PROFILE.phoneDisplay}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-[#f7f8fa] border border-slate-200/80">
                <div className="w-10 h-10 rounded-xl bg-[#fff1f2] text-[#dc1c28] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-slate-500">Domisili</p>
                  <p className="text-sm font-semibold text-[#0f1115]">{PROFILE.location}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 md:p-8 shadow-xs">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#fff1f2] text-[#dc1c28] flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-lg font-bold text-[#0f1115]">Pesan berhasil dikirim</h4>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Terima kasih, {name}. Pesan Anda telah tercatat dan dapat ditindaklanjuti melalui {email}.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold text-[#dc1c28] bg-[#fff1f2] hover:bg-rose-100 rounded-full transition-colors"
                >
                  Kirim pesan lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold text-slate-800 mb-1.5">
                      Nama Lengkap
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      placeholder="Masukkan nama Anda"
                      className={`w-full px-4 py-2.5 text-sm bg-[#f7f8fa] border rounded-xl text-[#0f1115] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#dc1c28]/20 focus:border-[#dc1c28] transition-colors ${
                        errors.name ? 'border-rose-500' : 'border-slate-200'
                      }`}
                    />
                    {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold text-slate-800 mb-1.5">
                      Email
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder="nama@email.com"
                      className={`w-full px-4 py-2.5 text-sm bg-[#f7f8fa] border rounded-xl text-[#0f1115] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#dc1c28]/20 focus:border-[#dc1c28] transition-colors ${
                        errors.email ? 'border-rose-500' : 'border-slate-200'
                      }`}
                    />
                    {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="c-msg" className="block text-xs font-semibold text-slate-800 mb-1.5">
                    Pesan
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                    }}
                    placeholder="Tuliskan pesan atau keperluan kolaborasi Anda..."
                    className={`w-full px-4 py-2.5 text-sm bg-[#f7f8fa] border rounded-xl text-[#0f1115] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#dc1c28]/20 focus:border-[#dc1c28] transition-colors resize-y ${
                      errors.message ? 'border-rose-500' : 'border-slate-200'
                    }`}
                  />
                  {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message}</p>}
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-[#dc1c28] hover:bg-[#b91520] rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    Kirim Pesan
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
