// Geschützter Bereich: entschlüsselt /intern/inhalt.json ausschließlich im Browser.
// Passphrase und Klartext werden weder übertragen noch gespeichert.
export const ITERATIONEN = 600000;

const vonBase64 = (text) => Uint8Array.from(atob(text), (zeichen) => zeichen.charCodeAt(0));

export async function schluesselAbleiten(passphrase, salz, iterationen, verwendung) {
  const basis = await crypto.subtle.importKey('raw', new TextEncoder().encode(passphrase.normalize('NFC')), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt: salz, iterations: iterationen },
    basis, { name: 'AES-GCM', length: 256 }, false, [verwendung],
  );
}

export async function entschluesseln(paket, passphrase) {
  const schluessel = await schluesselAbleiten(passphrase, vonBase64(paket.salz), paket.iterationen, 'decrypt');
  const klartext = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: vonBase64(paket.iv) }, schluessel, vonBase64(paket.daten));
  return new TextDecoder().decode(klartext);
}

async function seiteStarten() {
  const status = document.querySelector('[data-intern-status]');
  const formular = document.querySelector('[data-intern-formular]');
  const ausgabe = document.querySelector('[data-intern-ausgabe]');
  let paket;
  try {
    const antwort = await fetch('/intern/inhalt.json', { cache: 'no-cache' });
    if (!antwort.ok) throw new Error(String(antwort.status));
    paket = await antwort.json();
  } catch {
    status.textContent = 'Der geschützte Bereich konnte nicht geladen werden. Bitte laden Sie die Seite neu.';
    return;
  }
  if (!paket.daten) {
    status.textContent = 'Derzeit ist kein geschützter Inhalt hinterlegt.';
    return;
  }
  status.textContent = '';
  formular.hidden = false;
  formular.addEventListener('submit', async (ereignis) => {
    ereignis.preventDefault();
    const feld = formular.querySelector('input');
    const knopf = formular.querySelector('button');
    knopf.disabled = true;
    status.textContent = 'Wird geöffnet …';
    try {
      ausgabe.innerHTML = await entschluesseln(paket, feld.value);
      ausgabe.hidden = false;
      formular.hidden = true;
      status.textContent = 'Geöffnet. Beim Neuladen oder Verlassen der Seite wird der Bereich wieder gesperrt.';
      ausgabe.focus();
    } catch {
      status.textContent = 'Die Passphrase passt nicht. Bitte prüfen Sie die Eingabe.';
    }
    feld.value = '';
    knopf.disabled = false;
  });
}

if (typeof document !== 'undefined') seiteStarten();
