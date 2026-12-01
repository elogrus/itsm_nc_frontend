# itsm_nc

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

## GitHub Pages

При пуше в `main` workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) собирает приложение и публикует его в GitHub Pages. В настройках репозитория (**Settings → Pages → Build and deployment**) источник должен быть **GitHub Actions**.

Сайт доступен по адресу `https://<owner>.github.io/<repository>/`. Для этого при сборке задаётся `VITE_BASE_PATH=/<repository>/`: Vite использует его как `base`, а роутер берёт `import.meta.env.BASE_URL`. Локально `npm run dev` продолжает работать из корня.

Pages не умеет перенаправлять вложенные пути на `index.html`, поэтому автомат дополнительно кладёт `dist/404.html` — копию `index.html`. Прямые ссылки вида `/request/123` открываются через него, а роутер затем показывает нужную страницу.

Поскольку на Pages нет dev-прокси, при сборке задаются абсолютные адреса API:

- `VITE_API_BASE_URL=https://itsm-nc-backend.onrender.com/api`
- `VITE_DESK_API_BASE_URL=https://desk.makar-star.space`

Локально можно переопределить их в `.env.local` (см. [src/api/README.md](src/api/README.md)).

