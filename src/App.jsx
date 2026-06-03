import { useEffect, useState } from "react";

export default function App() {

const targetDate = new Date("2026-06-06T16:30:00");
 
const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {

    const interval = setInterval(() => {

      const now = new Date();
      const difference = targetDate - now;

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({
        days,
        hours,
        minutes,
        seconds,
      });

    }, 1000);

    return () => clearInterval(interval);

  }, []);

  return (

    <div className="min-h-screen bg-gradient-to-br from-[#fdf3f3] via-[#fff7f8] to-[#f8d7df] flex items-center justify-center overflow-hidden p-4 md:p-10 relative">

      {/* FONDO */}

      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top_right,_rgba(255,192,203,0.4),transparent_35%)]"></div>

      {/* CONTENEDOR */}

      <div className="relative z-10 w-full max-w-5xl overflow-hidden rounded-[45px] border border-[#ecd5d9] bg-white/70 shadow-[0_20px_60px_rgba(0,0,0,0.15)] backdrop-blur-xl">

        {/* FLORES */}

        <div className="absolute top-6 left-6 text-[90px] opacity-5 select-none pointer-events-none">
          🌸
        </div>

        <div className="absolute top-6 right-6 text-[90px] opacity-5 select-none pointer-events-none rotate-12">
          🌸
        </div>

        <div className="absolute bottom-6 left-6 text-[90px] opacity-5 select-none pointer-events-none -rotate-12">
          🌸
        </div>

        <div className="absolute bottom-6 right-6 text-[90px] opacity-5 select-none pointer-events-none">
          🌸
        </div>

        {/* CONTENIDO */}

        <div className="px-6 py-12 md:px-20 md:py-16 text-center">

          {/* ENCABEZADO */}

          <p className="uppercase tracking-[10px] text-[#b78b55] text-sm md:text-base font-light">

            ✨ ESTÁS INVITADO ✨

          </p>

          {/* TITULO */}

          <h1 className="mt-6 text-5xl md:text-8xl font-black leading-none">

            <span className="bg-gradient-to-b from-[#fff6cc] via-[#d4a437] to-[#fff1a8] bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(212,164,55,0.55)]">

              HAPPY

            </span>

            <br />

            <span className="bg-gradient-to-b from-[#fff6cc] via-[#d4a437] to-[#fff1a8] bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(212,164,55,0.55)]">

              50 YEARS OLD

            </span>

          </h1>

          {/* NOMBRE */}

          <h2 className="mt-8 text-4xl md:text-7xl italic font-serif text-[#9b3557]">

            Magdalena Garcia

          </h2>

          {/* FECHA */}

          <div className="mt-8 space-y-3 text-[#6e4d55]">

            <p className="text-2xl">
              🎂 6 de Junio de 2026
            </p>

            <p className="text-xl">
              🕕 4:30:00 PM
            </p>

          </div>

          {/* CONTADOR */}

          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-5">

            {[
              { label: "Días", value: timeLeft.days },
              { label: "Horas", value: timeLeft.hours },
              { label: "Minutos", value: timeLeft.minutes },
              { label: "Segundos", value: timeLeft.seconds },
            ].map((item, index) => (

              <div
                key={index}
                className="rounded-3xl border border-[#ead7db] bg-white/80 p-6 shadow-lg backdrop-blur-md hover:-translate-y-1 transition-all duration-300"
              >

                <h3 className="text-5xl md:text-6xl font-bold text-[#9b3557]">

                  {item.value}

                </h3>

                <p className="mt-3 uppercase tracking-[4px] text-[#87626b] text-sm">

                  {item.label}

                </p>

              </div>

            ))}

          </div>

          {/* MENSAJE */}

          <div className="mt-16 rounded-[35px] border border-[#e8d4d8] bg-white/60 p-8 md:p-14 shadow-inner backdrop-blur-md">

            <div className="mx-auto max-w-3xl text-center text-[#4f3f45] text-xl md:text-2xl leading-[50px] md:leading-[60px] font-serif italic px-2">

              <p>
                Hoy celebramos la vida de una mujer increíble, llena de amor,
                fortaleza y alegría; una mujer que ante mil adversidades
                siempre encuentra la solución. Mi mamá cumple 50 años y queremos
                compartir este momento tan especial con las personas que han sido
                parte de su historia.
              </p>

              <p className="mt-8">
                Han sido cinco décadas de recuerdos, enseñanzas, sonrisas y
                momentos inolvidables que merecen festejarse en grande. Será una
                noche para agradecer, abrazar, bailar y disfrutar juntos de esta
                etapa tan hermosa de su vida.
              </p>

              <p className="mt-10 text-center text-[#b1456f] font-semibold text-2xl md:text-3xl not-italic">

                Tu presencia hará aún más especial esta celebración 💖

              </p>

            </div>

          </div>

          {/* UBICACION */}

          <div className="mt-16">

            <h3 className="text-3xl md:text-4xl font-bold text-[#9b3557]">

              📍 DIRECCIÓN DEL EVENTO

            </h3>

            <p className="mt-6 text-[#5f4b51] text-lg md:text-2xl leading-10">
              Av. 41 1, Huilango 3000, 94557 Córdoba, Ver.
               <br />
               Salon Las Palmas
            </p>
            {/* BOTON */}

            <a
              href="https://www.google.com/maps/place/Salon+Las+Palmas/@18.8926019,-96.9649884,3a,75y,234.47h,87.91t/data=!3m7!1e1!3m5!1sKlyj16SXWam0EgI8TG9hVw!2e0!6shttps:%2F%2Fstreetviewpixels-pa.googleapis.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D2.092366472964187%26panoid%3DKlyj16SXWam0EgI8TG9hVw%26yaw%3D234.4684765718889!7i16384!8i8192!4m14!1m7!3m6!1s0x85c4e4e0156c0ff1:0xb976e9e9e950525a!2sSalon+Las+Palmas!8m2!3d18.8925196!4d-96.9650581!16s%2Fg%2F11fzb1wsh5!3m5!1s0x85c4e4e0156c0ff1:0xb976e9e9e950525a!8m2!3d18.8925196!4d-96.9650581!16s%2Fg%2F11fzb1wsh5?entry=ttu&g_ep=EgoyMDI2MDUzMS4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-block rounded-full bg-gradient-to-r from-[#9b3557] to-[#c85b84] px-10 py-5 text-lg md:text-xl text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_30px_rgba(155,53,87,0.4)]"
            >
              🌸 VER UBICACIÓN EN GOOGLE MAPS
            </a>

          </div>

        </div>

      </div>

    </div>

  );
}