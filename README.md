# Politic Fighter 29N

Joc de lluita en pixel art amb els candidats de les eleccions generals del 29N, davant del Congrés dels Diputats.
Un joc de Sarri Soft · 2026.

**Juga-hi:** https://sarri-soft.github.io/PoliticFighter29N2026/ Des del menú, *Descarrega el joc* et baixa un únic fitxer HTML per jugar des del teu ordinador sense internet.

## Modes
- 1 jugador contra la màquina (fàcil, normal, difícil)
- 2 jugadors al mateix dispositiu (teclat o dos comandaments)
- Torneig de 4, 8 o 12 participants
- **En línia amb codi d'amic:** un jugador crea la partida i rep un codi de 4 xifres; l'altre l'escriu a *Jugar en línia → Uneix-t'hi*. A sota del codi es veu si el servidor està connectat; si falla, el joc ho torna a provar sol.

15 candidats en un sol menú. Els del mateix partit (PP, PSOE, VOX) no es poden enfrontar.

## Controls
| Acció | Jugador 1 | Jugador 2 | Comandament |
|---|---|---|---|
| Moure's / ajupir-se | A D / S | ← → / ↓ | creu o palanca |
| Saltar | W | ↑ | LB / RB |
| Cop de puny (de prop: agafar i llançar) | F | I | X |
| Puntada | G | O | A |
| Puntada rasa (tomba el rival) | J | L | B |
| Súper poder / LÍMIT | H | P | Y |

Esc o Start: pausa · M: música. Les tecles i els botons es poden canviar a *Controls*; a *Ajuda: com es juga* hi ha els moviments, els poders i el LÍMIT.
Al mòbil hi ha un joystick i botons tàctils.

- **Súper poder:** cal la barra d'energia plena; després hi ha 10 s d'espera.
- **LÍMIT:** un sol cop per combat, a la 3a ronda, amb menys del 50 % de vida i la barra plena. Alguns LÍMITs que el rival esquiva saltant es tornen contra qui els ha llançat, però només li fan la meitat de mal.

## Joc en línia
Funciona amb Supabase Realtime (canals de difusió i presència, sense comptes).
Qui crea la partida fa córrer el combat i n'envia l'estat; l'altre envia les seves tecles. Els dos jugadors es troben a través de Supabase i, tot seguit, intenten obrir una **connexió directa** entre els dos dispositius (WebRTC, amb els servidors STUN públics de Google). Si s'obre, l'estat hi va 30 vegades per segon i les tecles a l'instant, sense passar pel servidor ni gastar missatges del pla gratuït. Si la xarxa no ho permet, tot continua passant per Supabase: l'estat 10 vegades per segon i les tecles com a màxim 12 vegades per segon. A baix a la dreta de la pantalla s'indica quina de les dues connexions s'està fent servir.
La llibreria `vendor/supabase.js` (supabase-js 2.45.4, llicència MIT a `vendor/SUPABASE_LICENSE`) va inclosa al repositori.
Per provar-ho en un sol ordinador sense internet: obre `index.html?net=local` en dues pestanyes del mateix navegador.

## Estadístiques d'ús
El joc compta de manera anònima les visites i les partides (mode, personatges i dificultat) a la taula `plays` de Supabase. No es guarda cap dada personal, ni IP, ni identificador, ni galetes. Des de la web només s'hi pot afegir files; les vistes `estadistiques_diaries` i `estadistiques_personatges` només es poden consultar des del tauler de Supabase. No es compta res quan el joc s'obre des de `localhost` ni des de l'artefacte de Claude.

## Desenvolupament
El codi és a `src/`, dividit en mòduls numerats:

| Fitxer | Contingut |
|---|---|
| `00_shell.html` | Estils, canvas i botons tàctils |
| `01_core.js` | Motor de sprites, colors i tipografia |
| `02_characters.js` | Candidats, caps i banderes |
| `03_body_poses.js` | Cossos articulats i postures |
| `04_stage.js` | Escenari del Congrés i públic |
| `05_fight.js` | Controls, física, cops i súper poders |
| `06_draw_hud.js` | Dibuix dels lluitadors i marcador |
| `07_limit.js` … `09_limit_extra.js` | LÍMITs i els seus efectes |
| `10_audio.js` | Música i efectes de so |
| `11_menus.js` | Menús, selecció, torneig i resultats |
| `12_online.js` | Joc en línia, descàrrega i estadístiques |

Després de canviar-lo, executa:

```bash
./build.sh
```

La imatge que es veu en compartir l'enllaç del joc (WhatsApp, xarxes) és `social.png` (1440×756); les etiquetes `og:` i `twitter:` són a `src/00_shell.html`.

La intro animada de Sarri Soft és a `vendor/sarrisoft-intro.js` i `build.sh` la inclou dins d'`index.html` sense modificar-la. El joc mostra «Prem qualsevol tecla», fa sonar la intro amb el lema en català («Impulsat per la imaginació.», opció `lang:'ca'`) i no arrenca fins que acaba. Per saltar-la mentre desenvolupes, obre `index.html?intro=0`.

Això torna a generar `index.html`, que és el fitxer que publica GitHub Pages. No té dependències ni cal instal·lar res.

### Rendiment als mòbils
El joc ha d'anar a 30 fps o més en un mòbil normal. Per mantenir-ho:
- No rasteritzis sprites a cada fotograma si es repeteixen: les banderes es dibuixen una sola vegada per fase de l'onada (`flagImg` / `drawFlag`) i després només es copien.
- No posis crides de dibuix dins de bucles que no els toquen, com el del públic (`STG.crowd`).
- Als dispositius tàctils el llenç intern és ×2–×3 i el navegador n'acaba l'escalat; a l'ordinador és més gran perquè es vegi més nítid.
