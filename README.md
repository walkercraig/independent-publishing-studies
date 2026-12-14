# Independent Publishing — Editorial Design & Typography Studies

Working HTML & CSS visual prototypes for:

1. **Craig Walker** (`craig-walker/`) — Personal papers, commonplace book, correspondence, and family heirloom (`#F4F4F2` monochrome).
2. **Chicago Journal** (`chicago-journal/`) — Independent civic newspaper and commentary (`#FBFAF6` paper, `#90C5E0` Chicago sky blue rule, `#A62736` civic red accent).
3. **Almanack** (`almanack/`) — American literary periodical in the lineage of Pat Dryburgh's Hitchens theme (`#F9F8F3` paper, `#14365E` federal navy, `#A62736` rubric red).

## Viewing Locally

To ensure browsers load all self-hosted `.woff2` font files (**Sorts Mill Goudy**, **iA Writer Quattro**, and **Source Sans 3 / Source Sans Pro**) without `file://` origin restrictions, serve this directory over a local HTTP server:

```powershell
python -m http.server 8420 --bind 127.0.0.1
```

Then open **http://127.0.0.1:8420/** in your browser (or double-click `start-preview.bat`).

## Live Study Controls

Every publication page includes a collapsible dark review bar at the bottom:

- **Study Switcher**: Jump directly between *Folio*, *Craig Walker*, *Chicago Journal*, and *Almanack* on the corresponding view (`Home`, `Archive`, or `Article`).
- **Typeface Comparison**: Toggle live between each site's **Study Default**, **All Sorts Mill Goudy**, **All iA Writer Quattro**, and **Source Sans** pairings. Font sizes, line-heights, and column measures are optically calibrated per typeface so comparisons are fair on both desktop and mobile.
- **Paragraph Rhythm**: Compare classical **Book Indent** (`1.5em` first-line indent, zero gap) against **Spaced** paragraphs.
- **Marginalia**: Toggle the scanned-pencil margin postscript specimen on *Craig Walker*'s long-form essay.
- **Uninterrupted Reading**: Click `Hide ×` or press `T` / `Esc` to hide all study chrome completely.
