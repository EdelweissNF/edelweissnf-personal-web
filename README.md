# EdelweissNF
Static two-page site. No build step, no dependencies.
- index.html: personal page; portfolio/index.html: projects
- css/: base (tokens), personal (shared + home), portfolio
- js/: main (safe DOM helpers), projects (content), portfolio (cards), network (3D canvas)

## Deploy (GitHub Pages)
Put all files at the repo root on a branch, review, merge to main. Settings > Pages > Deploy from a branch > main / root.
assets/ is empty for now; add screenshots to assets/images/.

## Security limits
CSP is set by meta tag. GitHub Pages cannot send custom headers, so there is no frame-ancestors protection.
