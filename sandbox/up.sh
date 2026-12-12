#!/usr/bin/env bash
set -Eeuo pipefail
cd "$(dirname "$0")"
# Only install alongside the approved public site. Do not modify the real app.
fail(){ echo "STOP $*" >&2; exit 1; }
[[ $EUID == 0 ]] || fail 'run with sudo'
[[ -x /usr/local/bin/node ]] || fail 'missing Node'
/usr/local/bin/node -e 'if(+process.versions.node.split(".")[0]<24) process.exit(1)'
exec 9>/run/lock/unda-public.lock
flock -n 9 || fail 'busy'
PATH=/usr/sbin:/usr/bin:/sbin:/bin
nginx -t
pub=/etc/nginx/sites-enabled/unda-public
site=/etc/nginx/sites-enabled/unda-sandbox
unit=/etc/systemd/system/unda-sandbox.service
hook=/etc/letsencrypt/renewal-hooks/deploy/unda-sandbox
base=/var/www/unda-public/993b1c6172ef
acme=/var/www/unda-acme
cert=/etc/letsencrypt/live/app.unda.pro
grep -Fxq '# UNDA public pages. Managed release 993b1c6.' "$pub" || fail 'unexpected public config'
[[ -d "$base" && ! -L "$pub" ]] || fail 'unexpected public root'
grep -Eq '^    root /var/www/unda-public/(993b1c6172ef|trial-[a-f0-9]{12});$' "$pub" || fail 'unknown current version'
for file in "$site" "$unit" "$hook"; do
    [[ ! -L "$file" ]] || fail 'symlink'
    if [[ -e "$file" ]]; then grep -Fxq '# UNDA isolated trial' "$file" || fail 'unmanaged file'; fi
done
if [[ ! -e "$site" ]]; then
    if nginx -T 2>/dev/null | grep -E 'server_name .*app\.unda\.pro[ ;]' >/dev/null; then fail 'app already configured'; fi
fi
ip4=$(getent ahostsv4 app.unda.pro | awk 'NR==1{print $1}')
[[ -n "$ip4" ]] && ip -4 -o addr show scope global | grep -F " $ip4/" >/dev/null || fail 'DNS mismatch'
if ! systemctl is-active --quiet unda-sandbox && [[ -n "$(ss -Hltn 'sport = :3018')" ]]; then fail 'port in use'; fi
/usr/local/bin/node --test test.mjs
digest=$(sha256sum *.mjs trial.* app.conf unda-sandbox.service up.sh | sha256sum | cut -c1-12)
dest=/opt/unda-sandbox/$digest
root=/var/www/unda-public/trial-$digest
backup=$(mktemp -d /var/backups/unda-sandbox.XXXXXXXX)
echo "CHECKPOINT $backup"
mkdir -p -m 0755 "$dest/assets"
install -m 0644 flitt.mjs views.mjs server.mjs "$dest/"
install -m 0644 trial.css trial.js "$base"/assets/{ka.woff2,latin.woff2,wave.svg,fonts-license.txt} "$dest/assets/"
if [[ ! -d "$root" ]]; then
    staging=$(mktemp -d /var/www/unda-public/.new.XXXXXXXX)
    cp -R "$base/." "$staging/"
    /usr/local/bin/node landing.mjs "$staging"
    chmod -R u=rwX,go=rX "$staging"
    mv -T "$staging" "$root"
fi
grep -q 'id="checkout"' "$root/social/index.html" || fail 'missing checkout'
sed "s|TRIAL_DIR|$dest|g" app.conf > "$backup/new-site"
sed "s|TRIAL_DIR|$dest|g" unda-sandbox.service > "$backup/new-unit"
sed -E "s|^    root /var/www/unda-public/[^;]+;|    root $root;|" "$pub" > "$backup/new-public"
awk '/^# HTTPS/{exit}{print}' app.conf > "$backup/http"
cat > "$backup/renew" <<'HOOK'
#!/bin/sh
# UNDA isolated trial
set -eu
if [ "$RENEWED_LINEAGE" = /etc/letsencrypt/live/app.unda.pro ]; then
    /usr/sbin/nginx -t && /usr/bin/systemctl reload nginx
fi
HOOK
files=("$pub" "$site" "$unit" "$hook")
for i in "${!files[@]}"; do
    [[ ! -e "${files[i]}" ]] || cp -a "${files[i]}" "$backup/$i"
done
active=0; enabled=0
systemctl is-active --quiet unda-sandbox && active=1
systemctl is-enabled --quiet unda-sandbox 2>/dev/null && enabled=1
reconfigure(){ nginx -t && systemctl reload nginx; }
rollback(){
    rc=$?
    trap - EXIT
    if ((rc!=0)); then
        set +e
        echo "ROLLING BACK $backup"
        ((enabled)) || systemctl disable unda-sandbox 2>/dev/null
        ((active)) || systemctl stop unda-sandbox
        for i in "${!files[@]}"; do
            if [[ -e "$backup/$i" ]]; then cp -a "$backup/$i" "${files[i]}"; else rm -f -- "${files[i]}"; fi
        done
        systemctl daemon-reload
        ((active)) && systemctl restart unda-sandbox
        reconfigure
    fi
    exit "$rc"
}
trap rollback EXIT
install -m 0644 "$backup/new-unit" "$unit"
systemctl daemon-reload
systemctl restart unda-sandbox
curl -fsS --retry 6 --retry-connrefused --retry-delay 1 http://127.0.0.1:3018/ -o "$backup/local"
grep -Fq 'სატესტო ანგარიში' "$backup/local"
if [[ ! -s "$cert/fullchain.pem" ]]; then
    install -d -m 0755 "$acme/.well-known/acme-challenge"
    install -m 0644 "$backup/http" "$site"
    reconfigure || exit 1
    certbot certonly --webroot -w "$acme" -d app.unda.pro --cert-name app.unda.pro --non-interactive --keep-until-expiring
fi
openssl x509 -in "$cert/fullchain.pem" -noout -enddate -checkhost app.unda.pro
install -m 0755 "$backup/renew" "$hook"
install -m 0644 "$backup/new-site" "$site"
reconfigure || exit 1
verify(){
    local name=$1 url=$2 expected=$3
    for try in {1..8}; do
        if curl -fsS --max-time 5 --resolve "$name:443:127.0.0.1" "https://$name$url" -o "$backup/probe" && cmp -s "$backup/probe" "$expected"; then return 0; fi
        sleep 1
    done
    fail "HTTPS $name$url"
}
verify app.unda.pro / "$backup/local"
verify app.unda.pro /assets/trial.css "$dest/assets/trial.css"
verify app.unda.pro /assets/trial.js "$dest/assets/trial.js"
systemctl enable unda-sandbox
systemctl is-active --quiet unda-sandbox
install -m 0644 "$backup/new-public" "$pub"
reconfigure || exit 1
verify unda.pro / "$root/index.html"
verify unda.pro /social "$root/social/index.html"
verify unda.pro /assets/main.js "$root/assets/main.js"
echo "UNDA_TRIAL_HTTPS_OK $digest"
