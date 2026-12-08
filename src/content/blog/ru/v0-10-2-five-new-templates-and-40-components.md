---
title: 'v0.10.2: пять новых шаблонов, 40 интерактивных компонентов и сортировка каталога по новизне'
description: 'astro-component-kit 0.10.2 добавляет пять многостраничных шаблонов — KLANGWERK, FORMA FOUNDRY, KISSA PRESS, COTA 3000 и TALA ROASTERS — с 40 интерактивными компонентами без зависимостей, выводом новых шаблонов первыми и обновлённым MCP.'
date: '2026-12-08'
tag: 'Release'
heroImage: '/galaxy-bg.svg'
---

## Что нового в 0.10.2

**astro-component-kit 0.10.2** расширяет библиотеку до **35 готовых многостраничных шаблонов** и **869 зарегистрированных компонентов**: пять новых самобытных шаблонов со своими дизайн-системами, без стоковых фотографий и с реальными интерактивными инструментами без внешних зависимостей.

```bash
npm install astro-component-kit@0.10.2
```

## Пять новых шаблонов (29 страниц, 40 компонентов)

- **KLANGWERK (`synth-lab`)**: лаборатория модульных синтезаторов в индустриальном стиле Дитера Рамса (6 страниц). Включает рабочий 16-шаговый Web Audio-секвенсор (`SynthSequencer`), SVG-осциллограф (`SynthHero`), каталог Eurorack с калькулятором стойки 84 HP и питания ±12V (`SynthModuleGrid`), 5-модульный SVG-патчбей (`SynthPatchbay`), инженерные спецификации (`SynthSpecSheet`) и журнал прошивок STM32 (`SynthFirmwareLog`).
- **FORMA FOUNDRY (`type-foundry`)**: независимая словолитня в швейцарском стиле (5 страниц). Содержит редактируемый заголовок (`TypeHero`), интерактивный тестер шрифтов (`TypeSpecimenTester`), инспектор анатомии глифов 220px с SVG-линиями (`TypeGlyphInspector`), калькулятор лицензий (`TypeLicenseCalculator`), каталог семейств (`TypeFamilyCatalog`) и галерею проектов In-Use на чистом CSS/SVG (`TypeInUseGallery`).
- **KISSA PRESS (`vinyl-kissa`)**: виниловый лейбл, завод прессовки и японский listening bar (6 страниц). Включает обложки с полосами *obi* и выдвижным 12" диском (`VinylHero`), интерактивный проигрыватель сторон A/B с переключением 33⅓/45 RPM и Web Audio-превью (`VinylTurntablePreview`), синхронизированный каталог (`VinylCrateBrowser`), калькулятор прессовки (`VinylPressingCalculator`) и бронь Hi-Fi-кабинок (`VinylListeningBar`).
- **COTA 3000 (`alpine-atlas`)**: швейцарский альпийский топографический атлас и справочник приютов (6 страниц). Включает топографический главный экран с координатами UTM (`TopoHero`), интерактивный профиль высот SVG (`TopoElevationProfile`), каталог маршрутов SAC T2–T5 (`TopoRouteIndex`), табло состояния приютов (`TopoRefugeBoard`), калькулятор веса рюкзака (`TopoPackCalculator`) и таблицу контрольных точек SAC/Munter (`TopoWaypointTable`).
- **TALA ROASTERS (`coffee-roastery`)**: скандинавский обжарщик спешелти-кофе и Brew Lab (6 страниц). Включает главный экран микролота (`RoastHero`), 6-осевой SVG-радар вкусов (`RoastFlavorMatrix`), калькулятор пропорций и живой пошаговый таймер пролива для V60/AeroPress/Chemex/Espresso (`RoastBrewTimer`), карточки лотов (`RoastLotCards`), отчёт о прозрачности цены *farm-gate* (`RoastTransparencyLedger`) и конструктор подписки (`RoastSubscriptionBuilder`).

Все шаблоны поддерживают светлую и тёмную темы, контраст WCAG AA, навигацию с клавиатуры и экспорты по путям `astro-component-kit/templates/<slug>`.

## Каталог и MCP

- **Новые шаблоны первыми**: страница `/templates` теперь всегда показывает самые свежие шаблоны вверху на всех языках (`en`, `es`, `ru`).
- **MCP-сервер**: все 5 шаблонов и 40 компонентов доступны в `list_templates`, `get_template` и `search_components`.
