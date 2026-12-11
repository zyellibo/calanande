'use client';

import {
  ArrowRight,
  CheckCircle2,
  Coffee,
  Eye,
  EyeOff,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Truck,
  User,
} from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

import { useHydrated } from '@/hooks/use-hydrated';
import { Link, useRouter } from '@/i18n/navigation';
import { useStorefrontStore } from '@/stores';

import { GoogleIcon } from '../BrandIcons';

export function LoginView() {
  const router = useRouter();
  const hydrated = useHydrated();
  const user = useStorefrontStore((s) => s.user);
  const login = useStorefrontStore((s) => s.login);
  const quickDemoLogin = useStorefrontStore((s) => s.quickDemoLogin);
  const setAccountModalOpen = useStorefrontStore((s) => s.setAccountModalOpen);

  const activeUser = hydrated ? user : null;
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const res = login(identifier, password);
    if (!res.ok) {
      setError(res.error || 'Gagal masuk.');
      return;
    }
    router.push('/cart');
  };

  const handleForgotPassword = () => {
    const cleanId = identifier.trim();
    if (!cleanId) {
      setError('Masukkan email atau nomor WhatsApp Anda terlebih dahulu untuk reset kata sandi.');
      return;
    }
    setError('');
    toast.success(`Link reset kata sandi dikirim ke ${cleanId}.`);
  };

  const benefits = [
    {
      icon: <MapPin size={16} />,
      title: 'Alamat otomatis saat checkout',
      desc: 'Simpan detail penerima dan alamat pengiriman untuk transaksi berikutnya.',
    },
    {
      icon: <Truck size={16} />,
      title: 'Pantau status & riwayat pesanan',
      desc: 'Cek nomor pesanan, metode bayar, dan konfirmasi ulang via WhatsApp.',
    },
    {
      icon: <Coffee size={16} />,
      title: 'Preferensi sangrai & pesan ulang',
      desc: 'Simpan level sangrai favorit dan ulangi pesanan lama dalam satu klik.',
    },
  ];

  return (
    <main>
      <section className="bg-surface border-border border-b px-4 py-6 sm:hidden">
        <h1 className="font-display mb-1.5 text-[32px]">Masuk Akun</h1>
        <p className="text-foreground-muted m-0 text-[13px]">
          Masuk langsung untuk simpan alamat &amp; lacak pesanan Anda.
        </p>
      </section>

      <section className="bg-background py-7 pb-10 sm:py-12 sm:pb-16">
        <div className="container-page">
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[1fr_480px] lg:gap-14">
            <div className="hidden sm:block">
              <h1 className="font-display mb-3 text-[44px] leading-[1.1]">
                Masuk ke akun Calanande.
              </h1>
              <p className="text-foreground-muted mb-6 max-w-[680px] text-[15px] leading-relaxed">
                Akses alamat tersimpan, lacak status pengiriman, dan ulangi pesanan kopi favorit
                Anda—langsung masuk tanpa formulir pendaftaran terpisah.
              </p>

              <div className="bg-surface border-border relative mb-4.5 flex min-h-[340px] items-center justify-center overflow-hidden rounded-2xl border p-7">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/images/8caceca8470e00d062098cc6.jpg"
                  alt="Calanande 100% Robusta"
                  className="max-h-[280px] w-full rounded-xl object-cover"
                />
                <div className="bg-card border-border absolute bottom-6 left-6 flex items-center gap-3 rounded-xl border px-4 py-3 shadow-lg">
                  <CheckCircle2 size={20} className="text-primary shrink-0" />
                  <div>
                    <div className="text-foreground text-[13px] font-bold">
                      Pesanan #CLN-1042 · Siap dikirim
                    </div>
                    <div className="text-foreground-muted text-[11.5px]">
                      Toples 680ml + Tumbler 500ml · Lacak otomatis
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-surface border-border flex flex-col gap-4 rounded-2xl border p-5">
                {benefits.map((b) => (
                  <div key={b.title} className="flex items-start gap-3.5">
                    <div className="bg-card border-border text-primary flex size-9.5 shrink-0 items-center justify-center rounded-lg border">
                      {b.icon}
                    </div>
                    <div>
                      <div className="text-foreground text-[13.5px] font-bold">{b.title}</div>
                      <div className="text-foreground-muted text-[12.5px]">{b.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border-border rounded-[20px] border p-4.5 shadow-xs sm:p-8">
              {activeUser ? (
                <div className="px-1 py-3 text-center">
                  <div className="bg-sage border-border-sage text-primary mx-auto mb-3.5 flex size-14 items-center justify-center rounded-full border">
                    <User size={24} />
                  </div>
                  <h2 className="font-display mb-1.5 text-[28px]">
                    Sudah Masuk sebagai {activeUser.name}
                  </h2>
                  <p className="text-foreground-muted mb-5.5 text-[13.5px]">
                    {activeUser.email} · {activeUser.whatsapp}
                  </p>
                  <div className="flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => setAccountModalOpen(true)}
                      className="bg-primary text-primary-foreground border-primary hover:bg-primary-hover inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-full border text-sm font-semibold"
                    >
                      <User size={16} />
                      <span>Kelola Alamat &amp; Lacak Pesanan</span>
                    </button>
                    <Link
                      href="/cart"
                      className="bg-card border-border text-foreground hover:border-primary inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border text-[13.5px] font-medium"
                    >
                      <ShoppingBag size={16} className="text-primary" />
                      <span>Buka Keranjang Belanja</span>
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  <div className="mb-5">
                    <h2 className="font-display mb-1 text-[28px]">Masuk</h2>
                    <p className="text-foreground-muted m-0 text-[13px]">
                      Masukkan email atau nomor WhatsApp Anda untuk langsung masuk.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="mb-4 flex flex-col gap-1.5">
                      <label
                        htmlFor="login-id"
                        className="text-foreground text-[13px] font-semibold"
                      >
                        Email atau Nomor WhatsApp
                      </label>
                      <input
                        id="login-id"
                        type="text"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        placeholder="nama@email.com atau 0812xxxxxxxx"
                        className="border-border bg-background text-foreground focus:border-primary focus:bg-card h-[43px] w-full rounded-lg border px-3.5 text-[13.5px] outline-none"
                      />
                    </div>

                    <div className="mb-4 flex flex-col gap-1.5">
                      <div className="flex items-center justify-between">
                        <label
                          htmlFor="login-pass"
                          className="text-foreground text-[13px] font-semibold"
                        >
                          Kata Sandi
                        </label>
                        <button
                          type="button"
                          onClick={handleForgotPassword}
                          className="text-primary border-none bg-transparent p-0 text-xs font-semibold"
                        >
                          Lupa kata sandi?
                        </button>
                      </div>
                      <div className="relative">
                        <input
                          id="login-pass"
                          type={showPass ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Minimal 6 karakter"
                          className="border-border bg-background text-foreground focus:border-primary focus:bg-card h-[43px] w-full rounded-lg border pr-10 pl-3.5 text-[13.5px] outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPass((v) => !v)}
                          aria-label="Tampilkan atau sembunyikan kata sandi"
                          className="text-foreground-muted absolute top-1/2 right-2.5 inline-flex -translate-y-1/2 border-none bg-transparent"
                        >
                          {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>

                    {error && <p className="text-destructive mb-3 text-[12.5px]">{error}</p>}

                    <button
                      type="submit"
                      className="bg-primary text-primary-foreground border-primary hover:bg-primary-hover inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border text-sm font-semibold transition-colors"
                    >
                      <span>Masuk ke Akun</span>
                      <ArrowRight size={16} />
                    </button>
                  </form>

                  <div className="text-foreground-muted before:bg-border after:bg-border my-4.5 flex items-center gap-3 text-xs before:h-px before:flex-1 after:h-px after:flex-1">
                    atau masuk instan dengan
                  </div>

                  <div className="mb-4 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        quickDemoLogin('Google');
                        router.push('/cart');
                      }}
                      className="border-border bg-background text-foreground hover:border-primary hover:bg-card inline-flex h-[42px] items-center justify-center gap-2 rounded-lg border text-[13px] font-semibold"
                    >
                      <GoogleIcon size={16} />
                      <span>Google</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        quickDemoLogin('WhatsApp OTP');
                        router.push('/cart');
                      }}
                      className="border-border bg-background text-foreground hover:border-primary hover:bg-card inline-flex h-[42px] items-center justify-center gap-2 rounded-lg border text-[13px] font-semibold"
                    >
                      <MessageCircle size={16} className="text-primary" />
                      <span>WhatsApp OTP</span>
                    </button>
                  </div>

                  <p className="text-foreground-muted m-0 text-center text-xs leading-normal">
                    Anda juga dapat langsung berbelanja di{' '}
                    <Link href="/cart" className="text-primary font-bold underline">
                      Keranjang Belanja
                    </Link>{' '}
                    tanpa harus masuk terlebih dahulu.
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="mt-5 sm:hidden">
            <div className="bg-surface border-border flex flex-col gap-4 rounded-2xl border p-5">
              {benefits.map((b) => (
                <div key={`m-${b.title}`} className="flex items-start gap-3.5">
                  <div className="bg-card border-border text-primary flex size-9.5 shrink-0 items-center justify-center rounded-lg border">
                    {b.icon}
                  </div>
                  <div>
                    <div className="text-foreground text-[13.5px] font-bold">{b.title}</div>
                    <div className="text-foreground-muted text-[12.5px]">{b.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
LoginView.displayName = 'LoginView';
