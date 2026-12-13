
window.SORPRESA = {
  nombre: 'Paty Chiluiza',
  edad: 50,
  marca: 'Momentos Digitales SP',
  titulo: 'Celebro tu Vida',
  subtitulo: '15 de diciembre · 50 años de vida y recuerdos compartidos.',
  mensajeInicial: 'Hoy es un día muy especial. Celebro tus 50 años de vida llenos de alegrías, experiencias y muchos momentos inolvidables que guardo en mi corazón. 🌹 Le doy gracias a Dios por la bendición de tenerte como mi hermana. Deseo para ti mucha salud, amor, paz y alegrías. Que tu vida esté llena de bendiciones.',
  urlPublica: 'https://momentosdigitalessp.github.io/Celebro-tu-Vida-Paty-50/',
  portada: 'assets/foto-02.jpg',
  estado: 'assets/foto-03.jpg',
  fotoPortada: 'assets/foto-01.jpg',
  musica: 'assets/privilegio-de-amar.mp3',
  fotoFinal: 'assets/foto-05.jpg',
  amigas: [
    {nombre:"Zulema", parentesco:"Mamá", foto:"assets/zulema.jpg", video:"assets/zulema.mp4", mensaje:""},
    {nombre:"Michael y Matheo", parentesco:"Hijos", foto:"assets/michael-matheo.jpg", video:"assets/michael-matheo.mp4", mensaje:""},
    {nombre:'Sandra Chiluiza', parentesco:'Hermana', foto:'assets/foto-06.jpg', video:'', mensaje:'Paty, feliz cumpleaños, hermanita. Que estos 50 años sean el comienzo de una etapa llena de salud, alegría y bendiciones. Gracias por cada momento compartido. Te quiero muchísimo.'}
  ],
  album: [
    {foto:'assets/foto-06.jpg', frase:'Qué bonito es tenerte como hermana'},
    {foto:'assets/foto-07.jpg', frase:'Recuerdos que guardamos en el corazón'},
    {foto:'assets/foto-08.jpg', frase:'Hoy celebramos lo especial que eres'},
    {foto:'assets/foto-09.jpg', frase:'El cariño de nuestra familia'},
    {foto:'assets/foto-10.jpg', frase:'Sonrisas que nunca se olvidan'},
    {foto:'assets/foto-11.jpg', frase:'Momentos que valen un mundo'},
    {foto:'assets/foto-12.jpg', frase:'El regalo de compartir la vida'},
    {foto:'assets/foto-13.jpg', frase:'Más recuerdos que atesorar'},
    {foto:'assets/foto-14.jpg', frase:'Juntas, en cada recuerdo'},
    {foto:'assets/foto-15.jpg', frase:'La familia, un regalo de la vida'},
    {foto:'assets/foto-16.jpg', frase:'La alegría de estar juntos', wide:true},
    {foto:'assets/foto-17.jpg', frase:'En familia, los momentos son eternos'},
    {foto:'assets/foto-05.jpg', frase:'Hermanas, hoy y siempre'}
  ],
  carta:'Si pudiera pedir un regalo, sería tenerte muchos años más a mi lado para seguir disfrutando de momentos lindos, risas, risotadas, bailes y abrazos, porque tú eres mi regalo de Dios, que no se reemplaza, ya que eres para toda la vida. 🌻',
  secreto:'Mi deseo es que sigamos compartiendo muchos momentos juntas. Que la vida nos regale más abrazos, risas y recuerdos. Te quiero, hermanita.',
  compartir:'✨ 🌹 🎂 ✨'
};


// Activar el tercer video solo cuando el MP4 esté publicado; conservar la dedicatoria si falta.
(() => {
  const saludo = window.SORPRESA.amigas.find(a => a.nombre === 'Sandra Chiluiza');
  const ruta = 'assets/sandra.mp4';
  if (!saludo) return;
  fetch(ruta, { method: 'HEAD', cache: 'no-store' }).then(r => {
    if (!r.ok || !/^(video\/mp4|application\/octet-stream)(;|$)/i.test(r.headers.get('content-type') || '')) return;
    saludo.video = ruta;
    saludo.mensaje = '';
    if (typeof window.updateSeen === 'function') window.updateSeen();
  }).catch(() => {});
})();
