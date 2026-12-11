/* pm-setup.js – bindet die gemeinsame peppigminze-Leiste (pm-kit.js) an Nachtschicht an:
   Rück-Link zum Hub und das einheitliche Anleitungs-Fenster. Nachtschicht hat keinen Ton. */
(function () {
  'use strict';
  if (!window.PMKit) return;

  window.pmKit = PMKit.mount({
    id: 'nachtschicht',
    name: 'Nachtschicht',
    container: document.getElementById('pmTop'), // eigene Zeile über dem Kopf, wie in den neuen Apps
    plain: true,
    theme: {
      bg: '#0c1210',
      surface: '#16201c',
      text: '#e8e3d3',
      muted: '#93998f',
      accent: '#e6bd3a',
      onAccent: '#0c1210',
      line: '#2a3a32',
      lineStrong: 'rgba(201, 162, 39, 0.45)',
      font: "Georgia, 'Times New Roman', serif",
      mono: "'Courier New', Courier, monospace",
      radius: 6,
    },
    // Idle-Spiel: Es gibt kein separates Menü, der Fortschritt wird laufend gespeichert → Link immer sichtbar
    mode: 'home',
    info: {
      title: 'So läuft die Nachtschicht',
      intro: 'Idle-Heist: Du übernimmst eine kleine Gaunertruppe und machst so viel Beute wie möglich, bevor die Sonne aufgeht.',
      sections: [
        {
          h: 'So kommst du an Beute',
          keys: [
            ['Tresor knacken', 'Tippen bringt dir direkt Cash pro Klick.'],
            ['Werkzeuge', 'Machen jeden Klick wertvoller – einmal kaufen, für immer besser klicken.'],
            ['Crew anheuern', 'Bringt Cash pro Sekunde, auch wenn du nicht klickst. Im Crew-Tab siehst du sie bei der Arbeit.'],
            ['Frühpensionierung', 'Ab CHF 50K gibst du alles auf und startest mit einem dauerhaften Multiplikator neu. Schaltet auch Deko-Farben frei.'],
          ],
        },
        {
          h: 'Gut zu wissen',
          list: [
            'Dein Fortschritt wird automatisch in diesem Browser gespeichert.',
            'Auch wenn du weg bist, arbeitet die Crew weiter – bis zu 4 Stunden lang.',
          ],
        },
      ],
    },
  });
})();
