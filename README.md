# Personal Profile Card

Zubair Ahmed Khan’s interactive developer profile includes a project carousel, a downloadable résumé and a light/dark switch that remembers your choice. Hover over the portrait to see it in colour, or tap it on a touchscreen to toggle colour on and off.

## Run locally

Open `index.html` in a browser. The page includes the compiled React app, fonts, photo and an offline copy of the résumé. For web hosting, serve `index.html` and `resume.pdf` together.

## Edit and build

Install Node.js and npm, then run the following from the repository root.

```sh
cd work
npm ci
npm run build
```

Edit `work/main.tsx` for the profile and projects, `work/actions.tsx` for the switch and download, and `work/profile.css` for styling. The hero adapts the Elias author component from 21st.dev. Rebuild after changing the source, portrait or PDF to refresh the standalone page.
