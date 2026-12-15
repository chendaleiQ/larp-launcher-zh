# Status

Last updated: 2026-12-15. Update this file at the end of every piece of work (see [CLAUDE.md](../CLAUDE.md)).

## Next session (written 2026-12-15 on Windows)

1. Issue [#2](https://github.com/jonathansigg/larp-launcher/issues/2): fixed in v0.5.2 (the launcher wrote `mfg_unlocker = on`, larp accepts only `1`; `settings::repair_menu_flags` corrects old files before each start). Not tried in the game. Waiting for the reporter; close the issue when they confirm.
2. Issue [#1](https://github.com/jonathansigg/larp-launcher/issues/1) is answered and closed: a bug of v0.4.2, fixed since v0.5.0.
3. The self-hosted runner is online again since 2026-12-15 and works through the queued `master` runs, oldest first. On GitHub's Windows runner two tests that wait for PowerShell (`joblock::a_held_lock_survives_only_its_process`, `launch::start_reports_stderr_failure_and_logs_it`) ran into their time limits once when it was very slow; the rerun passed. Longer limits would help if it happens again.
4. **Open bug, shader preparation on Windows (seen 2026-12-15 with v0.5.1, larp's plugins on):** all pipelines were made and `preload done, leaving` was logged, then `vise-menu.asi` crashed (0xc0000005) while larp ended, and `larp.exe` stayed: no window, one thread, 13 GB. Stop in the launcher did not help either. `taskkill /F` answers "There is no running instance of the task" although tasklist lists the process: it has ended for Windows but a thread is stuck in it; only a restart of the PC removes it. What holds the thread is unknown.
   - The launcher says "Game is running" in that state, also after its own restart. To do: tell such a process from a running one and say that Windows must be restarted; `procs::stop_larp` throws its result away, report it; write guards must stay on, as larp's files may still be in use.
   - To check: whether the preparation without mods ends cleanly, and whether the 5 s of `end_hung_preparation` are involved.
   - The window is hidden on Linux only (`linux::can_hide`); on Windows it opens. Find out whether it can be hidden there.
5. **Screen choice (Windows), released in v0.5.3:** `src/screen.rs`, `ui/screen.js`. larp has no option for it, so the launcher moves larp's window after it appears and sets `LARP_RESOLUTION` for that run. Confirmed by the maintainer in the game (2026-12-15: borderless on a 4K TV beside an ultrawide main screen). Limits: no list on Linux; larp reads HDR from the first screen only (`crates/larp-gpu/src/hdr.rs`, `EnumOutputs(0)`), so its brightness values are those of the main screen.
   - **Safe Mode hint, same version:** larp leaves `cache/safe-mode.marker` while it runs; one left over makes the next start windowed, without mods and frame generation. `get_state.safe_next` shows the switch under PLAY, `prepare::skip_safe_mode` removes the marker. Alt+F4 ends larp cleanly. Checked headless and by unit test only, not yet with a real crash.
   - The maintainer does not want the game library (drafted 2026-12-15). Settings profiles: proposed, not decided.
   - While the maintainer plays, do not push `master` without `[skip ci]`: `LOCAL_RUNNER` builds on that PC. Push the tag first (GitHub builds it), then `master` with a `[skip ci]` commit on top, and start Pages by hand (`gh workflow run pages.yml`).
6. **Crash help, NVIDIA shader heap, released in v0.5.4:** `src/nvheap.rs` reads larp's line `nvidia … effective application: profile "X" …, shader heap …` from the start of the failed run's play.log and gives the fitting text and command for 0x887A0005/6: plain, with `--allow-existing-profile` (larp.exe in another program's profile), none (heap large enough, or a profile matched by path only). The texts are `crash.heap_*.fix` in `src/i18n.rs`; the panel shows the command with a copy button (`?scene=crash` in the stub). Without that line (older larp) the general text stays. Checked by unit tests, against the log of a real crash, and headless; not yet seen in the launcher after a real crash. After the heap was raised to 2048 MB the maintainer played 3.5 hours in one run without a crash (2026-12-15; before, it crashed after about ten minutes).
7. **Mod zips with a `mods` folder, released in v0.5.5:** own mods and Discover mods install the zip's whole `mods/` folder, also below one common top folder, with data in subfolders (`custom_mods::mods_root`, rules in development.md). Checked with unit tests and with LeonidaVoices v1.2.0 in a temp folder (install, state, delete); the maintainer tried the test build and confirmed it (2026-12-15). Open: two mods that both bring `ViceHook.dll` conflict, the second one is refused.
8. To try by hand on Windows: the update from v0.4.2 through the launcher, *Prepare and play* / *Only prepare shaders* (larp's window opens there, that is expected) and *Stop*, installing a runtime from the Runtimes card.

## Now

- **Latest release:** v0.5.5 (2026-12-15): mod zips with a `mods` folder install with their data.
- Before it v0.5.4 (2026-12-15): the crash help gives the NVIDIA shader heap command that fits the PC.
- Before it v0.5.3 (2026-12-15): choose the screen, Safe Mode explained.
- Before it v0.5.2 (2026-12-15): MFG Unlocker really switches on.
- Before it v0.5.1 (2026-12-15): HDR on Linux.
- Before it v0.5.0 (2026-12-15): larp's combined releases for AMD and Linux, GitHub as the default source, shader preparation (`src/prepare.rs`), the Runtimes card (`src/runtimes.rs`), smooth scrolling on Linux, installation guides (`docs/install/`).
- Before it v0.4.2 (2026-12-11): new larp folders use git.larpcity.xyz. Before it v0.4.1: larp can be installed from its new home git.larpcity.xyz and other Git sites (`modhost::source_releases`, `source::OFFICIAL_REPOS`). Before it v0.4.0: Linux, Discover mods (PortWatch), mods from any Git repository, web demo.
- **Listed by larp:** [larpcity/larp#4673](https://github.com/larpcity/larp/pull/4673) was merged on 2026-12-11. larp's `docs/setup-and-quickstart.md` section 7 describes the launcher; the README's guide table names it.
- Also merged there: [larpcity/larp#4406](https://github.com/larpcity/larp/pull/4406) (larp logs the title's own setting values, read by `src/titlevalues.rs`) and [larpcity/larp#2668](https://github.com/larpcity/larp/pull/2668) (ultrawide cinematic bars).

## Waiting on others

- **Google** (brand verification of the Drive sign-in, logo): refused again on 2026-12-15: "The website of your home page URL … is not registered to you". Others report the same for `github.io` pages even with a verified Search Console property; the one reported success used an own domain, verified by DNS as a *Domain* property. The sign-in itself works without it (`drive.file` is not a sensitive scope).
- **Website:** https://larplauncher.app/ since 2026-12-15 (domain and DNS at Cloudflare, records "DNS only"; GitHub Pages serves it, the custom domain is set in the repository's Pages settings; the old github.io address redirects). It was not on Google under the old address. Only the maintainer can do: verify the domain in the Search Console as a *Domain* property (DNS TXT), submit `sitemap.xml`, request indexing; in the Google Cloud project change the home page, the privacy policy and the terms URL and the authorized domain, then retry the brand verification after 24 hours.
- **larp's GitHub repository answered 404 on 2026-12-15 (evening)**, the whole account `larpcity` too; the mirror git.larpcity.xyz worked. `source::DEFAULT_REPO` points to GitHub. Check whether it is back before changing anything.

## Open

- **Code signing: SignPath Foundation declined** (answer to the application of 2026-12-09): not enough public visibility yet (stars, forks, contributors, articles, independent discussions); applying again later is welcome. Before that, collect evidence: independent posts, larp's guide naming the launcher, download numbers, more stars. On 2026-12-15: 4 stars, 0 forks, about 775 downloads (592 of them v0.4.2). When a certificate comes: signing step in `release.yml`, the README's code signing policy, the notes footer in `release.yml`, and larp's guide (section 7 says "unsigned").
  - **Plan (2026-12-15): no money for now, apply around June 2027** to [OSSign](https://ossign.org/) (free, Sweden; needs 6 months of activity, applications were suspended) and again to SignPath.
  - Paid fallback: Certum Open Source in the cloud (49 EUR a year, individuals only). Ask first about the country of residence and the donation link, and wait for news on the attack on Certum of 3 to 6 December 2026. Microsoft Artifact Signing takes individuals from the USA and Canada only. No certificate removes the SmartScreen warning at once.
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
