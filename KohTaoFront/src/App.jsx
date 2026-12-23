import Web from './pages/Web';

// Web de una sola página con el estilo de la carta: portada, nuestra esencia, recomendaciones,
// carta completa, oferta de empleo y visítanos. El contenido está en src/config/.
// MODO_PREAPERTURA (src/config/negocio.js) ya no cambia la portada: solo muestra
// "Próxima apertura" en lugar del horario.
function App() {
  return <Web />;
}

export default App;
