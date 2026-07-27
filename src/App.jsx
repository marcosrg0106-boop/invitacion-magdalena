import { useEffect, useState } from "react";
import { Cake, Clock3, MapPinHouse } from "lucide-react";

export default function App() {
  // ⚠️ Ajustado: coincide con la fecha real del evento (1 de Agosto 2026, 6:00 PM)
  const targetDate = new Date("2026-08-01T18:00:00");

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    done: false,
  });

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, done: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds, done: false });
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center overflow-hidden p-4 md:p-10 relative">
      {/* GLOW DE FONDO */}
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,_rgba(225,29,60,0.35),transparent_70%)] blur-2xl"></div>
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,_rgba(225,29,60,0.25),transparent_70%)] blur-2xl"></div>
      <div className="absolute inset-0 opacity-[0.04] bg-[repeating-linear-gradient(45deg,_#fff_0px,_#fff_1px,_transparent_1px,_transparent_14px)]"></div>

      {/* CONTENEDOR */}
      <div className="relative z-10 w-full max-w-5xl overflow-hidden rounded-[28px] border border-[#3a1018] bg-[#0d0607] shadow-[0_30px_80px_rgba(225,29,60,0.15)]">
        {/* ZIGZAG DECORATIVO */}
        <div className="absolute top-10 right-6 md:right-10 text-[#e11d3c] opacity-20 text-6xl leading-none select-none pointer-events-none rotate-12">
          ⚡
        </div>
        <div className="absolute bottom-10 left-6 md:left-10 text-[#e11d3c] opacity-20 text-6xl leading-none select-none pointer-events-none -rotate-12">
          ⚡
        </div>

        <div className="px-6 py-14 md:px-16 md:py-20 text-center relative">
          {/* EYEBROW */}
          <p className="uppercase tracking-[8px] text-[#e11d3c] text-xs md:text-sm font-bold mb-6">
            ✦ Estás invitado ✦
          </p>

          {/* SELLO DE FECHA (estilo "Day 15 SEP") */}
          <div className="inline-flex flex-col items-center justify-center w-24 h-24 md:w-28 md:h-28 rounded-2xl border-2 border-[#e11d3c] bg-black -rotate-6 shadow-[0_0_25px_rgba(225,29,60,0.4)] mb-8">
            <span className="text-[10px] tracking-widest text-[#e11d3c] font-bold uppercase">
              Sábado
            </span>
            <span className="text-4xl md:text-5xl font-black text-white leading-none mt-1">
              01
            </span>
            <span className="text-xs md:text-sm tracking-widest text-[#e11d3c] font-bold uppercase">
              AGO
            </span>
          </div>

          {/* TITULO ESTILO BANNER "ROTO" */}
          <div className="relative mx-auto max-w-3xl">
            <div
              className="mx-auto bg-gradient-to-r from-[#8b0e1f] via-[#e11d3c] to-[#8b0e1f] py-6 md:py-9 px-4 md:px-10 -rotate-1 shadow-[0_15px_40px_rgba(225,29,60,0.35)]"
              style={{
                clipPath:
                  "polygon(1% 8%, 12% 0%, 30% 4%, 48% 0%, 65% 5%, 82% 0%, 99% 7%, 100% 92%, 88% 100%, 70% 95%, 52% 100%, 34% 96%, 15% 100%, 0% 91%)",
              }}
            >
              <h1 className="text-5xl md:text-8xl font-black uppercase leading-[0.95] text-white tracking-tight drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
                Happy
                <br />
                20 años
              </h1>
            </div>
          </div>

          {/* NOMBRE */}
          <h2 className="mt-10 text-4xl md:text-7xl italic font-serif text-transparent bg-clip-text bg-gradient-to-b from-[#ffd166] to-[#c8901f]">
            ArturFest
          </h2>

          {/* FECHA / HORA */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[#d8b8bd]">
            <p className="flex items-center gap-2 text-lg md:text-xl font-medium">
              <Cake className="w-5 h-5 md:w-6 md:h-6 text-[#e11d3c]" />
              1 de Agosto de 2026
            </p>
            <p className="flex items-center gap-2 text-lg md:text-xl font-medium">
              <Clock3 className="w-5 h-5 md:w-6 md:h-6 text-[#e11d3c]" />
              6:00 PM
            </p>
          </div>

          {/* DIVISOR ZIGZAG */}
          <div className="mt-12 flex items-center justify-center gap-2 text-[#3a1018] text-2xl select-none">
            <span>▲</span><span>▼</span><span>▲</span><span>▼</span><span>▲</span><span>▼</span><span>▲</span>
          </div>

          {/* CONTADOR */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-5">
            {timeLeft.done ? (
              <div className="col-span-2 md:col-span-4 rounded-2xl border-2 border-[#e11d3c] bg-black/60 py-8 px-6">
                <p className="text-3xl md:text-4xl font-black uppercase text-[#e11d3c] tracking-wide">
                  ¡Es hoy! 🎉
                </p>
              </div>
            ) : (
              [
                { label: "Días", value: timeLeft.days },
                { label: "Horas", value: timeLeft.hours },
                { label: "Minutos", value: timeLeft.minutes },
                { label: "Segundos", value: timeLeft.seconds },
              ].map((item, index) => (
                <div
                  key={index}
                  className="relative rounded-2xl border border-[#3a1018] bg-black/60 p-5 md:p-6 shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:-translate-y-1 hover:border-[#e11d3c] transition-all duration-300"
                >
                  <h3 className="text-4xl md:text-6xl font-black text-[#e11d3c] drop-shadow-[0_0_12px_rgba(225,29,60,0.5)]">
                    {String(item.value).padStart(2, "0")}
                  </h3>
                  <p className="mt-2 uppercase tracking-[3px] text-[#8a6a70] text-xs md:text-sm font-semibold">
                    {item.label}
                  </p>
                </div>
              ))
            )}
          </div>

          {/* MENSAJE */}
          <div className="mt-16 rounded-2xl border border-[#3a1018] bg-black/40 p-8 md:p-12">
            <p className="mx-auto max-w-2xl text-center text-[#ffd166] font-serif italic text-xl md:text-2xl leading-relaxed">
              "Los mejores recuerdos nunca empiezan con un
              <span className="not-italic"> "me fui temprano"</span>."
            </p>
          </div>

          {/* UBICACION */}
          <div className="mt-16">
            <h3 className="flex items-center justify-center gap-3 text-2xl md:text-3xl font-black uppercase tracking-wide text-white">
              <MapPinHouse className="w-7 h-7 md:w-8 md:h-8 text-[#e11d3c]" />
              Dirección del evento
            </h3>
            <p className="mt-5 text-[#d8b8bd] text-base md:text-xl leading-8">
              Alianza Popular, Córdoba Ver.
              <br />
              
            </p>

            <a
            href="https://maps.app.goo.gl/ntFpZi4zDgDnF9N66"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-xl bg-[#e11d3c] px-10 py-5 text-base md:text-lg font-bold uppercase tracking-wide text-white shadow-[0_10px_30px_rgba(225,29,60,0.4)] transition-all duration-300 hover:scale-105 hover:bg-[#c8152f]"
            >
               Ver ubicación en Google Maps
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}