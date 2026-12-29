# Record Drift (`recorddrift.com`) — Tokyo Listening Bar Edition

**Record Drift** is a zero-dependency web application for global vinyl discovery inspired by intimate Tokyo Jazz Kissa listening bars. Drop the needle to discover real studio albums from artists originating across **196 countries** in real time.

---

## Project Structure

```text
record-drift/
├── index.html   # Split-screen listening deck, tuner rack, Obi-strip LP stand & crate drawer
├── styles.css   # Warm walnut, brushed brass & archival cream Jazz Kissa aesthetic
├── app.js       # MusicBrainz queue + localStorage cache + iTunes backup catalog & previews
├── preview.png  # Open Graph / Twitter social preview card (1200×630)
├── CNAME        # Custom domain for GitHub Pages (recorddrift.com)
├── robots.txt   # Search crawler configuration
├── sitemap.xml  # XML sitemap
└── README.md    # Setup & architecture notes
```

---

## Key Features

- **Analog Turntable Deck**: Technics-inspired strobe-dot platter, articulated brushed-brass tonearm, brass-and-ink orthographic coordinate globe plotting the locked country's live lat/lng pin, and 33⅓ RPM playback spin synced with 30-second previews.
- **Physical LP Stand with Obi Strip (帯)**: Every discovered album rests on a wooden stand wrapped with a dynamic Japanese Obi catalog strip (`RD-<CC>`, country code, release year) alongside editorial liner notes and on-demand tracklists.
- **3-Layer API Resilience**: Serialized MusicBrainz request queue (`1.2s` pacing + `9.5s` timeout), 24-hour `localStorage` caching for instant repeat digs, and automatic failover to the iTunes Storefront Album API whenever MusicBrainz pauses.
- **Persistent Record Crate & Direct Share Links**: Save LPs across visits (`S` shortcut), export your crate list, or copy a direct permalink (`?album=...` / `?itunes=...`) to any record on the deck.
