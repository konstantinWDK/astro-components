---
title: 'v0.10.4: полная совместимость с Astro 7.5 (с сохранением поддержки Astro 5 и 6)'
description: 'astro-component-kit 0.10.4 проверяет все 869 компонентов и 35 шаблонов на Astro 7.5 (Rust-компилятор, Vite 8 / Rolldown, Sätteri), гарантируя полную обратную совместимость для проектов на Astro 5 и 6.'
date: '2026-12-10'
tag: 'Release'
heroImage: '/galaxy-bg.svg'
---

## Что нового в 0.10.4

**astro-component-kit 0.10.4** полностью проверена на **Astro 7.5.0** — включая строгий Rust-компилятор `.astro`, **Vite 8 + Rolldown** и Markdown-движок **Sätteri** — без каких-либо ломающих изменений для проектов на **Astro 5** и **Astro 6**.

```bash
npm install astro-component-kit@0.10.4
```

## Аудит всех 869 компонентов и 35 шаблонов на Astro 7.5

Astro 7 перешёл на более строгий Rust-компилятор `.astro`, сборщик Vite 8 / Rolldown и `compressHTML: 'jsx'`. Мы обновили рабочее окружение до `astro@7.5.0`, `@astrojs/sitemap@3.7.7` и `@astrojs/check@0.9.12` и прогнали полную проверку (`registry:check`, `astro check` на 1 704 файлах и `astro build --timings` для всех 4 081 страниц):

- **0 ошибок и 0 предупреждений** во всех компонентах, секциях и шаблонах.
- **Ускорение сборки**: prerender-бандл ускорился с ~39с до **22,2с**, клиентский бандл — с ~4,5с до **1,22с**.
- **Обновление Content Collections**: импорт `z` в `src/content.config.ts` перенесён с устаревшего `astro:content` на `astro/zod`.
- **Кэширование очистки CSS**: добавлено кэширование анализа inline `<style>` в `astro.config.mjs`.

## Безопасно для пользователей Astro 5 и Astro 6

Обновление до `0.10.4` не сломает существующие проекты на Astro 5 или 6:

- `peerDependencies.astro` остаётся `>=5.0.0` (поддержка Astro 5, 6 и 7).
- `engines.node` остаётся `>=22.12.0` (при этом сам Astro 7.4+ требует Node `>=22.23.4`).
- Компоненты в `src/components/lib/` используют только общие API (`astro/types` и `astro:components`) без зависимостей, специфичных для Astro 7.
