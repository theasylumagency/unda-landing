#!/usr/bin/env bash
# UNDA public pages, release 993b1c6172efcdcf2fe1c1dbcaf71a52605c287a.
# bash install.sh check   : offline verification, no installation
# sudo bash install.sh web : serve HTTP, allow HTTP(S) with UFW
# sudo bash install.sh live : web + Let's Encrypt, redirects and renewal
# DNS is managed separately. No changes to SSH, the app, the database or mail.
(
set -Eeuo pipefail
deploy_public() {
export PATH=/usr/sbin:/usr/bin:/sbin:/bin
export LC_ALL=C
umask 022
mode=${1:-check}
case $mode in check|web|live) ;; *) echo "Expected check, web or live"; exit 2;; esac
fail(){ echo "UNDA STOP: $*" >&2; exit 1; }
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
unpack_site
echo "8c65eec630578f33f990cbef9a144f4799ef78c0e83c751a39705349eedc1fe3  $tmp/site.tgz" | sha256sum -c - --quiet
mkdir "$tmp/site"
tar xzf "$tmp/site.tgz" --no-same-owner -C "$tmp/site"
cat > "$tmp/files.sha256" <<'HASHES'
5bd1c7c76c85bbb635d6d05df209daabebd38ac9daccf4e89f29e4ab347ef03a  index.html
26be31587b016f6b8f6b14cefaa20123869a4c7c7c2b8ae2dea80e16243dbdea  social/index.html
e651c80c151f7587a5f4f6152469256922c84bfb6df21d6e028f787134d05034  assets/atelier.webp
ce5a578b196eda1214696ddd63fb65ec30c58d9ff1f5c2affaed550d2254a1ca  assets/fonts-license.txt
b31b7282fdfba688ecbe401cbda5b3cda45c24e652457cfec694dc6bb5fb5a5d  assets/ka.woff2
3a0fad3f17674efb7a94667aae5df2ef4f57f84c9129c3882bc6698dad53ac48  assets/latin.woff2
e0955c2c8b96f73ae6a757f8476a1fc25b884cce675e393cdbbc69b1acfb1836  assets/main.css
b9c236534acc9e210903634b444f96613f5c113816a8a6fe7fabebe520d156d1  assets/main.js
3652b755191424f6d64f7d389d0472f5a1dbc1cea69325a9c0ab4dab9d909383  assets/sea.js
e7e4248daf22153b4523b0fc021ca107e0ffafbaf138c32f4d24f65ae092b4b6  assets/wave.svg
HASHES
(cd "$tmp/site" && sha256sum -c --quiet "$tmp/files.sha256")
echo "UNDA_BUNDLE_OK 993b1c6172ef"
if [ "$mode" = check ]; then exit 0; fi
[ "$(id -u)" = 0 ] || fail "Use sudo"
target=$(getent ahostsv4 unda.pro | awk 'NR==1{print $1}')
[ -n "$target" ] && ip -4 -o addr show scope global | grep -F " $target/" >/dev/null || fail "Unexpected IPv4"
echo "Global IPv6 on server:"
ip -6 -o addr show scope global
exec 9>/run/lock/unda-public.lock
flock -n 9 || fail "Another deployment is running"
nginx -t
ufw status | grep -q '^Status: active$' || fail "Unexpected firewall state"
site=/etc/nginx/sites-enabled/unda-public
default=/etc/nginx/sites-enabled/default
docroot=/var/www/unda-public/993b1c6172ef
acme=/var/www/unda-acme
cert=/etc/letsencrypt/live/unda.pro
backup=$(mktemp -d /var/backups/unda-public.XXXXXXXX)
echo "NGINX_BACKUP $backup"
if [ -e "$site" ] || [ -L "$site" ]; then
    [ -f "$site" ] && [ ! -L "$site" ] && grep -qFx '# UNDA public pages. Managed release 993b1c6.' "$site" || fail "Unknown managed file"
fi
if [ -e "$default" ] || [ -L "$default" ]; then
    [ -L "$default" ] && [ "$(readlink -f "$default")" = /etc/nginx/sites-available/default ] || fail "Custom default vhost"
    original=$(dpkg-query -W -f='${Conffiles}\n' nginx-common | awk '$1=="/etc/nginx/sites-available/default"{print $2}')
    [ "$original" = "$(md5sum "$default" | cut -d' ' -f1)" ] || fail "Default vhost modified"
fi
for f in /etc/nginx/sites-enabled/* /etc/nginx/conf.d/*.conf; do
    [ ! -e "$f" ] || [ "$f" = "$site" ] || [ "$f" = "$default" ] || fail "Check existing vhost $f"
done
if [ ! -d "$docroot" ]; then
    install -d -m 0755 /var/www/unda-public
    stage=$(mktemp -d /var/www/unda-public/.new.XXXXXXXX)
    cp -R "$tmp/site/." "$stage/"
    chmod -R u=rwX,go=rX "$stage"
    mv -T "$stage" "$docroot"
fi
(cd "$docroot" && sha256sum -c --quiet "$tmp/files.sha256")
install -d -m 0755 "$acme/.well-known/acme-challenge"

write_config() {
  echo '# UNDA public pages. Managed release 993b1c6.'
  cat <<'CONF'
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name _;
    access_log off;
    return 404;
}
server {
    listen 80;
    listen [::]:80;
    server_name unda.pro www.unda.pro;
    access_log off;
    location ^~ /.well-known/acme-challenge/ {
        root /var/www/unda-acme;
        default_type text/plain;
        try_files $uri =404;
    }
CONF
  if [ "$1" = tls ]; then
    cat <<'CONF'
    location / { return 308 https://unda.pro$request_uri; }
}
server {
    listen 443 ssl default_server;
    listen [::]:443 ssl default_server;
    server_name _;
    ssl_reject_handshake on;
    access_log off;
    return 404;
}
server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name www.unda.pro;
    access_log off;
    ssl_certificate /etc/letsencrypt/live/unda.pro/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/unda.pro/privkey.pem;
    return 308 https://unda.pro$request_uri;
}
server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name unda.pro;
    access_log off;
    ssl_certificate /etc/letsencrypt/live/unda.pro/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/unda.pro/privkey.pem;
CONF
  fi
  cat <<'CONF'
    root /var/www/unda-public/993b1c6172ef;
    server_tokens off;
    charset utf-8;
    add_header X-Content-Type-Options nosniff always;
    add_header Referrer-Policy strict-origin-when-cross-origin always;
    add_header Content-Security-Policy "default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'" always;
    location = / { try_files /index.html =404; }
    location = /social { try_files /social/index.html =404; }
    location = /social/ { try_files /social/index.html =404; }
    location ^~ /assets/ { try_files $uri =404; expires 1h; }
    location / { return 404; }
}
CONF
}
activate() {
    local phase=$1
    write_config "$phase" > "$tmp/$phase.conf"
    [ ! -e "$site" ] || cp -a "$site" "$backup/before-$phase"
    if [ -L "$default" ]; then mv "$default" "$backup/default"; fi
    if install -m 0644 "$tmp/$phase.conf" "$site" && nginx -t && systemctl reload-or-restart nginx; then
        systemctl enable nginx
        return 0
    fi
    echo "Restoring nginx configuration"
    if [ -e "$backup/before-$phase" ]; then
        cp -a "$backup/before-$phase" "$site"
    else
        mv "$site" "$backup/rejected-$phase"
    fi
    if [ -L "$backup/default" ] && [ ! -e "$backup/before-$phase" ]; then mv "$backup/default" "$default"; fi
    nginx -t
    if systemctl is-active --quiet nginx; then systemctl reload nginx; fi
    fail "Nginx rejected $phase configuration"
}
verify() {
    local protocol=$1 port=$2 addr=$3 route disk http_code
    for route in / /social /social/ /assets/main.css /assets/main.js /assets/sea.js /assets/ka.woff2 /assets/latin.woff2 /assets/wave.svg /assets/atelier.webp /assets/fonts-license.txt; do
        case "$route" in /) disk=/index.html;; /social|/social/) disk=/social/index.html;; *) disk=$route;; esac
        http_code=$(curl --noproxy '*' --max-time 10 -fsS --resolve "unda.pro:$port:$addr" "$protocol://unda.pro$route" -o "$tmp/response" -w '%{http_code}')
        [ "$http_code" = 200 ] && cmp -s "$tmp/response" "$docroot$disk" || fail "Response differs: $route"
    done
}
if [ ! -f "$site" ] || ! grep -q 'ssl_certificate ' "$site"; then
    activate web
    verify http 80 127.0.0.1
    verify http 80 '[::1]'
    echo "UNDA_HTTP_OK 993b1c6172ef"

else
    systemctl start nginx
fi
ufw allow 80/tcp
ufw allow 443/tcp
echo "UNDA_WEB_READY 993b1c6172ef"
if [ "$mode" = web ]; then exit 0; fi
if [ ! -s "$cert/fullchain.pem" ] || ! openssl x509 -in "$cert/fullchain.pem" -checkend 86400 -noout >/dev/null; then
    python3 - <<'PY'
import socket,subprocess,json,ipaddress,sys
local={ipaddress.ip_address(a['local']) for iface in json.loads(subprocess.check_output(['ip','-j','addr','show'])) for a in iface.get('addr_info',[]) if a['scope']=='global'}
for domain in ('unda.pro','www.unda.pro'):
    addresses={ipaddress.ip_address(row[4][0]) for row in socket.getaddrinfo(domain,80,0,socket.SOCK_STREAM)}
    print('DNS',domain,*map(str,addresses))
    if not addresses.issubset(local) or not any(addr.version==4 for addr in addresses):
        sys.exit('UNDA_DNS_WAIT: check A and AAAA, then rerun live. HTTP remains active.')
PY
    if ! command -v certbot >/dev/null; then
        export DEBIAN_FRONTEND=noninteractive
        apt-get -qq update
        apt-get -qq -y --no-install-recommends install certbot
    fi
    certbot certonly --webroot -w "$acme" -d unda.pro -d www.unda.pro --cert-name unda.pro \
      --non-interactive --agree-tos --register-unsafely-without-email --keep-until-expiring
fi
for name in unda.pro www.unda.pro; do
    openssl x509 -in "$cert/fullchain.pem" -noout -checkhost "$name" | grep -q 'does match' || fail "Wrong certificate for $name"
done
activate tls
install -d /etc/letsencrypt/renewal-hooks/deploy
cat > "$tmp/reload" <<'HOOK'
#!/bin/sh
set -eu
if [ "$RENEWED_LINEAGE" = /etc/letsencrypt/live/unda.pro ]; then
    /usr/sbin/nginx -t && /usr/bin/systemctl reload nginx
fi
HOOK
install -m 0755 "$tmp/reload" /etc/letsencrypt/renewal-hooks/deploy/unda-public
systemctl enable --now certbot.timer
verify https 443 127.0.0.1
verify https 443 '[::1]'
for url in http://unda.pro/social https://www.unda.pro/social; do
    result=$(curl --noproxy '*' --resolve unda.pro:80:127.0.0.1 --resolve www.unda.pro:443:127.0.0.1 --max-time 10 -fsS "$url" -o /dev/null -w '%{http_code} %{redirect_url}')
    [ "$result" = '308 https://unda.pro/social' ] || fail "Unexpected redirect $result"
done
openssl x509 -in "$cert/fullchain.pem" -noout -dates -issuer -ext subjectAltName
systemctl is-active nginx certbot.timer
echo "UNDA_HTTPS_OK 993b1c6172ef"
exit 0
}
unpack_site() {
    cp -- "$(dirname "${BASH_SOURCE[0]}")/site.tgz" "$tmp/site.tgz"
}
deploy_public "$@"
)
