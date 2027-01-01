// Runs automatically after "cap sync". Adds the Let's Encrypt root certificate so older Android (7.0) can trust SICM's site.
const fs = require('fs');
(async () => {
  try {
    const r = await fetch('https://letsencrypt.org/certs/isrgrootx1.pem');
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const pem = await r.text();
    if (!pem.includes('BEGIN CERTIFICATE')) throw new Error('unexpected certificate data');
    const res = 'android/app/src/main/res';
    fs.mkdirSync(res + '/raw', { recursive: true });
    fs.mkdirSync(res + '/xml', { recursive: true });
    fs.writeFileSync(res + '/raw/isrg_root_x1.pem', pem);
    fs.writeFileSync(res + '/xml/network_security_config.xml',
      '<?xml version="1.0" encoding="utf-8"?>\n<network-security-config>\n  <base-config>\n    <trust-anchors>\n      <certificates src="system" />\n      <certificates src="@raw/isrg_root_x1" />\n    </trust-anchors>\n  </base-config>\n</network-security-config>\n');
    const mf = 'android/app/src/main/AndroidManifest.xml';
    let m = fs.readFileSync(mf, 'utf8');
    if (!m.includes('networkSecurityConfig')) m = m.replace('<application', '<application android:networkSecurityConfig="@xml/network_security_config"');
    fs.writeFileSync(mf, m);
    console.log('Android certificate patch applied');
  } catch (e) {
    console.log('Android certificate patch skipped: ' + e.message);
  }
})();
