# Wedding Invitation 1: Royal Palace Night

A cinematic wedding invitation website for a North Indian Hindu wedding in Udaipur. This is a sample invitation with a fictional couple, Aditya and Ishita.

**What a guest sees**
- **The palace gate.** A real photograph of the brass doors of the Rose Gate, City Palace Jaipur. The guest taps, the doors swing inward, the City Palace of Udaipur appears through the doorway at night, and the camera walks through.
- **Their own name.** `?to=Sharma%20Family` prints "Dear Sharma Family" on the gate and in the hero. The WhatsApp link preview shows it too, via `/api/og`.
- **English and Hindi**, switched from the floating button.
- **Saat Phere.** A pinned scroll scene: each round of scrolling walks the couple around the sacred fire, lights a diya and shows one of the seven promises.
- **The details.** Countdown to the phera muhurat, all events with time and dress code, Add to calendar (Google Calendar, or an .ics file on iPhone and Mac), directions, travel notes and RSVP.

**Design rules**
- Palette: sindoor-black and ivory with one antique-gold accent. No glows.
- Gradient foil only on the couple's names.
- Photos show places and ritual objects only (palace doors, marigold, henna, kathputli, the sacred fire, a sheesh mahal), never posed couple shots.
- No dashes in any copy.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Where things are

| Path | What |
|---|---|
| `src/content/wedding.ts` | All names, dates, events, photos and copy (English and Hindi) |
| `src/theme/` | This design's intro (palace doors), Saat Phere scene and ornaments |
| `src/engine/` | Shared invite engine (sections, dates, language, music, RSVP) |
| `src/app/api/` | `og` link preview, `ics` calendar files, `rsvp` replies (sample mode: not stored) |
| `public/photos/` | Optimised photographs (see CREDITS.md) |

To turn this into a client's invite, edit `src/content/wedding.ts` and swap the photos. Have every Hindi string proofread before delivery.
