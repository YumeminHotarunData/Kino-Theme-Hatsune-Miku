// Hatsune Miku · tema para Kino (apiVersion 26)
const THEMES = [
  { id: "hatsune-miku-wallpaper", es: "Miku Escenario (Fondo)", en: "Miku Stage (Wallpaper)" },
  { id: "hatsune-miku-vocaloid", es: "Miku 01 Clásico", en: "Miku 01 Classic" },
  { id: "hatsune-miku-amoled", es: "Miku AMOLED Negro", en: "Miku AMOLED Black" },
  { id: "hatsune-miku-sakura", es: "Miku Sakura Neón", en: "Miku Sakura Neon" },
];

export async function screen({ activeTheme }) {
  const buttons = THEMES.map((t) => {
    const on = activeTheme === t.id;
    return {
      type: "ElevatedButton",
      key: "theme-" + t.id,
      icon: on ? "check" : "bolt",
      labelText: on ? t.es + " · activo (desactivar)" : "Activar " + t.es,
      labelTextEn: on ? t.en + " · on (turn off)" : "Activate " + t.en,
      onPressed: { go: { useTheme: { theme: on ? null : t.id } } },
    };
  });

  return {
    type: "SingleChildScrollView",
    children: [
      {
        type: "Column",
        padding: 16,
        gap: 12,
        children: [
          { type: "Badge", text: "TEMA VOCALOID · KINO", textEn: "VOCALOID THEME · KINO", color: "primary" },
          { type: "Text", text: "Hatsune Miku", textEn: "Hatsune Miku", style: "h1" },
          {
            type: "Text",
            text: "Cuatro variantes inspiradas en Hatsune Miku con logo vectorial chibi y KINO Vocaloid (corbata, ecualizador e insignia 01), compatible con Windows, Android y TV.",
            textEn: "Four Hatsune Miku variants with chibi Miku and Vocaloid KINO vector logo (tie, equalizer and 01 badge), compatible with Windows, Android and TV.",
            style: "caption",
            color: "muted",
          },
          { type: "Divider" },
          {
            type: "Card",
            variant: "outlined",
            key: "about",
            children: [
              {
                type: "Text",
                text: "Puedes ajustar el tamaño del texto (85% – 125%) y de los títulos (90% – 130%) directamente desde Ajustes ▸ Apariencia ▸ Personalizar.",
                textEn: "You can adjust text size (85% – 125%) and title size (90% – 130%) directly from Settings ▸ Appearance ▸ Personalize.",
              },
            ],
          },
          { type: "Column", gap: 8, crossAxisAlignment: "stretch", children: buttons },
          {
            type: "Text",
            text: "También puedes cambiarlo en Ajustes ▸ Apariencia.",
            textEn: "You can also switch it in Settings ▸ Appearance.",
            style: "caption",
            color: "muted",
          },
        ],
      },
    ],
  };
}

export async function screenEvent() {
  return null;
}
