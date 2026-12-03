# Web U Dvou slunečnic + administrace

## Co je ve složce

| Soubor / složka | K čemu je |
|---|---|
| `index.html` | samotný web |
| `img/` | fotky (nové fotky z administrace se ukládají do `img/uploads/`) |
| `data/` | obsah, který se mění v administraci: týdenní menu, důležité informace, galerie, jídelní lístek |
| `admin/` | administrace (adresa webu + `/admin`) |
| `functions/api/` | přihlášení do administrace přes GitHub (běží na Cloudflare) |

## Spuštění krok za krokem

### 1. Nahrát soubory na GitHub
1. Otevřete repozitář **sustekweby/u-dvou-slunecnic-test**.
2. **Add file → Upload files**.
3. Ze složky `u-dvou-slunecnic` přetáhněte do okna **všechno, co je uvnitř** (index.html, README.md a složky admin, data, functions, img). Nepřetahujte samotnou složku.
4. Dole klikněte na **Commit changes**.

> Kdybyste repozitář přejmenoval, změňte název i v `admin/config.yml` (řádek `repo:`).

### 2. Zapnout web na Cloudflare Pages
1. Cloudflare → **Workers & Pages → Create → Pages → Connect to Git**.
2. Propojte GitHub a vyberte repozitář `u-dvou-slunecnic-test`.
3. Nastavení sestavení: **Framework preset: None**, **Build command: nechat prázdné**, **Build output directory: `/`**.
4. **Save and Deploy**. Za chvíli dostanete adresu typu `https://u-dvou-slunecnic-test.pages.dev`. Tu si zapište.

### 3. Povolit přihlášení do administrace (GitHub OAuth App)
1. GitHub → vpravo nahoře profilovka → **Settings → Developer settings → OAuth Apps → New OAuth App**.
2. Vyplňte:
   - **Application name:** U Dvou slunečnic – administrace
   - **Homepage URL:** vaše adresa z Cloudflare, např. `https://u-dvou-slunecnic-test.pages.dev`
   - **Authorization callback URL:** stejná adresa + `/api/callback`, např. `https://u-dvou-slunecnic-test.pages.dev/api/callback`
3. **Register application**. Zkopírujte **Client ID**, pak klikněte na **Generate a new client secret** a zkopírujte i ten (ukáže se jen jednou).

### 4. Vložit klíče do Cloudflare
1. Cloudflare → váš Pages projekt → **Settings → Variables and Secrets** (pro Production).
2. Přidejte:
   - `GITHUB_CLIENT_ID` = Client ID z GitHubu
   - `GITHUB_CLIENT_SECRET` = Client secret z GitHubu (typ **Secret**)
3. Uložte a v záložce **Deployments** dejte u posledního nasazení **Retry deployment**, ať se klíče načtou.

> Client secret nikomu neposílejte ani ho nevkládejte do chatu. Patří jen do Cloudflare.

### 5. Vyzkoušet
1. Otevřete `https://…pages.dev/admin`.
2. **Přihlásit se přes GitHub** → povolit.
3. Zkuste změnit třeba oznámení v „Důležité informace“ → **Zveřejnit**. Za 1–2 minuty je změna na webu.

### 6. Přístup pro paní Vaňkovou (a kolegyni)
1. Ať si založí vlastní účet na github.com (zdarma).
2. V repozitáři: **Settings → Collaborators → Add people** → její uživatelské jméno.
3. Ona přijme pozvánku z e-mailu a pak se přihlašuje na `…/admin` stejně jako vy.

### 7. Napojení na doménu (až bude souhlas od ISOL)
Cloudflare Pages projekt → **Custom domains → Set up a custom domain** → `udvouslunecnic.cz` a `www.udvouslunecnic.cz`. Cloudflare ukáže záznamy, které se mají u ISOL nastavit. Záznamy MX (e-maily) se nemění.

## Co v administraci jde měnit
- **Týdenní menu:** dny, polévka, jídla a ceny + víkendová nabídka
- **Důležité informace:** oznámení nahoře na webu, otevírací doba, kdy vaříme, menu s sebou, rezervace, telefon, stravenky
- **Fotogalerie:** přidat, smazat, přeřadit fotky, kategorie (pivnice a restaurace / salonky / jídlo / venku)
- **Jídelní a nápojový lístek:** záložky, skupiny, položky a ceny

Vzhled webu se v administraci měnit nedá, aby se nic nerozbilo. Větší změny dělá Martin Šůstek (732 164 724).
