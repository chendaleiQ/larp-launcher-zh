# Status

Last updated: 2026-12-15. Update this file at the end of every piece of work (see [CLAUDE.md](../CLAUDE.md)).

## Next session (written 2026-12-15 on Linux, the next one is on Windows)

Nothing is unpushed. `master` is v0.5.0 plus one feature, HDR on Linux (top of `CHANGELOG.md`, "Unreleased").

1. `git pull --ff-only`, then `cargo test`: the new code has not been built on Windows yet. It is Linux only, except for the HDR help text in `ui/i18n.js`.
2. CI for `master` is queued, because it waits for the self-hosted Windows runner. Once that runs, look at the result (`gh run list`).
3. **Undecided: release HDR as v0.5.1?** The maintainer was asked on 2026-12-15 and has not answered. Ask again; do not release unasked. The two issues below could go into the same version.
4. Two issues without an answer, neither examined closely:
   - [#1](https://github.com/jonathansigg/larp-launcher/issues/1) (v0.4.2): 1.3.1-rc.4 is shown as newer than 1.3.1. `releases::version_key` ranks a final version above its candidates, so first see whether v0.5.0 still does it, and where (list, update notice or installed version).
   - [#2](https://github.com/jonathansigg/larp-launcher/issues/2) (v0.4.2, larp v1.3.0): with MFG Unlocker on, larp does not choose Streamline; with `LARP_MFG_UNLOCKER=1` it does. The launcher drops inherited `LARP_*` and does not set this one. The reporter proposes to pass it on in `src/launch.rs` when `mfg_unlocker` is on in `menu_style.ini`, and asks what "Start without mods" should do. A patch is attached as a zip: untrusted, read it only, run nothing from it.
5. To try by hand on Windows with v0.5.0: the update from v0.4.2 through the launcher, *Prepare and play* / *Only prepare shaders* (larp's window opens there, that is expected) and *Stop*, installing a runtime from the Runtimes card.

## Now

- **Latest release:** v0.5.0 (2026-12-15): larp's combined releases for AMD and Linux, GitHub as the default source, shader preparation (`src/prepare.rs`), the Runtimes card (`src/runtimes.rs`), smooth scrolling on Linux, installation guides (`docs/install/`).
- Before it v0.4.2 (2026-12-11): new larp folders use git.larpcity.xyz. Before it v0.4.1: larp can be installed from its new home git.larpcity.xyz and other Git sites (`modhost::source_releases`, `source::OFFICIAL_REPOS`). Before it v0.4.0: Linux, Discover mods (PortWatch), mods from any Git repository, web demo.
- **Listed by larp:** [larpcity/larp#4673](https://github.com/larpcity/larp/pull/4673) was merged on 2026-12-11. larp's `docs/setup-and-quickstart.md` section 7 describes the launcher; the README's guide table names it.
- Also merged there: [larpcity/larp#4406](https://github.com/larpcity/larp/pull/4406) (larp logs the title's own setting values, read by `src/titlevalues.rs`) and [larpcity/larp#2668](https://github.com/larpcity/larp/pull/2668) (ultrawide cinematic bars).

## Waiting on others

- **SignPath Foundation** (free code signing): application submitted 2026-12-09, no answer known. When accepted:
  1. add the signing step to `.github/workflows/release.yml`
  2. remove "application pending" from the README's code signing policy and the release-notes footer in `release.yml`
  3. tell larp: section 7 of their guide says "unsigned" and that the checksum does not authenticate the publisher
- **Google** (brand verification of the Drive sign-in, logo): was waiting on a 24-hour limit on 2026-12-09; state since then unknown.

## Open

- **larp stays on GitHub** (its developers, 2026-12-10 and 2026-12-11; git.larpcity.xyz is a mirror and fallback). `source::DEFAULT_REPO` is GitHub again; v0.4.1 and v0.4.2 said that larp had moved. Folders made with v0.4.2 keep the mirror as their source; the Source page offers the switch.
- **HDR on Linux:** the launcher now sets `PROTON_ENABLE_WAYLAND=1` when HDR is on and the main screen is in HDR mode (`linux::wayland_for_hdr`, KDE only). A query program under GE-Proton11-17 got HDR10 for the screen with it and SDR without. Confirmed in the game (2026-12-15: `swap chain: HDR10 … active`, v1.3.1 on an RTX card). Not released yet. Not checked: mouse, full screen and Alt+Tab through Wayland, AMD cards, other desktops than KDE (the switch stays off there).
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
