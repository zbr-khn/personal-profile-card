# Zubair Ahmed Khan

Open index.html directly in a browser. The local page uses an embedded copy of resume.pdf. On a web server, put index.html and resume.pdf together.

## Editing

Use Node.js with npm. From the work directory run npm ci and then npm run build. The build updates index.html in the parent folder.

Edit main.tsx for profile text, links and project previews. The theme and download controls are in actions.tsx. The adapted 21st.dev Elias component is in components/ui. Change profile.css to adjust the layout. Replace profile.webp with a square photograph and rebuild to change the portrait. After replacing resume.pdf, rebuild to refresh the embedded local download.
