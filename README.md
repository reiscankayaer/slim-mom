# SlimMom

Günlük kalori hesabı ve yemek günlüğü. React + Redux Toolkit + Vite (`client`), Express + MongoDB (`server`).

## Kurulum

Node.js 20.19 veya üstü gerekir.

```bash
git clone <repo-adresi>
cd slim-mom
git checkout dev
npm install --prefix client
npm install --prefix server
cp client/.env.template client/.env
cp server/.env.template server/.env
```

`server/.env` içindeki `DB_URI` alanına MongoDB adresini, `JWT_SECRET` alanına kendi ürettiğiniz anahtarı yazın. `.env` dosyaları repoya gönderilmez.

```bash
npm start --prefix client     # http://localhost:3000
npm run dev --prefix server   # http://localhost:3001
npm test --prefix client
npm run lint --prefix client
```

API belgeleri: http://localhost:3001/api-docs. Yeni bir endpoint yazınca `server/docs/swagger.json` dosyasına ekleyin.

## Ortam değişkenleri

| Dosya | Değişken | Açıklama |
| --- | --- | --- |
| client | `VITE_API_URL` | API adresi |
| client | `VITE_SKIP_AUTH` | `true` iken özel sayfalar girişsiz açılır, yalnızca `npm start` ile. Sunucunuz çalışıyorsa `false` yapıp giriş sayfasından girin |
| server | `PORT` | Varsayılan 3001 |
| server | `DB_URI` | MongoDB bağlantı adresi |
| server | `JWT_SECRET` | Token imza anahtarı. Üretmek için: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| server | `CLIENT_URL` | CORS izni verilen frontend adresi |

## Nerede çalışacağım?

Her bileşen ve route dosyasında Trello kart kodu yazar. Kendi kartınızı bulmak için:

```bash
grep -rn "TODO K1" client/src server --include="*.js*" --exclude-dir=node_modules
```

## Kurallar

- Dal: `dev` üzerinden `feature/k1-modal`. PR hedefi `dev`, bir kart bir PR.
- Dosya adı küçük harf ve tire (`daily-calories-form.jsx`), bileşen adı PascalCase.
- Değişken camelCase, sabit UPPER_SNAKE_CASE.
- Renkler yalnızca `client/src/styles/variables.css` içinden kullanılır.
- `console.log` bırakılmaz.
- `variables.css`, `store.js`, `app.js` ve `app.jsx` değişecekse önce gruba haber verin.
- Ortak `Button` ve `Input` bileşenlerini kullanın. `Button` bir sayfaya gidecekse `to` verin: `<Button to={ROUTES.LOGIN}>`.
- Muz, çilek ve yapraklı arka plan hazır: sayfaya `<FruitBackground />` koyun.
- SVG ikon: `import IconPlus from '../../assets/icons/icon-plus.svg?react'`
- JSX içeren dosyanın uzantısı `.jsx` olmalı, testler de `.test.jsx`.
- Ortam değişkenleri `VITE_` ile başlar, kodda `import.meta.env.VITE_API_URL` diye okunur.
- Görseller `client/src/assets/images` içinde, 1x ve 2x WebP. Dekoratif görselleri CSS'te şöyle kullanın:

```css
background-image: image-set(
  url('../../assets/images/banana.webp') 1x,
  url('../../assets/images/banana@2x.webp') 2x
);
```

## Yayına alma

1. Backend'i Render'a koyun (kök klasör `server`, başlatma komutu `npm start`). Ortam değişkenleri: `DB_URI`, `JWT_SECRET` ve `CLIENT_URL=https://reiscankayaer.github.io`.
2. GitHub'da **Settings > Pages > Source** için **GitHub Actions** seçin.
3. **Settings > Secrets and variables > Actions > Variables** altına `VITE_API_URL` ekleyin: `https://<render-adresi>/api`.
4. `dev` dalını `main`'e birleştirin. Site `https://reiscankayaer.github.io/slim-mom/` adresinde yayına girer.
