---
title: 'v0.10.3: исправление ошибки компиляции в Astro 5 (PulseSpeakers)'
description: 'astro-component-kit 0.10.3 исправляет ошибку CompilerError в Astro 5, вызванную HTML-комментарием внутри условного выражения JSX в PulseSpeakers.astro. Спасибо @mikionakajima за отчёт в issue #1.'
date: '2026-12-10'
tag: 'Release'
heroImage: '/galaxy-bg.svg'
---

## Что исправлено в 0.10.3

**astro-component-kit 0.10.3** — патч-релиз, исправляющий ошибку компиляции в проектах на **Astro 5** при импорте компонентов из корневой точки входа `astro-component-kit`.

```bash
npm install astro-component-kit@0.10.3
```

### Исправлено: `CompilerError: Unexpected token` в `app/PulseSpeakers.astro:48:7`

В `PulseSpeakers.astro` HTML-комментарий (`<!-- Track Filter Tabs -->`) находился прямо внутри условного выражения `{!featuredOnly && (...)}`. Компилятор Astro 5 не допускает HTML-комментарии внутри JavaScript-выражений и выбрасывал `CompilerError` даже при импорте других компонентов из корневого экспорта.

- HTML-комментарий вынесен за пределы блока `{!featuredOnly && (...)}` в `src/components/lib/app/PulseSpeakers.astro`.
- Проверены все остальные файлы `.astro` в `src/components/lib/` — других подобных случаев нет.

## Благодарность

Большое спасибо **[@mikionakajima](https://github.com/mikionakajima)** за сообщение об ошибке в [issue #1](https://github.com/konstantinWDK/astro-components/issues/1) и точное указание строки!
