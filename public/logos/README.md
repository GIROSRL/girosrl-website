# Loghi clienti — `public/logos/`

Cartella dei loghi mostrati nella sezione "Hanno scelto GIRO" della home
(`src/components/sections/client-logos.tsx`). I file referenziati sono
dichiarati in `src/content/clients.ts`.

## File attesi (5 brand attualmente in `clients.ts`)

| File                       | Brand                | Note                                              |
| -------------------------- | -------------------- | ------------------------------------------------- |
| `virauto.png`              | Virauto Ford Catania | Concessionaria — 8+ anni di partnership           |
| `sicilia-classica.png`     | Sicilia Classica     | Tour operator                                     |
| `south-unconventional.png` | South Unconventional | southunconventional.com                           |
| `sicilery.png`             | Sicilery             | Street food siciliano (Maastricht, NL)            |
| `helme.png`                | Helmè                | Boutique luxury Catania                           |

> Se manca un file, la griglia mostra automaticamente un **fallback testuale**
> con bordo tratteggiato — utile in staging ma da sostituire in produzione.

## Specifiche file

- **Formato preferito:** `.svg` (vettoriale, scala perfetta, ~5–20 KB)
- **Formato accettato:** `.png` su sfondo trasparente, ≥ 360px di larghezza (2× retina)
- **Sconsigliato:** `.jpg` (no trasparenza)
- **Altezza visiva target:** ~48 px su desktop (il componente forza `max-h-14`)
- **Colore:** monocromatico se possibile (verrà mostrato a `opacity: 0.7` e
  diventa 1 su hover). Loghi multicolor funzionano ma stonano un po' con
  il trattamento "wall of trust".

## Cambiare il path / aggiungere/togliere brand

Modifica `src/content/clients.ts`. Ogni entry supporta:

```ts
{
  slug: "nome-brand",         // chiave React + nome file consigliato
  name: "Nome Brand",         // visualizzato nel fallback / aria-label
  logo: "/logos/nome.png",    // path public/
  alt: "Descrizione accessibile",
  width: 180,                  // px nativi (ratio griglia)
  tagline: "8+ anni",          // opz — appare on-hover
  url: "https://brand.it",     // opz — rende il logo cliccabile
}
```

## Licensing

I loghi sono proprietà dei rispettivi brand. Usali solo dopo aver ottenuto
autorizzazione esplicita (es. via lettera/email del cliente) — preferibile
allegare al CRM una conferma scritta per ogni brand mostrato.
