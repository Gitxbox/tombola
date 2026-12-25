// ============================================================
//  TOMBOLA ARCADE · configurazione
//  È l'UNICO file da modificare per personalizzare la tombola.
//  Le parole d'accesso NON vanno qui: stanno solo (come impronta)
//  in firestore.rules e (in chiaro) nel tuo keys.local.json.
// ============================================================
window.TOMBOLA_CONFIG = {

  // 1) Progetto Firebase: incolla qui i valori di "firebaseConfig"
  //    (Console Firebase → Impostazioni progetto → Le tue app → App web).
  //    Non sono segreti: Firebase li prevede dentro le pagine pubbliche.
  firebase: {
    apiKey: 'INCOLLA_QUI_API_KEY',
    authDomain: 'INCOLLA_QUI.firebaseapp.com',
    projectId: 'INCOLLA_QUI_PROJECT_ID',
    messagingSenderId: 'INCOLLA_QUI',
    appId: 'INCOLLA_QUI_APP_ID'
  },

  // 2) La festa: testi che compaiono sulla slide e sui telefoni.
  evento: {
    titolo: 'XMAS DAY',              // titolo grande della slide (meglio max 8-10 caratteri)
    sottotitolo: 'Un momento speciale per stare insieme',
    data: '24.12',                   // compare come "LIVELLO 24.12 · …"
    luogo: 'CASA ROSSI',             // compare come "… · CASA ROSSI" e nelle frasi con {luogo}
    hiscore: 'LA BANDA',             // in alto al centro, sotto "HI-SCORE"
    punteggio: '002026'              // in alto a sinistra, sotto "1UP"
  },

  // 3) Regole del gioco
  maxCartelle: 3,                    // cartelle al massimo per persona (solo nella pagina, non nelle regole)

  // 4) Smorfia: con "smorfia soft" attiva, i numeri piccanti mostrano questo testo
  testoNumeriPiccanti: 'Questo ve lo spiega il napoletano di turno',

  // 5) Scritta che scorre in basso nella slide
  ticker: ['Brindisi', 'Panettone', 'Latticini', 'Risate', 'Tombola', 'Smorfia', 'Spirito natalizio', 'Buone feste'],

  // 6) Frasi degli annunci dei premi, a rotazione.
  //    {n} = nome del vincitore, {p} = premio (ambo, terno…), {luogo} = evento.luogo
  frasi: {
    premi: [
      'Quel Babbo di {n} ha fatto {p}!',
      'Fermi tutti: {n} ha fatto {p}!',
      'Ho ho ho! {n} ha fatto {p}',
      '{n} ha fatto {p}: qualcuno controlli i fagioli!',
      'Babbo Natale ha un preferito: {n}, che fa {p}!',
      '{p} per {n}! E il panettone chi lo taglia?',
      'Allarme renne: {n} ha fatto {p}!',
      'Che fortuna sfacciata: {n} ha fatto {p}',
      'Brindisi per {n}, che ha fatto {p}!',
      '{n} ha fatto {p}. Gli altri? Ancora a contare i fagioli',
      "Ultim'ora da {luogo}: {n} ha fatto {p}!",
      '{n} ha fatto {p} e già punta alla tombola'
    ],
    tombola: [
      'TOMBOLA! {n} è il vero Babbo Natale di {luogo}',
      '{n} fa TOMBOLA: giochi chiusi, si passa al panettone!',
      'TOMBOLA per {n}! Giù il cappello (da Babbo Natale)'
    ],
    pareggio: 'Colpo doppio: {n} fanno {p} insieme!'
  }
};
