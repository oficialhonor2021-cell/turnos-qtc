// ============================================================
// CONFIGURACIÓN COMPARTIDA — TURNERO QTC (Kiosco + TV + Móvil)
// ============================================================

window.QTC_TURNERO_CONFIG = {
firebase: {
    apiKey: "AIzaSyC-zn3L3n07exWVpQKp0molVfsMl36xjPA",
    authDomain: "qtc-turnero.firebaseapp.com",
    databaseURL: "https://qtc-turnero-default-rtdb.firebaseio.com",
    projectId: "qtc-turnero",
    appId: "1:663783123924:web:0b1aafa48ab0ee3076c441"
  },

  // Dominio público en GitHub Pages (sin "/" al final)
  urlPublicaNetlify: "https://oficialhonor2021-cell.github.io/turnos-qtc",

  // Alerta instantánea a Google Sheets (Equipos_Autorizados)
  urlAlertaWebApp: "https://script.google.com/macros/s/AKfycbxtAuUuCUmdKhvFilWhe2mfHcws9U0bKbrYundE9gBoM_3YeNfRJR95OOoLYBVxboZk/exec",

  defaultDataUrl: "https://raw.githubusercontent.com/oficialhonor2021-cell/ges-datos/main/datos.enc.json",
  defaultPin: "2222",

  refreshJsonMinutos: 10,
  inactividadSegundos: 45,
  duracionTicketSegundos: 9,
  duracionConAvisoSeg: 13,
  duracionQrSegundos: 25,

  provinciasPeru: [
    { id: "lima",      nombre: "Lima",      lat: -12.0464, lon: -77.0428 },
    { id: "callao",    nombre: "Callao",    lat: -12.0566, lon: -77.1181 },
    { id: "miraflores",nombre: "Miraflores",lat: -12.1111, lon: -77.0316 },
    { id: "arequipa",  nombre: "Arequipa",  lat: -16.4090, lon: -71.5375 },
    { id: "trujillo",  nombre: "Trujillo",  lat: -8.1116,  lon: -79.0287 },
    { id: "chiclayo",  nombre: "Chiclayo",  lat: -6.7714,  lon: -79.8409 },
    { id: "piura",     nombre: "Piura",     lat: -5.1945,  lon: -80.6328 },
    { id: "cusco",     nombre: "Cusco",     lat: -13.5319, lon: -71.9675 },
    { id: "huancayo",  nombre: "Huancayo",  lat: -12.0651, lon: -75.2049 },
    { id: "ica",       nombre: "Ica",       lat: -14.0678, lon: -75.7286 },
    { id: "tacna",     nombre: "Tacna",     lat: -18.0146, lon: -70.2536 },
    { id: "chimbote",  nombre: "Chimbote",  lat: -9.0745,  lon: -78.5936 },
    { id: "huaraz",    nombre: "Huaraz",    lat: -9.5278,  lon: -77.5278 },
    { id: "iquitos",   nombre: "Iquitos",   lat: -3.7437,  lon: -73.2516 },
    { id: "pucallpa",  nombre: "Pucallpa",  lat: -8.3791,  lon: -74.5539 },
    { id: "cajamarca", nombre: "Cajamarca", lat: -7.1617,  lon: -78.5128 }
  ]
};
