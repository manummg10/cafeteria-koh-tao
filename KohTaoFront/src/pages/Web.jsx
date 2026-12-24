import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ThumbsUp, Snowflake, Sun, ChefHat, Leaf, WheatOff, MapPin, Clock, Navigation, ArrowRight, Globe, Info,
  Menu, X, Briefcase, ChevronDown,
} from 'lucide-react';
import { CARTA_DE_EJEMPLO, DESTACADO, SECCIONES, ALERGENOS_AVISO, RECOMENDACIONES } from '../config/carta';
import { NEGOCIO, MODO_PREAPERTURA, direccionCompleta, mapaComoLlegarUrl, mapaEmbedUrl } from '../config/negocio';
import { EMPLEO, RUTA_EMPLEO } from '../config/empleo';
import { DESARROLLADOR } from '../config/desarrollador';
import imgEsencia from '../assets/sobre-nosotros.jpg';

// ---------- Idioma ----------
const IDIOMAS = ['es', 'en'];
const UI = {
  es: {
    saltar: 'Ir al contenido', idioma: 'Idioma', menu: 'Menú', cerrar: 'Cerrar menú', categorias: 'Categorías de la carta',
    nav: { inicio: 'Inicio', esencia: 'Nosotros', carta: 'Carta', empleo: 'Empleo', visitanos: 'Visítanos' },
    proxima: `Próxima apertura en ${NEGOCIO.direccion.localidad}`,
    heroSub: ['Desayunos', 'y meriendas'],
    heroTexto: 'Café de especialidad, tartas de nuestro obrador y desayunos sin prisa en el corazón de El Ejido.',
    verCarta: 'Ver la carta', descubrenos: 'Descúbrenos',
    esenciaEtiqueta: 'Nuestra esencia',
    esencia: [
      'Koh Tao nació con una idea muy clara: ser ese lugar de confianza al que vas a desconectar, charlar y disfrutar de un buen desayuno o una merienda sin prisas.',
      'Todas las tartas y postres que acompañan tus cafés los elabora nuestra dueña con sus propias manos, recuperando el sabor de las recetas caseras de siempre.',
      'Seleccionamos un café de especialidad excelente para que tus mañanas y tus tardes aquí se conviertan en tu momento favorito del día.',
    ],
    seleccion: 'Selección del mes', recomendaciones: 'Recomendaciones',
    ejemplo: 'Carta de ejemplo: los platos, precios y fotos definitivos se publicarán en la apertura.',
    leyenda: 'Leyenda', precios: 'Precios en euros, IVA incluido.',
    empleoTitulo: '¿Quieres trabajar con nosotros?', empleoTexto: `Buscamos ${EMPLEO.puesto.toLowerCase()} con ganas de formar parte del equipo.`, empleoBoton: 'Ver la oferta',
    visitanos: 'Visítanos', ubicacion: 'Ubicación', horario: 'Horario', comoLlegar: 'Cómo llegar', proximamente: 'Próxima apertura. ¡Muy pronto!',
    mapa: 'Mapa con la ubicación de la cafetería', desarrollada: 'Web desarrollada por',
  },
  en: {
    saltar: 'Skip to content', idioma: 'Language', menu: 'Menu', cerrar: 'Close menu', categorias: 'Menu categories',
    nav: { inicio: 'Home', esencia: 'About', carta: 'Menu', empleo: 'Jobs', visitanos: 'Visit us' },
    proxima: `Opening soon in ${NEGOCIO.direccion.localidad}`,
    heroSub: ['Breakfast', '& afternoon treats'],
    heroTexto: 'Specialty coffee, cakes from our own kitchen and unhurried breakfasts in the heart of El Ejido.',
    verCarta: 'See the menu', descubrenos: 'About us',
    esenciaEtiqueta: 'Our essence',
    esencia: [
      'Koh Tao was born with a clear idea: to be that trusted place where you come to switch off, chat and enjoy a good breakfast or an afternoon treat, with no rush.',
      'Every cake and dessert served with your coffee is made by hand by our owner, bringing back the taste of real homemade recipes.',
      'We choose an excellent specialty coffee so that your mornings and afternoons here become your favourite moment of the day.',
    ],
    seleccion: 'Selection of the month', recomendaciones: 'Recommendations',
    ejemplo: 'Sample menu: final dishes, prices and photos will be published when we open.',
    leyenda: 'Key', precios: 'Prices in euros, VAT included.',
    empleoTitulo: 'Want to work with us?', empleoTexto: 'We are looking for waiting staff who want to be part of the team.', empleoBoton: 'See the job offer',
    visitanos: 'Visit us', ubicacion: 'Location', horario: 'Opening hours', comoLlegar: 'Get directions', proximamente: 'Opening soon!',
    mapa: 'Map with the café location', desarrollada: 'Website by',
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
  return !navigator.language || navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en';
}

// 2.2 -> "2,20" · [1.6, 2.2] -> "1,60 / 2,20" · '+0,50' se deja tal cual
const numero = n => n.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const precioTexto = p => (p == null ? '' : typeof p === 'string' ? p : Array.isArray(p) ? p.map(numero).join(' / ') : numero(p));

const ORO = 'text-[#d9a95b]';
const botonOro = 'inline-flex items-center justify-center gap-2 bg-[#c98f45] hover:bg-[#d9a95b] text-[#2a1c10] font-semibold tracking-[0.15em] uppercase text-sm px-7 py-4 transition-colors';
const botonLinea = 'inline-flex items-center justify-center gap-2 border border-[#f4ece1]/60 hover:border-[#d9a95b] hover:text-[#d9a95b] text-[#f4ece1] font-semibold tracking-[0.15em] uppercase text-sm px-7 py-4 transition-colors';

// ---------- Carta ----------
function Marcas({ marcas = [], idioma }) {
  if (!marcas.length) return null;
  return (
    <span className="inline-flex items-center gap-1.5 ml-2 align-middle">
      {marcas.map(m => {
        const marca = MARCAS[m];
        if (!marca) return null;
        const { Icono } = marca;
        return <Icono key={m} size={15} strokeWidth={1.8} className={ORO} aria-label={marca[idioma]} role="img" />;
      })}
    </span>
  );
}

function Fila({ item, t }) {
  return (
    <li className="flex items-start justify-between gap-4 py-3">
      <div className="min-w-0">
        <p className="text-[17px] leading-snug text-[#f4ece1]">{t(item.nombre)}<Marcas marcas={item.marcas} idioma={t.idioma} /></p>
        {item.descripcion && <p className="text-[15px] leading-snug text-[#b9aa98] mt-0.5">{t(item.descripcion)}</p>}
      </div>
      <p className="shrink-0 text-[17px] tabular-nums text-[#f4ece1] font-medium">{precioTexto(item.precio)}</p>
    </li>
  );
}

const Lista = ({ items, t }) => <ul className="divide-y divide-white/[0.06]">{items.map((item, i) => <Fila key={i} item={item} t={t} />)}</ul>;

function Extras({ extras, t }) {
  return (
    <div className="mt-6 bg-[#c98f45] text-[#2a1c10] px-5 py-4">
      <p className="text-xs font-semibold tracking-[0.25em] uppercase mb-2">{t(extras.titulo)}</p>
      <ul>
        {extras.items.map((item, i) => (
          <li key={i} className="flex justify-between gap-4 py-1.5 text-[15px]">
            <span>{t(item.nombre)}</span><span className="tabular-nums font-medium">{precioTexto(item.precio)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Ficha({ item, t }) {
  return (
    <li className="border border-[#c98f45]/50 p-3 flex flex-col">
      {item.imagen ? (
        <div className="aspect-[4/3] overflow-hidden mb-3"><img src={item.imagen} alt={t(item.nombre)} loading="lazy" className="w-full h-full object-cover" /></div>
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
      {item.etiqueta && <span className="self-start mt-3 border border-[#8fa07a]/60 text-[#a9b894] text-[11px] tracking-[0.2em] uppercase px-2.5 py-1">{t(item.etiqueta)}</span>}
    </li>
  );
}

function Seccion({ seccion, t }) {
  return (
    <section id={seccion.id} data-seccion data-revelar className="scroll-mt-[124px] pt-12">
      <header className="flex items-end justify-between gap-4 border-b border-[#f4ece1]/25 pb-3 mb-1">
        <h3 className="text-[19px] font-semibold tracking-[0.06em] uppercase text-[#d9a95b]">{t(seccion.titulo)}</h3>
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
            <h4 className="text-xs font-semibold tracking-[0.3em] uppercase text-[#b9aa98] pt-2">{t(bloque.titulo)}</h4>
            <Lista items={bloque.items} t={t} />
          </div>
        ))
      ) : <Lista items={seccion.items} t={t} />}
      {seccion.extras && <Extras extras={seccion.extras} t={t} />}
    </section>
  );
}

// Barra de categorías fija: se desliza en horizontal y marca la sección que estás viendo
function BarraCategorias({ t, activa, visible }) {
  const barra = useRef(null);
  const [hayMas, setHayMas] = useState(true);

  useEffect(() => {
    const el = barra.current;
    const enlace = el?.querySelector(`[data-id="${activa}"]`);
    if (el && enlace) el.scrollTo({ left: enlace.offsetLeft - el.clientWidth / 2 + enlace.clientWidth / 2, behavior: 'smooth' });
  }, [activa]);

  const alDeslizar = () => {
    const el = barra.current;
    if (el) setHayMas(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  return (
    <nav aria-label={t.ui.categorias} className="sticky top-16 z-30 bg-[#16110c]/95 backdrop-blur border-b border-white/[0.06]">
      <div className="max-w-3xl mx-auto relative">
        <div ref={barra} onScroll={alDeslizar} className="flex gap-6 overflow-x-auto no-scrollbar px-5 pt-4 pb-3">
          {SECCIONES.map(s => (
            <a key={s.id} href={`#${s.id}`} data-id={s.id} aria-current={visible && activa === s.id ? 'true' : undefined}
              className={`shrink-0 text-[15px] pb-1 border-b-2 transition-colors ${visible && activa === s.id ? 'text-[#f4ece1] border-[#c98f45]' : 'text-[#d9a95b] border-transparent hover:text-[#f4ece1]'}`}>
              {t(s.titulo)}
            </a>
          ))}
        </div>
        <div className={`pointer-events-none absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#16110c] to-transparent flex items-center justify-end pr-3 transition-opacity ${hayMas ? 'opacity-100' : 'opacity-0'}`}>
          <ArrowRight size={18} className={ORO} />
        </div>
      </div>
    </nav>
  );
}

// ---------- Portada ----------
function Cabecera({ t, idioma, setIdioma }) {
  const [abierto, setAbierto] = useState(false);
  const enlaces = [
    ['#inicio', t.ui.nav.inicio], ['#esencia', t.ui.nav.esencia], ['#carta', t.ui.nav.carta],
    ...(EMPLEO.activa ? [[RUTA_EMPLEO, t.ui.nav.empleo]] : []), ['#visitanos', t.ui.nav.visitanos],
  ];
  useEffect(() => {
    if (!abierto) return;
    const cerrar = e => e.key === 'Escape' && setAbierto(false);
    window.addEventListener('keydown', cerrar);
    return () => window.removeEventListener('keydown', cerrar);
  }, [abierto]);

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#16110c]/95 backdrop-blur border-b border-white/[0.06]">
      <div className="max-w-6xl mx-auto h-full px-5 flex items-center justify-between gap-4">
        <a href="#inicio" aria-label={`${NEGOCIO.nombre} · ${t.ui.nav.inicio}`} className="flex items-center gap-3 shrink-0">
          <img src="/logo-crema.png" alt="" width="40" height="44" className="h-11 w-auto" />
          <span className="leading-none">
            <span className="block text-[15px] font-semibold tracking-[0.35em] text-[#f4ece1]">KOH TAO</span>
            <span className="block font-script text-[22px] text-[#d9a95b] -mt-0.5">café</span>
          </span>
        </a>
        <nav aria-label="Principal" className="hidden md:flex items-center gap-7 text-[15px]">
          {enlaces.map(([href, texto]) => <a key={href} href={href} className="text-[#f4ece1]/85 hover:text-[#d9a95b] transition-colors">{texto}</a>)}
        </nav>
        <div className="flex items-center gap-1">
          <div role="group" aria-label={t.ui.idioma} className="flex items-center text-sm">
            <Globe size={16} className={`${ORO} mr-1`} aria-hidden="true" />
            {IDIOMAS.map(id => (
              <button key={id} type="button" onClick={() => setIdioma(id)} aria-pressed={idioma === id}
                className={`px-2 py-1.5 uppercase tracking-wider ${idioma === id ? 'text-[#f4ece1] font-semibold' : 'text-[#b9aa98] hover:text-[#f4ece1]'}`}>{id}</button>
            ))}
          </div>
          <button type="button" className="md:hidden p-2 -mr-2 text-[#d9a95b]" aria-expanded={abierto} aria-controls="menu-movil"
            aria-label={abierto ? t.ui.cerrar : t.ui.menu} onClick={() => setAbierto(a => !a)}>
            {abierto ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>
      {abierto && (
        <nav id="menu-movil" aria-label="Principal" className="md:hidden absolute top-16 inset-x-0 bg-[#16110c] border-b border-white/10 shadow-2xl">
          {enlaces.map(([href, texto]) => (
            <a key={href} href={href} onClick={() => setAbierto(false)}
              className="block px-6 py-4 text-lg text-[#f4ece1] border-t border-white/[0.06] hover:text-[#d9a95b]">{texto}</a>
          ))}
        </nav>
      )}
    </header>
  );
}

function Portada({ t }) {
  return (
    <section id="inicio" className="relative min-h-[calc(100svh-4rem)] flex items-end overflow-hidden">
      <video autoPlay loop muted playsInline poster="/videos/hero-cafeteria-poster.webp" aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover">
        <source src="/videos/hero-cafeteria.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-[#16110c] via-[#16110c]/60 to-[#16110c]/20" />
      <div data-revelar className="relative w-full max-w-6xl mx-auto px-5 pb-16 sm:pb-24 pt-40">
        {MODO_PREAPERTURA && (
          <span className="inline-block bg-[#6b7a5a]/45 border border-[#8fa07a]/40 text-[#cfd8c2] text-xs font-semibold tracking-[0.3em] uppercase px-3 py-1.5 mb-5">
            {t.ui.proxima}
          </span>
        )}
        <h1>
          <span className="block text-5xl sm:text-7xl font-bold tracking-tight text-[#e7b36a]">KOH TAO.</span>
          <span className="block text-3xl sm:text-5xl font-semibold text-[#f4ece1] leading-tight mt-1">
            {t.ui.heroSub[0]}<br />{t.ui.heroSub[1]}
          </span>
        </h1>
        <p className="text-lg text-[#f4ece1]/85 leading-relaxed mt-4 max-w-md">{t.ui.heroTexto}</p>
        <div className="flex flex-wrap gap-3 mt-8">
          <a href="#carta" className={botonOro}>{t.ui.verCarta}</a>
          <a href="#esencia" className={botonLinea}>{t.ui.descubrenos}</a>
        </div>
      </div>
      <a href="#esencia" aria-hidden="true" tabIndex={-1} className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[#d9a95b] animate-bounce hidden sm:block">
        <ChevronDown size={28} />
      </a>
    </section>
  );
}

function Esencia({ t }) {
  return (
    <section id="esencia" className="scroll-mt-16 bg-[#1d1610]">
      <div className="max-w-6xl mx-auto px-5 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div data-revelar>
          <h2 className="text-xs font-semibold tracking-[0.45em] uppercase text-[#8fa07a]">{t.ui.esenciaEtiqueta}</h2>
          <span aria-hidden="true" className="block w-12 h-px bg-[#c98f45] mt-4 mb-8" />
          <div className="flex flex-col gap-5 text-[17px] leading-relaxed text-[#f4ece1]/85">
            {t.ui.esencia.map((p, i) => <p key={i} className={i === 0 ? 'text-xl text-[#f4ece1]' : ''}>{p}</p>)}
          </div>
          <a href="#carta" className={`${botonOro} mt-10`}>{t.ui.verCarta}</a>
        </div>
        <div data-revelar style={{ "--retraso": "150ms" }} className="relative max-w-md w-[calc(100%-12px)] mx-auto md:mx-0">
          <div aria-hidden="true" className="absolute inset-0 border border-[#c98f45]/40 translate-x-3 translate-y-3" />
          <img src={imgEsencia} alt="" loading="lazy" className="relative w-full aspect-[4/5] object-cover" />
          <span className="absolute bottom-0 left-0 bg-[#16110c] px-5 py-3 font-script text-3xl text-[#d9a95b]">desde 2026</span>
        </div>
      </div>
    </section>
  );
}

function Recomendaciones({ t }) {
  return (
    <section aria-labelledby="titulo-recomendaciones" className="bg-[#16110c]">
      <div className="max-w-6xl mx-auto px-5 py-20">
        <p data-revelar className="text-xs tracking-[0.45em] uppercase text-[#8fa07a]">{t.ui.seleccion}</p>
        <div data-revelar className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 mt-3 mb-10">
          <h2 id="titulo-recomendaciones" className="text-3xl sm:text-4xl font-semibold text-[#f4ece1]">{t.ui.recomendaciones}</h2>
          <a href="#carta" className="text-sm font-semibold tracking-[0.15em] uppercase text-[#d9a95b] hover:text-[#f4ece1] shrink-0">{t.ui.verCarta}</a>
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {RECOMENDACIONES.map((r, i) => (
            <li key={i} data-revelar style={{ "--retraso": `${i * 140}ms` }} className="border border-white/15 p-4 flex flex-col">
              <div className="aspect-[4/3] overflow-hidden bg-[radial-gradient(circle_at_30%_25%,#5a3b1f,#1c140d_70%)] flex items-center justify-center">
                {r.imagen
                  ? <img src={r.imagen} alt={t(r.nombre)} loading="lazy" className="w-full h-full object-cover" />
                  : <span aria-hidden="true" className="font-script text-7xl text-[#d9a95b]/80">{t(r.nombre).replace('#', '').charAt(0)}</span>}
              </div>
              <h3 className="text-2xl text-[#f4ece1] mt-5">{t(r.nombre)}</h3>
              <p className="text-[15px] text-[#b9aa98] leading-snug mt-1 flex-grow">{t(r.descripcion)}</p>
              <div className="flex gap-2 mt-4">
                {r.etiquetas.map((e, j) => <span key={j} className="bg-[#3d4a34] text-[#d6dfca] text-sm px-3 py-1">{t(e)}</span>)}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Carta({ t, idioma, activa, cartaVisible }) {
  return (
    <section id="carta" aria-labelledby="titulo-carta" className="scroll-mt-16">
      <h2 id="titulo-carta" className="sr-only">{t.ui.nav.carta}</h2>
      {/* Destacado del mes */}
      <div className="relative overflow-hidden">
        <img src={DESTACADO.imagen || "/videos/hero-cafeteria-poster.webp"} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover object-[50%_45%] opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#16110c] via-[#16110c]/60 to-[#16110c]/20" />
        <div data-revelar className="relative max-w-3xl mx-auto px-5 pt-32 pb-10">
          <span className="inline-block bg-[#6b7a5a]/45 border border-[#8fa07a]/40 text-[#cfd8c2] text-xs font-semibold tracking-[0.3em] uppercase px-3 py-1.5">{t(DESTACADO.etiqueta)}</span>
          <div className="flex items-baseline justify-between gap-4 mt-3">
            <p className="text-3xl sm:text-4xl font-bold text-[#e7b36a]">{t(DESTACADO.titulo)}</p>
            {DESTACADO.precio != null && <p className="text-xl tabular-nums">{precioTexto(DESTACADO.precio)}</p>}
          </div>
          <p className="text-lg leading-relaxed text-[#f4ece1]/90 mt-2 max-w-xl">{t(DESTACADO.texto)}</p>
        </div>
      </div>

      <BarraCategorias t={t} activa={activa} visible={cartaVisible} />

      <div className="max-w-3xl mx-auto px-5 pb-16">
        {CARTA_DE_EJEMPLO && (
          <p className="mt-6 flex gap-2 items-start text-sm text-[#b9aa98] border border-white/10 px-4 py-3">
            <Info size={16} className={`shrink-0 mt-0.5 ${ORO}`} aria-hidden="true" /> {t.ui.ejemplo}
          </p>
        )}
        {SECCIONES.map(s => <Seccion key={s.id} seccion={s} t={t} />)}
        <div className="mt-14 border-t border-[#f4ece1]/25 pt-6">
          <h3 className="text-xs font-semibold tracking-[0.3em] uppercase text-[#b9aa98] mb-4">{t.ui.leyenda}</h3>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-[15px]">
            {Object.entries(MARCAS).filter(([id]) => MARCAS_USADAS.has(id)).map(([id, { Icono, ...nombres }]) => (
              <li key={id} className="flex items-center gap-2.5"><Icono size={17} strokeWidth={1.8} className={ORO} aria-hidden="true" />{nombres[idioma]}</li>
            ))}
          </ul>
          <p className="text-sm text-[#b9aa98] mt-6">{t(ALERGENOS_AVISO)}</p>
          <p className="text-sm text-[#b9aa98] mt-1">{t.ui.precios}</p>
        </div>
      </div>
    </section>
  );
}

function Empleo({ t }) {
  if (!EMPLEO.activa) return null;
  return (
    <section aria-labelledby="titulo-empleo" className="px-5 pb-16">
      <div data-revelar className="max-w-3xl mx-auto bg-[#c98f45] text-[#2a1c10] px-6 py-8 flex flex-col sm:flex-row sm:items-center gap-5 justify-between">
        <div className="flex gap-4 items-start">
          <Briefcase size={30} strokeWidth={1.5} className="shrink-0 mt-1" aria-hidden="true" />
          <div>
            <h2 id="titulo-empleo" className="text-xl font-semibold">{t.ui.empleoTitulo}</h2>
            <p className="mt-1">{t.ui.empleoTexto}</p>
          </div>
        </div>
        <a href={RUTA_EMPLEO} className="inline-flex items-center justify-center gap-2 bg-[#16110c] text-[#f4ece1] hover:bg-[#2a1f15] font-semibold tracking-[0.15em] uppercase text-sm px-6 py-3.5 shrink-0">
          {t.ui.empleoBoton} <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function Visitanos({ t }) {
  return (
    <footer id="visitanos" className="scroll-mt-16 bg-[#0f0b07]">
      <div data-revelar className="max-w-6xl mx-auto px-5 py-16 grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-xs tracking-[0.45em] uppercase text-[#8fa07a]">{t.ui.visitanos}</h2>
          <div className="mt-8">
            <h3 className="flex items-center gap-2 text-sm font-semibold tracking-[0.2em] uppercase text-[#d9a95b]"><MapPin size={16} aria-hidden="true" />{t.ui.ubicacion}</h3>
            <p className="mt-2 text-[#f4ece1]/90 leading-relaxed">{direccionCompleta}</p>
          </div>
          <div className="mt-8">
            <h3 className="flex items-center gap-2 text-sm font-semibold tracking-[0.2em] uppercase text-[#d9a95b]"><Clock size={16} aria-hidden="true" />{t.ui.horario}</h3>
            {MODO_PREAPERTURA ? <p className="mt-2 text-[#f4ece1]/90">{t.ui.proximamente}</p> : (
              <ul className="mt-2 text-[#f4ece1]/90 leading-relaxed">
                {NEGOCIO.horario.map(h => <li key={h.dias}><span className="text-[#b9aa98]">{h.dias}:</span> {h.horas}</li>)}
              </ul>
            )}
          </div>
          <a href={mapaComoLlegarUrl} target="_blank" rel="noopener" className={`${botonOro} mt-10`}>
            <Navigation size={16} aria-hidden="true" /> {t.ui.comoLlegar}
          </a>
        </div>
        <iframe title={t.ui.mapa} src={mapaEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-80 md:h-full min-h-[320px] border-0 grayscale-[0.6] invert-[0.88] hue-rotate-180 contrast-[0.9]" />
      </div>
      <div className="max-w-6xl mx-auto px-5 py-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#b9aa98]">
        <span>© {new Date().getFullYear()} {NEGOCIO.nombre}</span>
        <span className="flex items-center gap-1.5 opacity-70">
          <img src={DESARROLLADOR.logo} alt="" width="16" height="16" className="w-4 h-4 rounded-full bg-white" loading="lazy" />
          {t.ui.desarrollada} {DESARROLLADOR.nombre}
        </span>
      </div>
    </footer>
  );
}

// ---------- Página ----------
export default function Web() {
  const [idioma, setIdioma] = useState(idiomaInicial);
  const [activa, setActiva] = useState(SECCIONES[0].id);
  const [cartaVisible, setCartaVisible] = useState(false);

  // t(texto) traduce; t.idioma y t.ui dan el idioma actual y los textos fijos
  const t = useMemo(() => Object.assign(
    texto => (texto == null ? '' : typeof texto === 'string' ? texto : texto[idioma] ?? texto.es),
    { idioma, ui: UI[idioma] },
  ), [idioma]);

  useEffect(() => {
    document.documentElement.lang = idioma;
    localStorage.setItem('kohtao-idioma', idioma);
  }, [idioma]);

  // Animación de entrada: cada bloque con data-revelar aparece al llegar a la pantalla
  useEffect(() => {
    const bloques = document.querySelectorAll('[data-revelar]');
    if (!('IntersectionObserver' in window)) { bloques.forEach(b => (b.dataset.visto = '')); return; }
    const observador = new IntersectionObserver(entradas => {
      for (const e of entradas) if (e.isIntersecting) { e.target.dataset.visto = ''; observador.unobserve(e.target); }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    bloques.forEach(b => observador.observe(b));
    return () => observador.disconnect();
  }, []);

  // Sección de la carta visible: la última cuyo título ya ha pasado por debajo de la barra fija
  useEffect(() => {
    const actualizar = () => {
      const secciones = [...document.querySelectorAll('[data-seccion]')];
      let actual = secciones[0]?.id;
      for (const s of secciones) if (s.getBoundingClientRect().top < 150) actual = s.id;
      setActiva(actual);
      const ultima = secciones.at(-1)?.getBoundingClientRect();
      setCartaVisible(Boolean(ultima) && secciones[0].getBoundingClientRect().top < window.innerHeight && ultima.bottom > 150);
    };
    actualizar();
    window.addEventListener('scroll', actualizar, { passive: true });
    return () => window.removeEventListener('scroll', actualizar);
  }, []);

  return (
    <div className="min-h-screen bg-[#16110c] text-[#f4ece1] font-carta antialiased">
      <a href="#esencia" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 bg-[#c98f45] text-[#2a1c10] px-4 py-2">{t.ui.saltar}</a>
      <Cabecera t={t} idioma={idioma} setIdioma={setIdioma} />
      <main>
        <Portada t={t} />
        <Esencia t={t} />
        <Recomendaciones t={t} />
        <Carta t={t} idioma={idioma} activa={activa} cartaVisible={cartaVisible} />
        <Empleo t={t} />
      </main>
      <Visitanos t={t} />
    </div>
  );
}
