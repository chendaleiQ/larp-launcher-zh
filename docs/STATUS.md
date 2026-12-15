# Status

Last updated: 2026-12-15. Update this file at the end of every piece of work (see [CLAUDE.md](../CLAUDE.md)).

## Next session (written 2026-12-15 on Windows)

1. **Not released yet:** the fix for issue [#2](https://github.com/jonathansigg/larp-launcher/issues/2) (top of `CHANGELOG.md`, "Unreleased"). The launcher wrote `mfg_unlocker = on` into `menu_style.ini`, larp accepts only `1`. New installs write `1`, `settings::repair_menu_flags` corrects old files before each start. Tests pass on Windows; not tried in the game and not built on Linux. The reporter was asked to check the next version; close the issue after that.
2. Issue [#1](https://github.com/jonathansigg/larp-launcher/issues/1) is answered and closed: a bug of v0.4.2, fixed since v0.5.0.
3. CI runs for `master` wait for the self-hosted runner, which was offline on 2026-12-15. The same commit passed on GitHub's runners through the tag v0.5.1, and all checks passed locally on Windows.
4. To try by hand on Windows: the update from v0.4.2 through the launcher, *Prepare and play* / *Only prepare shaders* (larp's window opens there, that is expected) and *Stop*, installing a runtime from the Runtimes card.

## Now

- **Latest release:** v0.5.1 (2026-12-15): HDR on Linux.
- Before it v0.5.0 (2026-12-15): larp's combined releases for AMD and Linux, GitHub as the default source, shader preparation (`src/prepare.rs`), the Runtimes card (`src/runtimes.rs`), smooth scrolling on Linux, installation guides (`docs/install/`).
- Before it v0.4.2 (2026-12-11): new larp folders use git.larpcity.xyz. Before it v0.4.1: larp can be installed from its new home git.larpcity.xyz and other Git sites (`modhost::source_releases`, `source::OFFICIAL_REPOS`). Before it v0.4.0: Linux, Discover mods (PortWatch), mods from any Git repository, web demo.
- **Listed by larp:** [larpcity/larp#4673](https://github.com/larpcity/larp/pull/4673) was merged on 2026-12-11. larp's `docs/setup-and-quickstart.md` section 7 describes the launcher; the README's guide table names it.
- Also merged there: [larpcity/larp#4406](https://github.com/larpcity/larp/pull/4406) (larp logs the title's own setting values, read by `src/titlevalues.rs`) and [larpcity/larp#2668](https://github.com/larpcity/larp/pull/2668) (ultrawide cinematic bars).

## Waiting on others

- **Google** (brand verification of the Drive sign-in, logo): was waiting on a 24-hour limit on 2026-12-09; state since then unknown.

## Open

- **Code signing: SignPath Foundation declined** (answer to the application of 2026-12-09): not enough public visibility yet (stars, forks, contributors, articles, independent discussions); applying again later is welcome. Before that, collect evidence: independent posts, larp's guide naming the launcher, download numbers, more stars. On 2026-12-15: 4 stars, 0 forks, about 775 downloads (592 of them v0.4.2). When a certificate comes: signing step in `release.yml`, the README's code signing policy, the notes footer in `release.yml`, and larp's guide (section 7 says "unsigned").
- **larp stays on GitHub** (its developers, 2026-12-10 and 2026-12-11; git.larpcity.xyz is a mirror and fallback). `source::DEFAULT_REPO` is GitHub again; v0.4.1 and v0.4.2 said that larp had moved. Folders made with v0.4.2 keep the mirror as their source; the Source page offers the switch.
- **HDR on Linux:** the launcher now sets `PROTON_ENABLE_WAYLAND=1` when HDR is on and the main screen is in HDR mode (`linux::wayland_for_hdr`, KDE only). A query program under GE-Proton11-17 got HDR10 for the screen with it and SDR without. Confirmed in the game (2026-12-15: `swap chain: HDR10 … active`, v1.3.1 on an RTX card). Released in v0.5.1. Not checked: mouse, full screen and Alt+Tab through Wayland, AMD cards, other desktops than KDE (the switch stays off there).
- **larp's Intel Arc builds** (`-arc` zips) are not listed: `releases::lines_of_tag` knows NVIDIA, AMD and Linux.
- **Not yet tried by hand:** a real shader preparation on the invisible screen (to its end, stopped, with *Play afterwards*) and on Windows; installing a runtime from the card; Streamline under Proton; installing mods from Discover mods and from other Git sites; updating WorldSmith; VISE under Proton; restoring a backup on Linux.
- **Linux, still missing:** the self-update, case-insensitive mod file names; a larp install without its own scripts is refused.
- **PresentMon is untested on real hardware**, including the administrator prompt. Feedback goes into 0.5.x.
- **"Game runs slightly fast" at 40 fps:** suspected `frame_rate = 40` (the game timer's least step makes parts run about 4/3 speed). 30 fps was suggested; not confirmed. If confirmed, show a hint next to the setting.
- **Stutter analysis (2026-12-09):** in the one log examined, the cause was the GPU limit (about 88 % busy, about 8900 draws in races), not shader loading (every pipeline came from the cache).
- **Full card memory (2026-12-15, Linux):** with full textures and DLSS "ultra quality" at a very wide resolution a run fell to 8 to 12 fps, card memory full and the GPU 100 % busy. Textures one level down and "quality" were suggested; the result is not known. larp's log then advises a larger streaming budget, which does not fit when the card is full.
- **Grainy picture (2026-12-15, Linux):** suggested film grain off, ray-traced shadows on medium, `ssro_sample_count` 4; the result is not known.
- Ideas from the roadmap: settings profiles; copy the shader cache into an existing installation (today: only into a new one).
- Only the maintainer can do: Fluxer posts (drafts were written), the repository's social preview image.

The public plan is in [ROADMAP.md](../ROADMAP.md).
