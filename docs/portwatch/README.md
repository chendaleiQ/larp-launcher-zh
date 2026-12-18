# PortWatch listing images

Images for the larp Launcher listing on PortWatch: `banner.png` (1280x720), `icon.png` (256x256) and `gallery-*.png` (1280x720, made from the real UI renders in `docs/images/`).
`banner.html` is the source of the banner. Re-render it from the repository root with:
`google-chrome-stable --headless=new --user-data-dir=<temp dir> --hide-scrollbars --window-size=1280,720 --screenshot=docs/portwatch/banner.png file://$PWD/docs/portwatch/banner.html`
