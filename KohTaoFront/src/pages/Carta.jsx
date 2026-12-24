import { useEffect, useMemo, useRef, useState } from 'react';
import { ThumbsUp, Snowflake, Sun, ChefHat, Leaf, WheatOff, MapPin, Clock, Navigation, ArrowRight, Globe, Info } from 'lucide-react';
import { CARTA_DE_EJEMPLO, DESTACADO, SECCIONES, ALERGENOS_AVISO } from '../config/carta';
import { NEGOCIO, MODO_PREAPERTURA, direccionCompleta, mapaComoLlegarUrl } from '../config/negocio';
import { DESARROLLADOR } from '../config/desarrollador';

// ---------- Idioma ----------
const IDIOMAS = ['es', 'en'];
const UI = {
  es: {
    saltar: 'Ir a la carta', ejemplo: 'Carta de ejemplo: los platos, precios y fotos definitivos se publicarán en la apertura.',
    leyenda: 'Leyenda', visitanos: 'Visítanos', ubicacion: 'Ubicación', horario: 'Horario', comoLlegar: 'Cómo llegar',
    proximamente: 'Próxima apertura. ¡Muy pronto!', precios: 'Precios en euros, IVA incluido.', inicio: 'Inicio',
    categorias: 'Categorías de la carta', idioma: 'Idioma', desarrollada: 'Web desarrollada por',
  },
  en: {
    saltar: 'Skip to menu', ejemplo: 'Sample menu: final dishes, prices and photos will be published when we open.',
    leyenda: 'Key', visitanos: 'Visit us', ubicacion: 'Location', horario: 'Opening hours', comoLlegar: 'Get directions',
    proximamente: 'Opening soon!', precios: 'Prices in euros, VAT included.', inicio: 'Home',
    categorias: 'Menu categories', idioma: 'Language', desarrollada: 'Website by',
  },
};

const MARCAS = {
  recomendado: { Icono: ThumbsUp, es: 'Recomendado', en: 'Recommended' },
  casero: { Icono: ChefHat, es: 'Obrador propio', en: 'Baked in-house' },
  invierno: { Icono: Snowflake, es: 'Solo en invierno', en: 'Winter only' },
  verano: { Icono: Sun, es: 'Solo en verano', en: 'Summer only' },
  vegano: { Icono: Leaf, es: 'Vegano', en: 'Vegan' },
  sinGluten: { Icono: WheatOff, es: 'Sin gluten', en: 'Gluten-free' },
};

// La leyenda solo muestra los iconos que aparecen en la carta
const MARCAS_USADAS = new Set(
  SECCIONES.flatMap(s => [...(s.items ?? []), ...(s.bloques ?? []).flatMap(b => b.items)]).flatMap(i => i.marcas ?? []),
);

function idiomaInicial() {
  const param = new URLSearchParams(window.location.search).get('lang');
  if (IDIOMAS.includes(param)) return param;
  const guardado = localStorage.getItem('kohtao-idioma');
  if (IDIOMAS.includes(guardado)) return guardado;
  return navigator.language?.toLowerCase().startsWith('es') ? 'es' : (navigator.language ? 'en' : 'es');
}

// 2.2 -> "2,20" · [1.6, 2.2] -> "1,60 / 2,20" · '+0,50' se deja tal cual
const numero = n => n.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const precioTexto = p => (p == null ? '' : typeof p === 'string' ? p : Array.isArray(p) ? p.map(numero).join(' / ') : numero(p));

// ---------- Piezas ----------
function Marcas({ marcas = [], idioma }) {
  if (!marcas.length) return null;
  return (
    <span className="inline-flex items-center gap-1.5 ml-2 align-middle">
      {marcas.map(m => {
        const marca = MARCAS[m];
        if (!marca) return null;
        const { Icono } = marca;
        return <Icono key={m} size={15} strokeWidth={1.8} className="text-[#d9a95b]" aria-label={marca[idioma]} role="img" />;
      })}
    </span>
  );
}

function Fila({ item, t }) {
  return (
    <li className="flex items-start justify-between gap-4 py-3">
      <div className="min-w-0">
        <p className="text-[17px] leading-snug text-[#f4ece1]">
          {t(item.nombre)}
          <Marcas marcas={item.marcas} idioma={t.idioma} />
        </p>
        {item.descripcion && <p className="text-[15px] leading-snug text-[#b9aa98] mt-0.5">{t(item.descripcion)}</p>}
      </div>
      <p className="shrink-0 text-[17px] tabular-nums text-[#f4ece1] font-medium">{precioTexto(item.precio)}</p>
    </li>
  );
}

function Lista({ items, t }) {
  return <ul className="divide-y divide-white/[0.06]">{items.map((item, i) => <Fila key={i} item={item} t={t} />)}</ul>;
}

function Extras({ extras, t }) {
  return (
    <div className="mt-6 bg-[#c98f45] text-[#2a1c10] px-5 py-4">
      <p className="text-xs font-semibold tracking-[0.25em] uppercase mb-2">{t(extras.titulo)}</p>
      <ul>
        {extras.items.map((item, i) => (
          <li key={i} className="flex justify-between gap-4 py-1.5 text-[15px]">
            <span>{t(item.nombre)}</span>
            <span className="tabular-nums font-medium">{precioTexto(item.precio)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Ficha con foto (o con un fondo con la inicial si aún no hay foto)
function Ficha({ item, t }) {
  return (
    <li className="border border-[#c98f45]/50 p-3 flex flex-col">
      {item.imagen ? (
        <div className="aspect-[4/3] overflow-hidden mb-3">
          <img src={item.imagen} alt={t(item.nombre)} loading="lazy" className="w-full h-full object-cover" />
        </div>
      ) : (
        <div aria-hidden="true" className="h-16 mb-3 bg-[radial-gradient(circle_at_20%_30%,#5a3b1f,#1c140d_70%)] flex items-center px-4">
          <span className="font-script text-4xl text-[#d9a95b]/80">{t(item.nombre).charAt(0)}</span>
        </div>
      )}
      <div className="flex justify-between gap-3">
        <p className="text-[17px] text-[#f4ece1] leading-snug">{t(item.nombre)}<Marcas marcas={item.marcas} idioma={t.idioma} /></p>
        <p className="shrink-0 text-[17px] tabular-nums text-[#f4ece1] font-medium">{precioTexto(item.precio)}</p>
      </div>
      {item.descripcion && <p className="text-[15px] text-[#b9aa98] leading-snug mt-0.5">{t(item.descripcion)}</p>}
      {item.etiqueta && (
        <span className="self-start mt-3 border border-[#8fa07a]/60 text-[#a9b894] text-[11px] tracking-[0.2em] uppercase px-2.5 py-1">
          {t(item.etiqueta)}
        </span>
      )}
    </li>
  );
}

function Seccion({ seccion, t }) {
  return (
    <section id={seccion.id} data-seccion className="scroll-mt-[132px] pt-12">
      <header className="flex items-end justify-between gap-4 border-b border-[#f4ece1]/25 pb-3 mb-1">
        <h2 className="text-[19px] font-semibold tracking-[0.06em] uppercase text-[#d9a95b]">{t(seccion.titulo)}</h2>
        {seccion.subtitulo && <p className="text-sm font-medium text-[#f4ece1] text-right">{t(seccion.subtitulo)}</p>}
      </header>
      {seccion.imagen && (
        <div className="relative mt-4 aspect-[16/7] overflow-hidden">
          <img src={seccion.imagen} alt="" loading="lazy" className="w-full h-full object-cover" style={seccion.encuadre ? { objectPosition: seccion.encuadre } : undefined} />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#16110c]/70 via-transparent to-transparent" />
        </div>
      )}
      {seccion.nota && <p className="text-xs text-[#b9aa98] italic pt-2">{t(seccion.nota)}</p>}

      {seccion.tipo === 'fichas' ? (
        <ul className="grid gap-5 sm:grid-cols-2 pt-4">{seccion.items.map((item, i) => <Ficha key={i} item={item} t={t} />)}</ul>
      ) : seccion.bloques ? (
        seccion.bloques.map((bloque, i) => (
          <div key={i} className={bloque.destacado ? 'mt-6 border-l-2 border-[#c98f45] pl-4' : 'mt-4'}>
            <h3 className="text-xs font-semibold tracking-[0.3em] uppercase text-[#b9aa98] pt-2">{t(bloque.titulo)}</h3>
            <Lista items={bloque.items} t={t} />
          </div>
        ))
      ) : (
        <Lista items={seccion.items} t={t} />
      )}

      {seccion.extras && <Extras extras={seccion.extras} t={t} />}
    </section>
  );
}

// Barra de categorías fija: se desliza en horizontal y marca la sección que estás viendo
function BarraCategorias({ t, activa }) {
  const barra = useRef(null);
  const [hayMas, setHayMas] = useState(true);

  useEffect(() => {
    const enlace = barra.current?.querySelector(`[data-id="${activa}"]`);
    enlace?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [activa]);

  const alDeslizar = () => {
    const el = barra.current;
    if (el) setHayMas(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  return (
    <nav aria-label={t.ui.categorias} className="sticky top-[64px] z-30 bg-[#16110c]/95 backdrop-blur border-b border-white/[0.06]">
      <div className="max-w-3xl mx-auto relative">
        <div ref={barra} onScroll={alDeslizar} className="flex gap-6 overflow-x-auto no-scrollbar px-5 pt-4 pb-3">
          {SECCIONES.map(s => (
            <a key={s.id} href={`#${s.id}`} data-id={s.id}
              aria-current={activa === s.id ? 'true' : undefined}
              className={`shrink-0 text-[15px] pb-1 border-b-2 transition-colors ${activa === s.id ? 'text-[#f4ece1] border-[#c98f45]' : 'text-[#d9a95b] border-transparent hover:text-[#f4ece1]'}`}>
              {t(s.titulo)}
            </a>
          ))}
        </div>
        <div className={`pointer-events-none absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#16110c] to-transparent flex items-center justify-end pr-3 transition-opacity ${hayMas ? 'opacity-100' : 'opacity-0'}`}>
          <ArrowRight size={18} className="text-[#d9a95b]" />
        </div>
      </div>
    </nav>
  );
}

// ---------- Página ----------
export default function Carta() {
  const [idioma, setIdioma] = useState(idiomaInicial);
  const [activa, setActiva] = useState(SECCIONES[0].id);

  // t(texto) traduce; t.idioma y t.ui dan el idioma actual y los textos fijos
  const t = useMemo(() => Object.assign(
    texto => (texto == null ? '' : typeof texto === 'string' ? texto : texto[idioma] ?? texto.es),
    { idioma, ui: UI[idioma] },
  ), [idioma]);

  useEffect(() => {
    document.documentElement.lang = idioma;
    localStorage.setItem('kohtao-idioma', idioma);
  }, [idioma]);

  // Sección visible: la última cuyo título ya ha pasado por debajo de la barra fija
  useEffect(() => {
    const actualizar = () => {
      const secciones = [...document.querySelectorAll('[data-seccion]')];
      let actual = secciones[0]?.id;
      for (const s of secciones) if (s.getBoundingClientRect().top < 160) actual = s.id;
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) actual = secciones.at(-1)?.id;
      setActiva(actual);
    };
    actualizar();
    window.addEventListener('scroll', actualizar, { passive: true });
    return () => window.removeEventListener('scroll', actualizar);
  }, []);

  const anio = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#16110c] text-[#f4ece1] font-carta antialiased">
      <a href="#carta" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 bg-[#c98f45] text-[#2a1c10] px-4 py-2">{t.ui.saltar}</a>

      {/* Cabecera */}
      <header className="sticky top-0 z-40 h-16 bg-[#16110c]/95 backdrop-blur border-b border-white/[0.06]">
        <div className="max-w-3xl mx-auto h-full px-5 flex items-center justify-between">
          <a href="/" aria-label={`${NEGOCIO.nombre} · ${t.ui.inicio}`} className="flex items-center gap-3">
            <img src="/logo-crema.png" alt="" width="40" height="44" className="h-11 w-auto" />
            <span className="leading-none">
              <span className="block text-[15px] font-semibold tracking-[0.35em] text-[#f4ece1]">KOH TAO</span>
              <span className="block font-script text-[22px] text-[#d9a95b] -mt-0.5">café</span>
            </span>
          </a>
          <div role="group" aria-label={t.ui.idioma} className="flex items-center gap-1 text-sm">
            <Globe size={16} className="text-[#d9a95b] mr-1" aria-hidden="true" />
            {IDIOMAS.map(id => (
              <button key={id} type="button" onClick={() => setIdioma(id)} aria-pressed={idioma === id}
                className={`px-2 py-1.5 uppercase tracking-wider ${idioma === id ? 'text-[#f4ece1] font-semibold' : 'text-[#b9aa98] hover:text-[#f4ece1]'}`}>
                {id}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Destacado del mes */}
      <section className="relative overflow-hidden">
        <img src="/videos/hero-cafeteria-poster.webp" alt="" className="absolute inset-0 w-full h-full object-cover object-[50%_35%] opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#16110c] via-[#16110c]/55 to-[#16110c]/10" />
        <div className="relative max-w-3xl mx-auto px-5 pt-40 pb-10 sm:pt-52">
          <span className="inline-block bg-[#6b7a5a]/45 border border-[#8fa07a]/40 text-[#cfd8c2] text-xs font-semibold tracking-[0.3em] uppercase px-3 py-1.5">
            {t(DESTACADO.etiqueta)}
          </span>
          <div className="flex items-baseline justify-between gap-4 mt-3">
            <h1 className="text-3xl sm:text-4xl font-bold text-[#e7b36a]">{t(DESTACADO.titulo)}</h1>
            {DESTACADO.precio != null && <p className="text-xl tabular-nums">{precioTexto(DESTACADO.precio)}</p>}
          </div>
          <p className="text-lg leading-relaxed text-[#f4ece1]/90 mt-2 max-w-xl">{t(DESTACADO.texto)}</p>
        </div>
      </section>

      <BarraCategorias t={t} activa={activa} />

      <main id="carta" className="max-w-3xl mx-auto px-5 pb-6">
        {CARTA_DE_EJEMPLO && (
          <p className="mt-6 flex gap-2 items-start text-sm text-[#b9aa98] border border-white/10 px-4 py-3">
            <Info size={16} className="shrink-0 mt-0.5 text-[#d9a95b]" aria-hidden="true" /> {t.ui.ejemplo}
          </p>
        )}

        {SECCIONES.map(s => <Seccion key={s.id} seccion={s} t={t} />)}

        {/* Leyenda */}
        <section aria-labelledby="leyenda" className="mt-14 border-t border-[#f4ece1]/25 pt-6">
          <h2 id="leyenda" className="text-xs font-semibold tracking-[0.3em] uppercase text-[#b9aa98] mb-4">{t.ui.leyenda}</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-[15px]">
            {Object.entries(MARCAS).filter(([id]) => MARCAS_USADAS.has(id)).map(([id, { Icono, ...nombres }]) => (
              <li key={id} className="flex items-center gap-2.5"><Icono size={17} strokeWidth={1.8} className="text-[#d9a95b]" aria-hidden="true" />{nombres[idioma]}</li>
            ))}
          </ul>
          <p className="text-sm text-[#b9aa98] mt-6">{t(ALERGENOS_AVISO)}</p>
          <p className="text-sm text-[#b9aa98] mt-1">{t.ui.precios}</p>
        </section>
      </main>

      {/* Visítanos */}
      <footer className="bg-[#0f0b07] mt-12">
        <div className="max-w-3xl mx-auto px-5 py-12">
          <p className="text-xs tracking-[0.45em] uppercase text-[#8fa07a]">{t.ui.visitanos}</p>
          <div className="grid sm:grid-cols-2 gap-8 mt-6">
            <div>
              <h2 className="flex items-center gap-2 text-sm font-semibold tracking-[0.2em] uppercase text-[#d9a95b]"><MapPin size={16} aria-hidden="true" />{t.ui.ubicacion}</h2>
              <p className="mt-2 text-[#f4ece1]/90 leading-relaxed">{direccionCompleta}</p>
            </div>
            <div>
              <h2 className="flex items-center gap-2 text-sm font-semibold tracking-[0.2em] uppercase text-[#d9a95b]"><Clock size={16} aria-hidden="true" />{t.ui.horario}</h2>
              {MODO_PREAPERTURA ? (
                <p className="mt-2 text-[#f4ece1]/90">{t.ui.proximamente}</p>
              ) : (
                <ul className="mt-2 text-[#f4ece1]/90 leading-relaxed">
                  {NEGOCIO.horario.map(h => <li key={h.dias}><span className="text-[#b9aa98]">{h.dias}:</span> {h.horas}</li>)}
                </ul>
              )}
            </div>
          </div>
          <a href={mapaComoLlegarUrl} target="_blank" rel="noopener"
            className="mt-8 inline-flex items-center gap-2 bg-[#c98f45] hover:bg-[#d9a95b] text-[#2a1c10] font-semibold tracking-[0.15em] uppercase text-sm px-6 py-3.5 transition-colors">
            <Navigation size={16} aria-hidden="true" /> {t.ui.comoLlegar}
          </a>
          <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#b9aa98]">
            <span>© {anio} {NEGOCIO.nombre}</span>
            <span className="flex items-center gap-1.5 opacity-70">
              <img src={DESARROLLADOR.logo} alt="" width="16" height="16" className="w-4 h-4 rounded-full" loading="lazy" />
              {t.ui.desarrollada} {DESARROLLADOR.nombre}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
