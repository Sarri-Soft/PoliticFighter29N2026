# Politic Fighter 29N

Joc de lluita en pixel art amb els candidats de les eleccions generals del 29N, davant del Congrés dels Diputats.
Un joc d'Estudi Sarri.

**Juga-hi:** obre `index.html` al navegador, o visita la pàgina de GitHub Pages del repositori.

## Modes
- 1 jugador contra la màquina (fàcil, normal, difícil)
- 2 jugadors al mateix dispositiu (teclat o dos comandaments)
- Torneig de 4, 8 o 12 participants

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

Esc o Start: pausa · M: música. Les tecles i els botons es poden canviar a *Controls i ajuda*.
Al mòbil hi ha un joystick i botons tàctils.

- **Súper poder:** cal la barra d'energia plena; després hi ha 10 s d'espera.
- **LÍMIT:** un sol cop per combat, a la 3a ronda, amb menys del 50 % de vida i la barra plena.

## Desenvolupament
El codi és a `src/`, dividit en mòduls numerats. Després de canviar-lo, executa:

```bash
./build.sh
```

Això torna a generar `index.html`, que és el fitxer que publica GitHub Pages. No té dependències ni cal instal·lar res.
