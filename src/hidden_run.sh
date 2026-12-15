# Runs larp's run.sh (the arguments) on a screen nobody sees: an own KWin without output, with its
# own X server. For the shader preparation, which needs a window but no one to look at it.
# Without such a screen larp's window opens as usual. Started by launch.rs as `bash -c`.
dir=$(mktemp -d "${XDG_RUNTIME_DIR:-/tmp}/larp-launcher.XXXXXX") || exec bash "$@"
screen=
# KWin first: it writes its settings while it ends
cleanup() {
  rm -f "$dir/session"
  for ((i = 0; i < 50; i++)); do
    kill -0 "$screen" 2>/dev/null || break
    sleep 0.1
  done
  kill "$screen" 2>/dev/null
  rm -rf -- "$dir"
}
trap cleanup EXIT
# KWin ends together with this script, also when that is killed
cat > "$dir/session" <<EOF
#!/bin/bash
printf '%s\n' "\$DISPLAY" "\$XAUTHORITY" > "$dir/part"
mv "$dir/part" "$dir/display"
while [[ -e "$dir/session" ]] && kill -0 $$ 2>/dev/null; do sleep 0.5; done
EOF
chmod +x "$dir/session"
mkdir "$dir/config"
(
  unset DISPLAY WAYLAND_DISPLAY
  # its own settings folder: KWin would note the invisible screen in the user's monitor list
  export XDG_CONFIG_HOME="$dir/config"
  # its own session bus: there is a KWin on the user's
  exec dbus-run-session -- kwin_wayland --virtual --xwayland --width 1920 --height 1080 \
    --no-lockscreen --no-global-shortcuts --socket "larp-launcher-$$" \
    --exit-with-session "$dir/session" > /dev/null 2>&1
) &
screen=$!
for ((i = 0; i < 100; i++)); do
  [[ -s "$dir/display" ]] && break
  kill -0 "$screen" 2>/dev/null || break
  sleep 0.1
done
if [[ -s "$dir/display" ]]; then
  { read -r DISPLAY; read -r XAUTHORITY; } < "$dir/display"
  export DISPLAY XAUTHORITY PROTON_ENABLE_WAYLAND=0
  [[ -n "$XAUTHORITY" ]] || unset XAUTHORITY
  unset WAYLAND_DISPLAY
else
  echo "no invisible screen, larp's window opens" >&2
fi
bash "$@"
exit $?
