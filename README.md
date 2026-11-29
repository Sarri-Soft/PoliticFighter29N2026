# Politic Fighter 29N

Joc de lluita en pixel art amb els candidats de les eleccions generals del 29N, davant del Congrés dels Diputats. Un joc de [Sarri Soft](https://github.com/Sarri-Soft).

**▶ Juga-hi:** https://sarri-soft.github.io/PoliticFighter29N2026/

Funciona al navegador i al mòbil. Des del menú, *Descarrega el joc* et baixa un sol fitxer HTML per jugar sense internet.

## Modes
- 1 jugador contra la màquina (fàcil, normal o difícil)
- 2 jugadors al mateix dispositiu, amb teclat o comandaments
- Torneig de 4, 8 o 12 participants
- En línia amb un codi d'amic de 4 xifres

## Controls
| Acció | Jugador 1 | Jugador 2 | Comandament |
|---|---|---|---|
| Moure's / ajupir-se | A D / S | ← → / ↓ | creu o palanca |
| Saltar | W | ↑ | LB / RB |
| Cop de puny (de prop: agafar i llançar) | F | I | X |
| Puntada | G | O | A |
| Puntada rasa | J | L | B |
| Súper poder / LÍMIT | H | P | Y |

Esc o Start: pausa · M: música. Al mòbil hi ha un joystick i botons tàctils. Les tecles es poden canviar a *Controls*, i a *Ajuda* s'explica com funcionen els súper poders i el LÍMIT.

## Privadesa
El joc compta de manera anònima les visites i les partides (mode, personatges i dificultat). No es guarda cap dada personal, ni l'adreça IP, ni cap galeta.

## Desenvolupament
El codi és a `src/`. Després de fer-hi canvis, cal tornar a generar `index.html`, que és el fitxer que publica GitHub Pages:

```bash
./build.sh
```

- `index.html?intro=0` salta la intro de Sarri Soft.
- `index.html?net=local` permet provar el joc en línia amb dues pestanyes del mateix navegador.

El joc en línia fa servir [Supabase](https://supabase.com) per posar en contacte els dos jugadors i, quan la xarxa ho permet, una connexió directa entre els dos dispositius.
