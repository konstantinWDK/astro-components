// src/i18n/componentTranslationsExtra.ts
// Localized descriptions for the SVG charts & statistics and the additional sections.
import type { ComponentTranslation } from './componentTranslations';

export const componentTranslationsExtra: Record<string, ComponentTranslation> = {
  // ── App & Dashboard ─────────────────────────────────────────
  'app-sidebar': {
    es: "Barra lateral SaaS con selector de espacio de trabajo, navegación agrupada con iconos y contadores, modo compacto y tarjeta de plan.",
    ru: "Боковое меню SaaS: переключатель рабочего пространства, группы пунктов с иконками и счётчиками, компактный режим и карточка тарифа.",
  },
  'app-topbar': {
    es: "Barra superior con búsqueda ⌘K, notificaciones con no leídas, cambio de tema y menú de usuario.",
    ru: "Верхняя панель с поиском ⌘K, уведомлениями, переключателем темы и меню пользователя.",
  },
  'page-header': {
    es: "Cabecera de página de app con migas, descripción, selector de periodo, botones y pestañas.",
    ru: "Заголовок страницы приложения: хлебные крошки, описание, выбор периода, кнопки и вкладки.",
  },
  'data-table': {
    es: "Tabla con búsqueda, chips de estado, columnas ordenables, selección de filas, acciones masivas, paginación y celdas tipadas.",
    ru: "Таблица с поиском, фильтрами статусов, сортировкой, выбором строк, массовыми действиями, пагинацией и типизированными ячейками.",
  },
  'room-rack': {
    es: "Línea de tiempo de reservas: habitaciones por días con barras de color por estado, marca de hoy y panel de detalle.",
    ru: "Шахматка бронирований: номера по дням, цветные полосы по статусу, отметка «сегодня» и панель деталей.",
  },
  'housekeeping-board': {
    es: "Tablero de estado de habitaciones por planta (limpia, sucia, en revisión, ocupada, fuera de servicio) con filtros y cambio rápido.",
    ru: "Доска статусов номеров по этажам: чистый, грязный, проверка, занят, не работает — с фильтрами и быстрым переключением.",
  },
  'arrivals-board': {
    es: "Lista de recepción con llegadas, salidas y huéspedes alojados, con check-in / check-out en un clic.",
    ru: "Список ресепшена: заезды, выезды и проживающие, заселение и выселение в один клик.",
  },
  'guest-profile-card': {
    es: "Ficha CRM con avatar, nivel de fidelidad, contacto, estadísticas, preferencias, próxima estancia y notas.",
    ru: "Карточка CRM: аватар, уровень лояльности, контакты, статистика, предпочтения, ближайший заезд и заметки.",
  },
  'settings-section': {
    es: "Bloque de ajustes con título y ayuda junto a una tarjeta de campos con Guardar / Cancelar y confirmación.",
    ru: "Блок настроек: заголовок и подсказка рядом с карточкой полей, кнопки «Сохранить/Отмена» и подтверждение.",
  },
  'switch-row': {
    es: "Fila de ajustes con etiqueta, descripción e interruptor accesible.",
    ru: "Строка настроек с подписью, описанием и доступным переключателем.",
  },
  'team-members': {
    es: "Gestión de equipo con roles, estado, invitaciones y eliminación en dos pasos.",
    ru: "Управление командой: роли, статусы, приглашения и удаление в два шага.",
  },
  'plan-usage-card': {
    es: "Resumen de facturación con plan, renovación, medidores de uso con umbrales, método de pago y mejora de plan.",
    ru: "Сводка по оплате: тариф, продление, счётчики использования с порогами, способ оплаты и повышение тарифа.",
  },
  'auth-card': {
    es: "Inicio de sesión / registro a pantalla partida con SSO, mostrar contraseña, validación y panel de marca.",
    ru: "Вход и регистрация на разделённом экране: SSO, показ пароля, проверка и панель бренда.",
  },
  // ── E-commerce ──────────────────────────────────────────────
  'shop-header-editorial': {
    es: "Cabecera editorial de tienda: línea de aviso, logotipo centrado, mega menú con destacado, cambio de tema y contador de la bolsa en vivo.",
    ru: "Редакционная шапка магазина: строка объявления, логотип по центру, мега-меню, переключатель темы и живой счётчик корзины.",
  },
  'shop-hero-editorial': {
    es: "Hero de tienda estilo revista con titular serif gigante, palabra en cursiva, imagen destacada con pie y cinta en movimiento.",
    ru: "Hero магазина в журнальном стиле: крупный serif-заголовок, курсивное слово, главное фото с подписью и бегущая строка.",
  },
  'shop-collection-mosaic': {
    es: "Cuadrícula asimétrica de colecciones con una pieza destacada, numeración, recuento y enlaces subrayados.",
    ru: "Асимметричная сетка коллекций с главной плиткой, нумерацией, количеством товаров и ссылками.",
  },
  'shop-product-rail': {
    es: "Carrusel de productos con scroll-snap, tarjetas minimalistas numeradas, flechas y barra de progreso.",
    ru: "Карусель товаров со scroll-snap, нумерованными минималистичными карточками, стрелками и прогрессом.",
  },
  'shop-lookbook': {
    es: "«Compra el look»: imagen con puntos numerados que abren fichas con añadir a la bolsa, con lista accesible equivalente.",
    ru: "«Купить образ»: фото с точками, открывающими карточки товаров с кнопкой «в корзину», и доступный список.",
  },
  'shop-values-marquee': {
    es: "Franja de valores de marca: marquesina en cursiva gigante y columnas numeradas.",
    ru: "Полоса ценностей бренда: крупная курсивная бегущая строка и нумерованные колонки.",
  },
  'shop-reviews-editorial': {
    es: "Opiniones de clientes en grandes citas serif, una a una, con producto, paginación numerada y nota media.",
    ru: "Отзывы покупателей крупными serif-цитатами по одной, с товаром, нумерацией и общей оценкой.",
  },
  'shop-newsletter-editorial': {
    es: "Suscripción editorial de gran tamaño con campo subrayado, consentimiento y validación en línea.",
    ru: "Крупная редакционная подписка с полем-подчёркиванием, согласием и проверкой.",
  },
  'shop-footer-wordmark': {
    es: "Footer de tienda con columnas de enlaces, contacto, métodos de pago y logotipo gigante de borde a borde.",
    ru: "Футер магазина с колонками ссылок, контактами, способами оплаты и огромным логотипом.",
  },
  'shop-category-hero': {
    es: "Cabecera de catálogo con migas, título de categoría gigante con recuento, intro, subcategorías y franja de imágenes.",
    ru: "Шапка каталога: хлебные крошки, крупное название категории с количеством, описание, подкатегории и изображения.",
  },
  'product-card-minimal': {
    es: "Tarjeta de producto editorial: imagen alta que cambia al pasar el ratón, tallas de añadido rápido, nombre, precio y colores.",
    ru: "Редакционная карточка товара: высокое фото со сменой при наведении, быстрый выбор размера, название, цена и цвета.",
  },
  'filter-bar': {
    es: "Barra horizontal de catálogo con chips de categoría, panel de refinado (precio, color, stock), orden y contador.",
    ru: "Горизонтальная панель каталога: чипы категорий, панель уточнения (цена, цвет, наличие), сортировка и счётчик.",
  },
  'cart-page-list': {
    es: "Página completa de la bolsa: productos con cantidad y eliminar, nota de regalo, progreso a envío gratis y resumen.",
    ru: "Полная страница корзины: товары с количеством и удалением, подарочная записка, прогресс бесплатной доставки и итог.",
  },
  'cart-toast': {
    es: "Notificaciones apiladas en vivo: «Añadido al carrito» con acción para ver el carrito y cualquier aviso propio enviado con el evento ack:notify.",
    ru: "Живые всплывающие уведомления: «Добавлено в корзину» с кнопкой корзины и любые свои сообщения через событие ack:notify.",
  },
  'live-activity-toast': {
    es: "Aviso rotativo de compras recientes (prueba social) que entra y sale; se pausa al pasar el ratón y se puede cerrar durante la sesión.",
    ru: "Сменяющиеся уведомления о недавних покупках (социальное доказательство); пауза при наведении и закрытие на сессию.",
  },
  'countdown-banner': {
    es: "Cuenta atrás en vivo para ofertas con días, horas, minutos y segundos, CTA y estado finalizado; fecha fija o plazo por visitante.",
    ru: "Живой обратный отсчёт распродажи — дни, часы, минуты, секунды, кнопка и состояние «завершено»; фиксированная дата или срок для каждого посетителя.",
  },
  'stock-indicator': {
    es: "Aviso de stock bajo con barra de nivel y contador en vivo de personas viendo el producto.",
    ru: "Уведомление о малом остатке со шкалой и живым счётчиком просматривающих товар.",
  },
  'cart-store': {
    es: "Estado del carrito sin frameworks compartido por todos los componentes de tienda: persistencia en localStorage, sincronización entre pestañas, botones de añadir y formato de precios.",
    ru: "Состояние корзины без фреймворков для всех компонентов магазина: хранение в localStorage, синхронизация вкладок, кнопки «в корзину» и формат цен.",
  },
  'store-product-card': {
    es: "Tarjeta de producto con ilustración o foto, insignia, valoración, colores, precio anterior, favoritos y botón de añadir al carrito.",
    ru: "Карточка товара с иллюстрацией или фото, бейджем, рейтингом, цветами, старой ценой, избранным и кнопкой «в корзину».",
  },
  'product-grid': {
    es: "Cuadrícula responsiva de tarjetas de producto con estado vacío; es el objetivo de FilterSidebar y ProductToolbar.",
    ru: "Адаптивная сетка карточек товаров с пустым состоянием — цель для FilterSidebar и ProductToolbar.",
  },
  'store-header': {
    es: "Barra de navegación de tienda con desplegables de categorías, buscador, cuenta y carrito con contador en vivo; menú móvil incluido.",
    ru: "Шапка магазина с выпадающими категориями, поиском, аккаунтом и корзиной с живым счётчиком; мобильное меню в комплекте.",
  },
  'cart-drawer': {
    es: "Carrito lateral con cantidades, eliminar, progreso hacia envío gratis y subtotal. Modal accesible con foco atrapado.",
    ru: "Выезжающая корзина с количеством, удалением, прогрессом до бесплатной доставки и итогом. Доступное модальное окно.",
  },
  'promo-bar': {
    es: "Barra de anuncios con mensajes rotativos, pausa al pasar el ratón y botón de cerrar recordado durante la sesión.",
    ru: "Тонкая панель объявлений с ротацией сообщений, паузой при наведении и кнопкой закрытия.",
  },
  'store-hero': {
    es: "Hero de tienda con titular en degradado, CTAs, cifras de confianza y producto destacado flotante.",
    ru: "Hero магазина с градиентным заголовком, кнопками, цифрами доверия и парящим избранным товаром.",
  },
  'category-tiles': {
    es: "Cuadrícula de categorías con ilustraciones, número de productos y flecha animada.",
    ru: "Сетка категорий с иллюстрациями, количеством товаров и анимированной стрелкой.",
  },
  'trust-badges': {
    es: "Fila de garantías de la tienda (envío, devoluciones, pago seguro y soporte) en estilo tarjeta, en línea o dividido.",
    ru: "Ряд гарантий магазина — доставка, возврат, безопасная оплата и поддержка — в виде карточек, строки или с разделителями.",
  },
  'filter-sidebar': {
    es: "Filtros de categoría, precio, color, valoración y stock que filtran y ordenan una ProductGrid al instante, sincronizados con la URL.",
    ru: "Фильтры по категории, цене, цвету, рейтингу и наличию, мгновенно фильтрующие и сортирующие ProductGrid с синхронизацией URL.",
  },
  'product-toolbar': {
    es: "Cabecera de catálogo con contador de resultados en vivo y selector de orden (ModernSelect) conectado a FilterSidebar.",
    ru: "Заголовок каталога с живым счётчиком результатов и сортировкой (ModernSelect), связанной с FilterSidebar.",
  },
  'product-gallery': {
    es: "Visor de imágenes de producto con escenario grande y miniaturas navegables con teclado; genera vistas ilustradas si no hay fotos.",
    ru: "Просмотр изображений товара с большим окном и миниатюрами с клавиатурной навигацией; без фото создаёт иллюстрированные ракурсы.",
  },
  'variant-picker': {
    es: "Muestras de color o tallas como grupo de radios nativo que mantiene sincronizado el botón de añadir al carrito.",
    ru: "Выбор цвета или размера как нативная группа радиокнопок, синхронизированная с кнопкой «в корзину».",
  },
  'product-buy-box': {
    es: "Bloque de compra de la ficha: precio, ahorro, color y talla, cantidad, añadir al carrito, comprar ya y detalles desplegables.",
    ru: "Блок покупки на странице товара: цена, скидка, цвет и размер, количество, «в корзину», «купить сейчас» и раскрывающиеся детали.",
  },
  'order-summary': {
    es: "Resumen lateral del checkout con productos, códigos promocionales, envío, impuestos y total en vivo según el método de envío.",
    ru: "Боковая сводка заказа с товарами, промокодами, доставкой, налогом и живым итогом по выбранному способу доставки.",
  },
  'checkout-form': {
    es: "Checkout en una página (contacto, entrega, envío y pago) con autocompletado, validación y confirmación animada.",
    ru: "Оформление заказа на одной странице — контакты, доставка, способ доставки и оплата — с автозаполнением, проверкой и анимированным подтверждением.",
  },
  'product-media': {
    es: "Imagen de producto: una foto real o un fondo tintado con una de 16 ilustraciones de producto a línea.",
    ru: "Изображение товара: реальное фото или цветной фон с одной из 16 линейных иллюстраций товаров.",
  },
  'product-rating': {
    es: "Valoración con estrellas de solo lectura con relleno fraccionario, valor y número de reseñas, con una única etiqueta accesible.",
    ru: "Рейтинг звёздами только для чтения с дробной заливкой, значением и числом отзывов и единой доступной подписью.",
  },
  // ── Charts & statistics ─────────────────────────────────────
  'chart-frame': {
    es: 'Contenedor accesible compartido por todos los gráficos SVG: tarjeta, cabecera, leyenda, tooltip y tabla de datos alternativa.',
    ru: 'Общая доступная оболочка для всех SVG-графиков: карточка, заголовок, легенда, подсказка и таблица данных.',
  },
  'line-chart': {
    es: 'Gráfico de líneas SVG multiserie con curvas suaves, lineales o escalonadas, relleno degradado y tooltip con cruceta.',
    ru: 'Многосерийный SVG-график линий с плавными, линейными или ступенчатыми кривыми, градиентной заливкой и перекрестием.',
  },
  'stacked-area-chart': {
    es: 'Gráfico de áreas apiladas o normalizadas al 100% que muestra cómo cada capa contribuye al total.',
    ru: 'Накопительный график областей (или нормированный до 100%), показывающий вклад каждого слоя в общий итог.',
  },
  'range-area-chart': {
    es: 'Banda de mínimo/máximo con línea de mediana, ideal para percentiles de latencia, temperaturas o rangos de precio.',
    ru: 'Полоса минимума/максимума с линией медианы — для перцентилей задержки, температур и ценовых диапазонов.',
  },
  'forecast-line-chart': {
    es: 'Datos reales en línea continua y proyección discontinua con cono de confianza y divisor de «Hoy».',
    ru: 'Факт сплошной линией, прогноз пунктиром с расширяющимся коридором доверия и отметкой «Сегодня».',
  },
  'slope-chart': {
    es: 'Comparación antes/después entre dos momentos con líneas ascendentes y descendentes en colores de estado.',
    ru: 'Сравнение «до/после» между двумя моментами времени с растущими и падающими линиями в цветах статуса.',
  },
  'bump-chart': {
    es: 'Gráfico de ranking en el tiempo que sigue la posición de cada entidad con nodos numerados.',
    ru: 'График изменения рейтинга во времени с пронумерованными узлами позиций для каждой сущности.',
  },
  'sparkline-chart': {
    es: 'Mini tendencia en línea, área o micro-barras para tablas, tarjetas KPI y texto corrido.',
    ru: 'Компактный спарклайн (линия, область или микро-столбцы) для таблиц, KPI-карточек и текста.',
  },
  'grouped-bar-chart': {
    es: 'Barras verticales agrupadas para comparar varias series entre categorías, con extremos redondeados.',
    ru: 'Сгруппированные вертикальные столбцы для сравнения нескольких серий по категориям со скруглёнными концами.',
  },
  'stacked-bar-chart': {
    es: 'Barras apiladas verticales u horizontales con modo 100% y separación de 2px entre segmentos.',
    ru: 'Вертикальные или горизонтальные накопительные столбцы с режимом 100% и зазором 2px между сегментами.',
  },
  'horizontal-bar-chart': {
    es: 'Ranking en barras horizontales con etiquetas y valores, un solo color y resaltado opcional.',
    ru: 'Рейтинг в горизонтальных столбцах с подписями и значениями, одним цветом и опциональной подсветкой.',
  },
  'diverging-bar-chart': {
    es: 'Barras horizontales que divergen desde cero para varianzas, sentimiento y deltas de resultados.',
    ru: 'Горизонтальные столбцы, расходящиеся от нуля, для отклонений, тональности и дельт P&L.',
  },
  'waterfall-chart': {
    es: 'Gráfico de cascada que muestra cómo un valor inicial crece o se reduce con pasos positivos y negativos.',
    ru: 'Каскадная диаграмма: как начальное значение растёт или снижается за счёт положительных и отрицательных шагов.',
  },
  'histogram-chart': {
    es: 'Agrupa valores en intervalos iguales y muestra la distribución con marcadores de media y mediana.',
    ru: 'Разбивает значения на равные интервалы и показывает распределение с отметками среднего и медианы.',
  },
  'lollipop-chart': {
    es: 'Tallos finos con puntos de valor y línea de objetivo opcional; alternativa ligera a las barras.',
    ru: 'Тонкие стержни с точками значений и опциональной линией цели — лёгкая альтернатива столбцам.',
  },
  'dumbbell-chart': {
    es: 'Dos puntos conectados por fila que muestran la diferencia entre antes/después o dos grupos.',
    ru: 'Две соединённые точки в каждой строке показывают разрыв между «до/после» или двумя группами.',
  },
  'bullet-chart': {
    es: 'Barras KPI frente a objetivo con bandas cualitativas de rendimiento y estado explícito.',
    ru: 'Компактные KPI-полосы против цели с качественными диапазонами и явным статусом выполнения.',
  },
  'population-pyramid': {
    es: 'Barras horizontales enfrentadas que comparan dos grupos en franjas ordenadas como edades.',
    ru: 'Встречные горизонтальные столбцы для сравнения двух групп по упорядоченным диапазонам, например возрасту.',
  },
  'radial-bar-chart': {
    es: 'Arcos de progreso concéntricos sobre una escala 0–100% con lista de desglose etiquetada.',
    ru: 'Концентрические дуги прогресса по шкале 0–100% с подписанным списком значений.',
  },
  'segmented-bar-chart': {
    es: 'Una barra segmentada de parte-del-todo con etiquetas y desglose; más clara que una tarta.',
    ru: 'Одна сегментированная полоса «часть целого» с подписями и разбивкой — нагляднее круговой диаграммы.',
  },
  'pie-chart': {
    es: 'Tarta o dona en SVG puro con separación entre porciones, total central y lista de valores.',
    ru: 'Круговая или кольцевая диаграмма на чистом SVG с зазорами, итогом в центре и списком значений.',
  },
  'gauge-chart': {
    es: 'Indicador semicircular de progreso hacia un objetivo con el valor siempre visible como texto.',
    ru: 'Полукруглый индикатор прогресса к цели со значением, всегда показанным текстом.',
  },
  'waffle-chart': {
    es: 'Cuadrícula de 10×10 donde cada casilla es un 1% del total; visión intuitiva de porcentajes.',
    ru: 'Сетка 10×10, где каждая клетка — 1% целого; интуитивное отображение процентов.',
  },
  'treemap-chart': {
    es: 'Treemap cuadriculado donde el área de cada bloque es proporcional a su valor, agrupado por color.',
    ru: 'Squarified-тримап, где площадь плитки пропорциональна значению, с группировкой по цвету.',
  },
  'funnel-chart': {
    es: 'Embudo de conversión con etapas, caída entre pasos y tasa de conversión global.',
    ru: 'Воронка конверсии с этапами, потерями между шагами и общей конверсией.',
  },
  'sunburst-chart': {
    es: 'Dona jerárquica de dos niveles con categorías padre en el interior y sus hijos en el anillo exterior.',
    ru: 'Двухуровневая иерархическая диаграмма: родительские категории внутри, дочерние — во внешнем кольце.',
  },
  'activity-rings': {
    es: 'Anillos concéntricos de objetivos con valores, metas y porcentaje; superar el 100% da otra vuelta.',
    ru: 'Концентрические кольца целей со значениями и процентами; более 100% продолжает новый круг.',
  },
  'scatter-plot': {
    es: 'Diagrama de dispersión X/Y para hasta tres grupos con formas distintas y línea de tendencia.',
    ru: 'Диаграмма рассеяния X/Y для трёх групп с разными формами маркеров и линией тренда.',
  },
  'bubble-chart': {
    es: 'Dispersión de tres variables donde el área de la burbuja codifica una tercera medida.',
    ru: 'Пузырьковая диаграмма трёх переменных: площадь пузыря кодирует третью величину.',
  },
  'box-plot-chart': {
    es: 'Resumen de distribución por grupo con mediana, caja IQR, bigotes y valores atípicos.',
    ru: 'Ящик с усами по группам: медиана, межквартильный размах, усы и выбросы из сырых данных.',
  },
  'heatmap-chart': {
    es: 'Mapa de calor matricial con rampa secuencial de un solo tono, valores y leyenda de escala.',
    ru: 'Матричная тепловая карта с одноцветной последовательной шкалой, значениями и легендой.',
  },
  'punch-card-chart': {
    es: 'Matriz día × hora de puntos cuyo tamaño codifica el volumen de actividad.',
    ru: 'Матрица «день × час», где площадь точки отражает объём активности.',
  },
  'polar-area-chart': {
    es: 'Sectores de igual ángulo con radio proporcional al área para categorías cíclicas como meses.',
    ru: 'Секторы равного угла с радиусом по площади для цикличных категорий, например месяцев.',
  },
  'radar-chart': {
    es: 'Gráfico de araña SVG que compara hasta tres entidades en 5–8 atributos con escala común.',
    ru: 'SVG-радар для сравнения до трёх сущностей по 5–8 атрибутам на общей шкале.',
  },
  'sankey-chart': {
    es: 'Diagrama de flujo de dos columnas donde el grosor de cada cinta codifica el volumen.',
    ru: 'Двухколоночная диаграмма потоков, где толщина ленты отражает объём перехода.',
  },
  'candlestick-chart': {
    es: 'Gráfico de velas OHLC con velas alcistas huecas y bajistas rellenas para no depender del color.',
    ru: 'Свечной график OHLC: растущие свечи полые, падающие — заполненные, чтобы не зависеть от цвета.',
  },
  'kpi-stat-tile': {
    es: 'Tarjeta de estadística con número destacado, variación con icono y texto, periodo y sparkline.',
    ru: 'Плитка KPI с крупным числом, изменением (иконка + текст), периодом сравнения и спарклайном.',
  },
  'kpi-trend-grid': {
    es: 'Cuadrícula responsive de tarjetas KPI con sparklines; la fila superior clásica de un dashboard.',
    ru: 'Адаптивная сетка KPI-плиток со спарклайнами — классический верхний ряд дашборда.',
  },
  'meter-gauge': {
    es: 'Velocímetro con zonas de estado etiquetadas y aguja animada para lecturas en directo.',
    ru: 'Спидометр с подписанными зонами статуса и анимированной стрелкой для живых показаний.',
  },
  'goal-progress-chart': {
    es: 'Progreso acumulado hacia un objetivo frente al ritmo lineal ideal, con indicador de adelanto o retraso.',
    ru: 'Накопленный прогресс к цели против идеального линейного темпа с показателем опережения/отставания.',
  },
  'retention-cohort-table': {
    es: 'Matriz triangular de retención por cohortes sombreada en un solo tono con medias por periodo.',
    ru: 'Треугольная матрица удержания по когортам с одноцветной шкалой и средними по периодам.',
  },
  'metric-delta-table': {
    es: 'Tabla comparativa con barras en línea, valores actuales y previos, variaciones y sparklines.',
    ru: 'Сравнительная таблица со встроенными полосами, текущими и прошлыми значениями, дельтами и спарклайнами.',
  },

  // ── Sections ────────────────────────────────────────────────
  'hero-minimal-centered': {
    es: 'Hero centrado y tipográfico con píldora de anuncio, palabra destacada, dos CTAs y señales de confianza.',
    ru: 'Типографский центрированный hero с плашкой-анонсом, выделенным словом, двумя CTA и сигналами доверия.',
  },
  'hero-terminal': {
    es: 'Hero para desarrolladores con terminal animada y comando de instalación con copiar al portapapeles.',
    ru: 'Hero для разработчиков с анимированным терминалом и командой установки с копированием.',
  },
  'hero-waitlist': {
    es: 'Hero de prelanzamiento con fondo aurora, captura de email accesible, validación y prueba social.',
    ru: 'Hero перед запуском с фоном «аврора», доступной формой email, валидацией и социальным доказательством.',
  },
  'hero-dashboard-preview': {
    es: 'Hero SaaS con maqueta de dashboard en vivo construida con tarjetas KPI y gráfico de líneas del kit.',
    ru: 'SaaS-hero с живым макетом дашборда из KPI-плиток и SVG-графика линий набора.',
  },
  'feature-icon-grid': {
    es: 'Cuadrícula de características de 2–4 columnas con iconos SVG, descripciones y enlaces accesibles.',
    ru: 'Адаптивная сетка возможностей в 2–4 колонки с SVG-иконками, описаниями и доступными ссылками.',
  },
  'feature-alternating-rows': {
    es: 'Filas en zigzag que alternan texto e ilustraciones CSS (gráfico, código, tokens).',
    ru: 'Зигзагообразные блоки, чередующие текст и CSS-иллюстрации (график, код, токены).',
  },
  'feature-tabs-showcase': {
    es: 'Pestañas de características según el patrón WAI-ARIA con navegación por flechas y paneles de métricas.',
    ru: 'Интерактивные вкладки по паттерну WAI-ARIA с навигацией стрелками и панелями показателей.',
  },
  'how-it-works-steps': {
    es: 'Pasos numerados del proceso unidos por una línea, horizontales en escritorio y verticales en móvil.',
    ru: 'Пронумерованные шаги процесса, соединённые линией: горизонтально на десктопе, вертикально на мобильных.',
  },
  'integrations-grid': {
    es: 'Directorio de integraciones con filtros por categoría, monogramas y estado de disponibilidad.',
    ru: 'Каталог интеграций с фильтрами по категориям, монограммами и бейджами доступности.',
  },
  'pricing-toggle-cards': {
    es: 'Tres planes de precios con interruptor mensual/anual accesible, insignia de ahorro y plan destacado.',
    ru: 'Три тарифа с доступным переключателем месяц/год, бейджем экономии и выделенным планом.',
  },
  'pricing-single-plan': {
    es: 'Precio de plan único con tarjeta, precio original tachado, lista de funciones y garantía.',
    ru: 'Единый тариф: карточка цены, зачёркнутая старая цена, список возможностей и гарантия.',
  },
  'testimonial-carousel': {
    es: 'Carrusel de testimonios con scroll-snap, botones anterior/siguiente, estrellas y sin autoplay.',
    ru: 'Карусель отзывов со scroll-snap, кнопками вперёд/назад, рейтингом и без автопрокрутки.',
  },
  'testimonial-featured': {
    es: 'Sección tipo caso de éxito con una gran cita, logotipo de la empresa y métricas de resultados.',
    ru: 'Блок в стиле кейса: крупная цитата, логотип компании и ключевые метрики результата.',
  },
  'cta-newsletter-section': {
    es: 'Banda de suscripción al newsletter con beneficios, campo etiquetado, validación y nota de privacidad.',
    ru: 'Блок подписки на рассылку с преимуществами, полем email, валидацией и заметкой о приватности.',
  },
  'cta-split-image': {
    es: 'Banner de conversión dividido: texto y CTAs junto a un visual degradado con chips de estadísticas.',
    ru: 'Разделённый баннер конверсии: текст и CTA рядом с градиентным визуалом и плашками статистики.',
  },
  'stats-counter-band': {
    es: 'Cifras destacadas que cuentan al hacer scroll, con el valor real en el HTML para lectores de pantalla.',
    ru: 'Ключевые цифры с анимацией счёта при прокрутке; реальные значения в HTML для скринридеров.',
  },
  'stats-dashboard-section': {
    es: 'Sección de analítica completa con tarjetas KPI, gráfico de áreas apiladas y ranking en barras.',
    ru: 'Полный аналитический блок: KPI-плитки, накопительный график областей и рейтинг в столбцах.',
  },
  'careers-openings': {
    es: 'Ofertas de empleo agrupadas por departamento con ubicación, tipo, remoto y beneficios.',
    ru: 'Вакансии по отделам с локацией, типом занятости, удалёнкой и списком преимуществ.',
  },
  'faq-two-column': {
    es: 'FAQ a dos columnas con introducción fija y acordeones nativos <details> que funcionan sin JS.',
    ru: 'FAQ в две колонки с закреплённым вступлением и нативными аккордеонами <details> без JS.',
  },
  'contact-split-map': {
    es: 'Canales de contacto y oficinas junto a un mapa SVG de puntos con marcadores animados.',
    ru: 'Каналы связи и адреса офисов рядом с точечной SVG-картой и анимированными метками.',
  },
  'logo-wall-grid': {
    es: 'Muro de logotipos de clientes con divisores finos; marcas de texto o imágenes reales.',
    ru: 'Стена логотипов клиентов с тонкими разделителями: текстовые знаки или настоящие изображения.',
  },
  'blog-grid-section': {
    es: 'Últimos artículos con un post destacado y tarjetas con portadas degradadas, categoría y tiempo de lectura.',
    ru: 'Последние статьи: избранный пост и карточки с градиентными обложками, категорией и временем чтения.',
  },
  'changelog-section': {
    es: 'Línea de tiempo de versiones con etiquetas, fechas y cambios nuevos/mejorados/corregidos.',
    ru: 'Таймлайн релизов с версиями, датами и изменениями «новое / улучшено / исправлено».',
  },
  'footer-mega-section': {
    es: 'Pie de página completo con marca, newsletter, columnas de enlaces, estado del sistema y redes.',
    ru: 'Полный футер сайта: бренд, подписка, колонки ссылок, статус системы и соцсети.',
  },
  // ── Agency & Marketing ──────────────────────────────────────
  'agency-header': {
    es: "Navegación flotante tipo píldora para agencias: logo, enlaces, cambio de tema, CTA y menú móvil a pantalla completa animado.",
    ru: "Плавающая навигация-«таблетка» для агентств: логотип, ссылки, смена темы, CTA и анимированное мобильное меню на весь экран.",
  },
  'agency-hero-kinetic': {
    es: "Hero de agencia con titular gigante cuya última palabra rota resaltada como con rotulador, CTAs, prueba social y pegatinas flotantes.",
    ru: "Hero агентства с огромным заголовком, последнее слово которого меняется с маркерной подсветкой, CTA, соцдоказательство и стикеры.",
  },
  'agency-page-hero': {
    es: "Hero de página interior: migas de pan, antetítulo, titular gigante con palabra resaltada, intro, CTA y cifras clave.",
    ru: "Hero внутренней страницы: хлебные крошки, надзаголовок, крупный заголовок с выделенным словом, вступление, CTA и ключевые цифры.",
  },
  'agency-service-pillars': {
    es: "Tarjetas de servicios para agencia de marketing (Ads, SEO, Web): icono, propuesta, KPI destacado, entregables, precio y enlace.",
    ru: "Карточки услуг маркетингового агентства (реклама, SEO, сайты): иконка, описание, ключевой KPI, состав работ, цена и ссылка.",
  },
  'agency-services-list': {
    es: "Filas de servicios numeradas y desplegables: nombres grandes, propuesta, entregables, plazos y precio «desde».",
    ru: "Нумерованные раскрывающиеся строки услуг: крупные названия, описание, состав работ, сроки и цена «от».",
  },
  'agency-results-band': {
    es: "Franja de resultados grandes (€42M, 4.8×, +212%) que cuentan al hacer scroll, con etiquetas y letra pequeña.",
    ru: "Полоса крупных результатов (€42M, 4.8×, +212%) со счётчиками при прокрутке, подписями и пояснениями.",
  },
  'agency-platforms-marquee': {
    es: "Dos filas en movimiento opuesto con plataformas y herramientas (Google Ads, Meta, Search Console…) e insignias de partner.",
    ru: "Две встречные бегущие строки платформ и инструментов (Google Ads, Meta, Search Console…) с партнёрскими бейджами.",
  },
  'agency-process-steps': {
    es: "Línea de tiempo «Cómo trabajamos» con fases numeradas y duración, unidas por una línea que se rellena al hacer scroll.",
    ru: "Таймлайн «Как мы работаем»: нумерованные этапы со сроками, соединённые линией, заполняющейся при прокрутке.",
  },
  'agency-audit-cta': {
    es: "Gancho de captación «auditoría gratis»: formulario web + email con validación, escaneo animado y medidor de puntuación con hallazgos.",
    ru: "Лид-магнит «бесплатный аудит»: форма сайта и email с проверкой, анимированное сканирование и шкала оценки с выводами.",
  },
  'agency-roi-calculator': {
    es: "Calculadora de ROI para anuncios: deslizadores de inversión, CPC, conversión y ticket medio con ingresos, ROAS y proyección en vivo.",
    ru: "Калькулятор ROI рекламы: ползунки бюджета, CPC, конверсии и среднего чека с выручкой, ROAS и прогнозом после оптимизации.",
  },
  'agency-pricing-packages': {
    es: "Precios de agencia con una pestaña por servicio, tres paquetes cada una y selector mensual / 6 meses para las cuotas.",
    ru: "Цены агентства: вкладка на каждую услугу, по три пакета и переключатель оплаты помесячно / 6 месяцев.",
  },
  'agency-service-overview': {
    es: "Detalle de servicio: columna fija con propuesta, cifras de resultado, herramientas y CTA junto a una lista numerada de lo incluido.",
    ru: "Описание услуги: закреплённая колонка с предложением, результатами, инструментами и CTA рядом с нумерованным списком «Что входит».",
  },
  'agency-work-grid': {
    es: "Cuadrícula de casos de éxito con filtros por categoría, imágenes grandes, cliente, título, servicios y resultado destacado.",
    ru: "Сетка кейсов с фильтрами по категориям, крупными обложками, клиентом, заголовком, услугами и главным результатом.",
  },
  'agency-case-study-hero': {
    es: "Cabecera de caso de éxito: enlace atrás, cliente y categoría, titular, resumen, datos del proyecto y gran resultado sobre ilustración.",
    ru: "Шапка кейса: ссылка назад, клиент и категория, заголовок, краткое описание, факты проекта и крупный результат на иллюстрации.",
  },
  'agency-case-results': {
    es: "Cuerpo del caso: reto, enfoque numerado, tabla de métricas antes/después, gráfico SVG de 12 meses y cita del cliente.",
    ru: "Тело кейса: задача, шаги решения, таблица «до/после», SVG-график за 12 месяцев и цитата клиента.",
  },
  'agency-quotes': {
    es: "Testimonios de clientes con una cita principal grande, el resultado medible de cada uno, avatares y valoración media.",
    ru: "Отзывы клиентов: крупная главная цитата, измеримый результат каждого, аватары и общий рейтинг.",
  },
  'agency-team-grid': {
    es: "Retratos del equipo con cargo, ciudad, dato curioso al pasar el ratón o enfocar, redes y tarjeta «estamos contratando».",
    ru: "Портреты команды с должностью, городом, интересным фактом при наведении или фокусе, соцсетями и карточкой вакансий.",
  },
  'agency-contact-brief': {
    es: "Formulario «Empezar un proyecto»: servicios, presupuesto, plazos, datos y mensaje con validación, más contactos directos.",
    ru: "Бриф «Начать проект»: услуги, бюджет, сроки, контакты и сообщение с проверкой, плюс прямые каналы связи.",
  },
  'agency-footer-cta': {
    es: "Pie de agencia encabezado por un gigantesco «Hablemos», con columnas de enlaces, oficinas, redes y línea legal.",
    ru: "Футер агентства с огромной ссылкой «Давайте поговорим», колонками ссылок, офисами, соцсетями и юридической строкой.",
  },
  // ── Developer Portfolio ("Keycap") ───────────────────────────
  'dev-header': {
    es: "Navegación flotante con un logo partido que se contrae al hacer scroll (N·OALINDQVIST·.DEV → N.DEV), enlaces en píldora, cambio de tema claro/oscuro y menú móvil a pantalla completa.",
    ru: "Плавающая навигация с разделённым логотипом, который сворачивается при прокрутке (N·OALINDQVIST·.DEV → N.DEV), ссылки-«таблетки», переключатель темы и мобильное меню на весь экран.",
  },
  'dev-hero': {
    es: "Hero de desarrollador: un título enorme que se reescribe solo, el nombre cayendo con bloques flotantes, un indicador de estado y una cinta infinita de habilidades con tooltips, sobre una matriz de puntos 3D que se aparta del cursor.",
    ru: "Hero разработчика: огромный заголовок, который перепечатывается сам, имя с падающими блоками, статус и бесконечная лента навыков с подсказками на фоне 3D-матрицы точек, расступающейся вокруг курсора.",
  },
  'dev-projects-showcase': {
    es: "Slider 3D de proyectos: tarjetas de papel con contornos de tinta en perspectiva, cada una con un visual animado elegido por datos (código, terminal, ecualizador, monitor, endpoints, pintura, átomo). Arrastra, usa las teclas o las flechas; haz clic para abrir la ficha.",
    ru: "3D-слайдер проектов: бумажные карточки с чернильным контуром в перспективе, у каждой анимированный визуал по данным (код, терминал, эквалайзер, монитор, эндпоинты, рисунок, атом). Перетаскивайте, используйте клавиши или стрелки; клик открывает карточку проекта.",
  },
  'dev-keyboard': {
    es: "Teclado mecánico 3D a todo el ancho que escribe tu stack solo y lo repite como una palabra gigante de fondo; el contenido del slot (p. ej. una lista de repos) flota sobre las filas inferiores.",
    ru: "3D-механическая клавиатура во всю ширину, которая сама печатает ваш стек и повторяет каждое слово огромными буквами на фоне; содержимое слота (например, список репозиториев) лежит поверх нижних рядов.",
  },
  'dev-repo-list': {
    es: "Lista esmerilada de repositorios open source con lenguaje, estrellas, descripción, enlace al código y un ojo para la web en vivo; muestra el resto con «Ver todos».",
    ru: "Матовый список open-source репозиториев: язык, звёзды, описание, ссылка на код и «глаз» живого сайта; остальные раскрываются кнопкой «Показать все».",
  },
  'dev-contributions': {
    es: "Matriz de contribuciones estilo GitHub en 3D: cubos apenas redondeados que llegan volando y se montan, se siguen reconstruyendo y ondulan como agua alrededor del cursor; tooltips con fecha y número. Acepta semanas, una URL o datos demo.",
    ru: "3D-матрица вкладов в стиле GitHub: слегка скруглённые кубики прилетают и собираются, продолжают перестраиваться и расходятся волнами вокруг курсора; подсказки с датой и числом. Данные — недели, URL или демо.",
  },
  'dev-monitor': {
    es: "Monitor CRT 3D con contornos de tinta que cae en su sitio, se mece con el cursor y escribe líneas de terminal en una pantalla invertida.",
    ru: "3D-монитор CRT с чернильными контурами: опускается на место, покачивается за курсором и печатает строки терминала на инвертированном экране.",
  },
  'dev-contact': {
    es: "Bloque de contacto con una cápsula de tarjetas (email, GitHub, LinkedIn…) y un CTA opcional a la página de contacto.",
    ru: "Блок контактов с капсулой карточек (email, GitHub, LinkedIn…) и необязательной кнопкой на страницу контактов.",
  },
  'dev-footer': {
    es: "Pie de página mínimo con una fila de enlaces monoespaciados, copyright y una nota de «hecho con».",
    ru: "Минималистичный футер: строка моноширинных ссылок, копирайт и короткая заметка «сделано на».",
  },
  'dev-page-hero': {
    es: "Hero de página interior con migas de pan, etiqueta HUD, título en dos líneas que se desliza, intro y un slot opcional a la derecha (p. ej. un monitor 3D).",
    ru: "Hero внутренней страницы: хлебные крошки, HUD-метка, двухстрочный выезжающий заголовок, вступление и необязательный слот справа (например, 3D-монитор).",
  },
  'dev-project-grid': {
    es: "Tarjetas de proyecto estilo tecla (contorno de tinta y sombra dura que se «pulsa» al pasar el ratón) con número, categoría, stack, estado y estrellas, más filtros por categoría.",
    ru: "Карточки проектов в виде клавиш (чернильный контур и жёсткая тень, которая «нажимается» при наведении): номер, категория, стек, статус и звёзды, плюс фильтры по категориям.",
  },
  'dev-project-detail': {
    es: "Caso de proyecto: resumen, reto, solución y puntos clave junto a una ficha técnica fija (rol, año, estado, stack, métricas, enlaces), con teclas anterior / siguiente.",
    ru: "Кейс проекта: обзор, задача, решение и ключевые пункты рядом с закреплённым техпаспортом (роль, год, статус, стек, метрики, ссылки) и клавиши «назад / вперёд».",
  },
  'dev-post-list': {
    es: "Índice del blog con el último artículo destacado y una lista fina (fecha, categoría, tiempo de lectura, extracto) filtrable por categoría.",
    ru: "Список статей блога: последняя статья выделена, остальные — тонкий список (дата, категория, время чтения, анонс) с фильтром по категориям.",
  },
  'dev-article': {
    es: "Plantilla de artículo: línea de metadatos, título, entradilla, etiquetas, barra de progreso de lectura, prosa monocroma con bloques de código y teclas anterior / siguiente.",
    ru: "Шаблон статьи: метаданные, заголовок, лид, теги, индикатор прогресса чтения, монохромная типографика с блоками кода и клавиши «назад / вперёд».",
  },
  'dev-contact-form': {
    es: "Formulario de solicitud de proyecto con teclas de tipo de proyecto, presupuesto y mensaje, validación en línea, estado de éxito y un lateral con disponibilidad y contactos directos.",
    ru: "Форма заявки на проект: клавиши типа проекта, бюджет и сообщение, встроенная проверка, состояние успеха и колонка с доступностью и прямыми контактами.",
  },
  // ── Toy Store ("Kapow") ───────────────────────────
  'toy-figure-card': {
    es: "Tarjeta de producto tipo cromo para juguetes y coleccionables: franja de universo y escala, panel con trama de puntos, personaje, chips de edad y articulaciones, notas de preventa y edición limitada.",
    ru: "Карточка товара в виде коллекционной карточки для игрушек: полоса со вселенной и масштабом, панель с растром, персонаж, чипы возраста и точек артикуляции, предзаказ и лимитированная серия.",
  },
  'toy-figure-grid': {
    es: "Cuadrícula responsive de Toy Figure Cards con estado vacío; las facetas de FilterSidebar (personaje, universo, escala, edad) y la ordenación la filtran al instante.",
    ru: "Адаптивная сетка карточек Toy Figure Card с пустым состоянием; фасеты FilterSidebar (персонаж, вселенная, масштаб, возраст) и сортировка фильтруют её мгновенно.",
  },
  'toy-hero': {
    es: "Hero de tienda estilo cómic: etiqueta explosiva, titular gigante con palabra resaltada, CTAs y cifras junto a un escenario con trama de puntos, la figura destacada, una pegatina de precio en estrella y avatares flotantes.",
    ru: "Hero магазина в стиле комикса: взрывной ярлык, огромный заголовок с выделенным словом, кнопки и цифры рядом со сценой с растром, избранной фигуркой, ценником-звездой и летающими аватарами.",
  },
  'toy-character-rail': {
    es: "Carril «compra por personaje» con avatares redondos de cómic. Enlaza a la página de cada personaje o, en modo filtro, activa la faceta de personaje de FilterSidebar para ver solo sus figuras — selección múltiple y sincronizada con la URL.",
    ru: "Лента «покупки по персонажу» с круглыми комикс-аватарами. Ведёт на страницы персонажей или в режиме фильтра включает фасет персонажа в FilterSidebar, показывая только его фигурки — мультивыбор и синхронизация с URL.",
  },
  'toy-character-grid': {
    es: "Plantel de personajes como cromos (avatar, alias, universo, sello héroe / villano, medidores de poder, número de figuras) con filtros instantáneos por bando y universo y contador en vivo.",
    ru: "Каталог персонажей в виде коллекционных карточек (аватар, прозвище, вселенная, отметка герой / злодей, шкалы силы, число фигурок) с мгновенными фильтрами по стороне и вселенной и живым счётчиком.",
  },
  'toy-character-hero': {
    es: "Cabecera de ficha de personaje: viñeta de cómic con ilustración, sello héroe / villano y bocadillo con su frase, más universo, nombre, alias, biografía, medidores de poder, datos y CTAs.",
    ru: "Шапка профиля персонажа: комикс-панель с рисунком, отметкой герой / злодей и репликой в облачке, а также вселенная, имя, прозвище, биография, шкалы силы, факты и кнопки.",
  },
  'toy-age-finder': {
    es: "Buscador de regalos «¿Para quién es?»: tarjetas de colores por edad (rango, nombre, descripción, número de juguetes) que llevan al catálogo filtrado, más enlaces opcionales por presupuesto.",
    ru: "Подбор подарка «Для кого?»: яркие плитки возрастных групп (диапазон, название, описание, число игрушек) ведут в отфильтрованный каталог; дополнительно — ссылки по бюджету.",
  },
  'toy-spec-sheet': {
    es: "«Ficha de figura» para páginas de producto: especificaciones (escala, tamaño, edad, materiales, pilas), insignia de articulaciones, lista «En la caja» y aviso de seguridad por piezas pequeñas.",
    ru: "«Досье фигурки» для страницы товара: характеристики (масштаб, размер, возраст, материалы, батарейки), значок точек артикуляции, список «В коробке» и предупреждение о мелких деталях.",
  },
  // ── Cyberpunk / Brutalist ("NULL/SECTOR") ───────────────────────────
  'cyber-header': {
    es: 'Navegación cyberpunk brutalista: logotipo entre corchetes, enlaces numerados sobre reglas gruesas, estado del sistema parpadeante, interruptor NOCHE / DÍA, CTA ácido y menú móvil a pantalla completa.',
    ru: 'Бруталистская киберпанк-навигация: логотип в скобках, нумерованные ссылки на жёстких линиях, мигающий статус системы, переключатель НОЧЬ / ДЕНЬ, кислотная кнопка и полноэкранное мобильное меню.',
  },
  'cyber-hero': {
    es: 'Hero futurista brutalista: barra HUD con reloj UTC en vivo, titular gigante con una línea con glitch y otra en contorno, CTAs CyberpunkButton + NeonBorderButton y panel de telemetría sobre un suelo de rejilla en perspectiva.',
    ru: 'Футуристичный бруталистский hero: HUD-полоса с часами UTC, огромный заголовок со строкой-глитчем и контурной строкой, кнопки CyberpunkButton + NeonBorderButton и панель живой телеметрии над перспективной сеткой.',
  },
  'cyber-ticker': {
    es: 'Marquesina de estado brutalista en ácido, tinta o contorno, inclinable y reversible, con botón de pausa y versión estática con movimiento reducido.',
    ru: 'Бруталистская бегущая строка статусов: кислотная, чернильная или контурная, с наклоном и реверсом, кнопкой паузы и статичным видом при reduced motion.',
  },
  'cyber-bento': {
    es: 'Rejilla de funciones sobre reglas gruesas con celdas numeradas, anchas y altas, y grandes cifras; cada celda es un CyberFeatureCard.',
    ru: 'Сетка возможностей на жёстких линиях: нумерованные ячейки, широкие и высокие, с крупными цифрами; каждая ячейка — CyberFeatureCard.',
  },
  'cyber-node-map': {
    es: 'Mapa del mundo en matriz de puntos con nodos por latitud / longitud, enlaces animados, anillos de estado y barrido de escáner, junto a una tabla de regiones en vivo.',
    ru: 'Карта мира из точек с узлами по широте / долготе, анимированными связями, пульсирующими кольцами статуса и сканером рядом с живой таблицей регионов.',
  },
  'cyber-page-hero': {
    es: 'Cabecera de página interior: migas SYS://, enorme número índice en contorno, título en mayúsculas con línea en contorno, entradilla y etiquetas; fondo de escaneo, liso o ácido.',
    ru: 'Шапка внутренней страницы: крошки SYS://, огромный контурный номер, заголовок капсом с контурной строкой, вступление и теги; фон-сканлайн, простой или кислотный.',
  },
  'cyber-spec-table': {
    es: 'Ficha técnica agrupada sobre rejilla brutalista con valores clasificados que se descifran con efecto de codificación, botón para descifrar todo y título HackerDecodeText.',
    ru: 'Техпаспорт по группам на бруталистской сетке: засекреченные значения расшифровываются с эффектом перебора, кнопка «расшифровать всё» и заголовок HackerDecodeText.',
  },
  'cyber-pricing': {
    es: 'Precios brutalistas con interruptor mensual / anual y un deslizador de uso que recalcula en vivo la factura estimada de cada plan; plan destacado invertido en ácido y CTAs CyberpunkButton.',
    ru: 'Бруталистские тарифы с переключателем месяц / год и ползунком использования, который пересчитывает счёт каждого тарифа; выделенный тариф в кислотной инверсии и кнопки CyberpunkButton.',
  },
  'cyber-manifesto': {
    es: 'Tesis numeradas con números gigantes en contorno y declaraciones en mayúsculas que se iluminan al entrar en pantalla, con una firma final.',
    ru: 'Нумерованные тезисы с огромными контурными цифрами и заявлениями капсом, которые подсвечиваются при прокрутке, с подписью в конце.',
  },
  'cyber-crew-grid': {
    es: 'El equipo como credenciales de acceso: avatares de píxeles generados, alias, código ID, rol, ubicación y nivel de acceso, con desplazamiento glitch al pasar el ratón.',
    ru: 'Команда в виде пропусков: сгенерированные пиксельные аватары, ник, ID, роль, город и уровень допуска, с глитч-сдвигом при наведении.',
  },
  'cyber-status-board': {
    es: 'Panel de disponibilidad: banner de estado general y una fila por región con franja de 60 días, % de uptime, ping y estado actual.',
    ru: 'Панель доступности: общий баннер статуса и строка на регион с полосой за 60 дней, процентом аптайма, пингом и текущим состоянием.',
  },
  'cyber-terminal-form': {
    es: 'Formulario de contacto que se usa como línea de comandos: una pregunta cada vez, comandos /help /back /clear /status, ticket al enviar y cambio a formulario normal. Usa CyberpunkCheckbox y NeonSpinner.',
    ru: 'Контактная форма в виде командной строки: по одному вопросу, команды /help /back /clear /status, номер тикета после отправки и переключение на обычную форму. Использует CyberpunkCheckbox и NeonSpinner.',
  },
  'cyber-footer': {
    es: 'Footer brutalista con suscripción «uplink», columnas de enlaces sobre reglas gruesas, contador de bloques en vivo y un logotipo gigante en contorno.',
    ru: 'Бруталистский футер с подпиской «uplink», колонками ссылок на жёстких линиях, живым счётчиком блоков и огромным контурным логотипом.',
  },
  // ── Healthcare ("Pulso") ───────────────────────────
  'med-agenda-timeline': {
    es: "La jornada de un profesional en una línea de tiempo: citas con estado, presencial o vídeo, sala y motivo, marcador de «ahora», resumen y filtros rápidos.",
    ru: "День врача на шкале времени: приёмы со статусом, очно или по видео, кабинет и причина, отметка «сейчас», сводка и быстрые фильтры.",
  },
  'med-waiting-room': {
    es: "Cola de sala de espera en vivo: prioridad, tiempos de espera que pasan a ámbar y rojo al superar el objetivo y acciones de llamar y empezar la consulta.",
    ru: "Живая очередь в зале ожидания: приоритет, таймеры ожидания (жёлтый и красный при превышении цели) и кнопки «вызвать» и «начать приём».",
  },
  'med-schedule-calendar': {
    es: "Calendario semanal / diario de la clínica: citas coloreadas por profesional con carriles para solapes, línea de «ahora», filtros por médico, leyenda de vídeo y panel de detalle.",
    ru: "Календарь клиники на неделю / день: приёмы с цветом врача, дорожки для пересечений, линия «сейчас», фильтры по врачам, легенда видео и панель деталей.",
  },
  'med-patient-summary': {
    es: "Resumen de historia clínica: identidad, alerta de alergias, constantes con minigráficos de tendencia y rangos, problemas activos, medicación y últimas visitas.",
    ru: "Сводка медкарты: данные пациента, предупреждение об аллергиях, показатели с мини-графиками и нормами, активные проблемы, лекарства и последние визиты.",
  },
  'med-consultation-note': {
    es: "Nota clínica SOAP con aviso de constantes fuera de rango, buscador combobox de diagnósticos CIE-10, plantillas, autoguardado local y firma con bloqueo.",
    ru: "Протокол приёма SOAP: отметка показателей вне нормы, поиск диагнозов МКБ-10 (combobox), шаблоны, автосохранение и подпись с блокировкой.",
  },
  'med-prescription-pad': {
    es: "Receta electrónica: búsqueda en el vademécum, dosis, frecuencia y duración con cantidad automática, alertas de alergia y duplicidad, imprimir y enviar a farmacia.",
    ru: "Электронный рецепт: поиск по справочнику, доза, частота и длительность с расчётом количества, предупреждения об аллергии и дублировании, печать и отправка в аптеку.",
  },
  'med-video-visit': {
    es: "Interfaz de videoconsulta: escena del paciente, vista propia, temporizador, calidad de conexión, controles de micro, cámara, pantalla y chat, panel de chat y resumen al terminar.",
    ru: "Интерфейс видеоприёма: окно пациента, своё изображение, таймер, качество связи, кнопки микрофона, камеры, экрана и чата, панель чата и итог звонка.",
  },
  'med-availability-editor': {
    es: "Horario semanal de consulta: interruptor y franjas por día, presencial / vídeo por franja, copiar a días laborables, control de solapes y resumen de huecos.",
    ru: "Недельный график приёма: переключатель и интервалы по дням, очно / видео для каждого интервала, копирование на будни, проверка пересечений и сводка слотов.",
  },
  'med-hero': {
    es: "Hero para software sanitario: insignia, titular con frase destacada, CTAs y puntos de confianza junto a una maqueta HTML con la agenda del día, una videoconsulta y un aviso de reserva.",
    ru: "Hero для медицинского ПО: бейдж, заголовок с выделенной фразой, кнопки и пункты доверия рядом с HTML-макетом расписания, видеоприёма и уведомления о записи.",
  },
  'med-doctor-directory': {
    es: "Sección «encuentra a tu médico»: búsqueda por nombre o idioma, chips de especialidad y filtro de vídeo sobre tarjetas con valoración, precio, disponibilidad y botón de reservar.",
    ru: "Раздел «найдите врача»: поиск по имени или языку, чипы специальностей и фильтр видео для карточек с рейтингом, ценой, доступностью и кнопкой записи.",
  },
  'med-booking-wizard': {
    es: "Reserva de citas online en cuatro pasos accesibles — servicio, profesional y tipo de visita, día y hora, datos y consentimiento — con referencia y archivo .ics para el calendario.",
    ru: "Онлайн-запись на приём в четыре доступных шага — услуга, врач и тип визита, день и время, данные и согласие — с номером записи и файлом .ics для календаря.",
  },
  'toy-collector-club': {
    es: "Banda de fidelización para tiendas de juguetes y coleccionables: ventajas, tarjeta de sellos animada, niveles de socio y formulario de alta con validación en línea.",
    ru: "Блок программы лояльности для магазинов игрушек: преимущества, анимированная карта штампов, уровни участия и форма вступления с проверкой полей.",
  },
  // ── Dental Practice & Clinic ──────────────────────────────────
  'dental-odontogram': {
    es: "Odontograma interactivo de 32 piezas dentales con numeración Universal y FDI, estados clínicos por color (sano, caries, obturación, corona, implante, ausente), filtros por arcada y cajón de hallazgos.",
    ru: "Интерактивная зубная формула (одонтограмма) на 32 зуба с нотацией Universal и FDI, цветовыми статусами и панелью клинических находок.",
  },
  'dental-chair-timeline': {
    es: "Cronograma y matriz de sillones dentales por gabinete (quirófano, higiene, boxes) con estados de ocupación, desinfección entre citas y panel de detalles.",
    ru: "Расписание стоматологических кресел по кабинетам с индикацией занятости, санобработки и карточкой пациента.",
  },
  'dental-treatment-plan-builder': {
    es: "Constructor de planes de tratamiento y presupuestos dentales por fases con códigos de procedimiento ADA, cobertura de aseguradora y copago estimado.",
    ru: "Конструктор планов лечения и смет по этапам с кодами процедур ADA, процентом страховки и расчётом доплаты пациента.",
  },
  'dental-recall-manager': {
    es: "Gestor de revisiones y limpiezas periódicas semestrales con filtro por vencimiento (vencidas, próximas) y recordatorios automáticos por WhatsApp y SMS.",
    ru: "Менеджер профилактических визитов и гигиены с фильтрами по срокам и шаблонами автоматических напоминаний по WhatsApp и SMS.",
  },
  'dental-hero': {
    es: "Hero para clínica dental de estética y cirugía con teléfono de urgencias por dolor agudo, formulario rápido de primera consulta y métricas clínicas de confianza.",
    ru: "Главный экран стоматологической клиники с круглосуточной горячей линией острой боли, быстрой записью и метриками доверия.",
  },
  'dental-treatments-grid': {
    es: "Catálogo de tratamientos odontológicos con filtrado por especialidad, duración del procedimiento, tipo de anestesia y precio base estimado.",
    ru: "Каталог стоматологических услуг с фильтром по направлениям, длительностью, типом анестезии и ориентировочной ценой.",
  },
  'dental-before-after': {
    es: "Galería de casos clínicos antes y después de sonrisas (carillas, ortodoncia invisible, implantes) con ficha de duración y especialista.",
    ru: "Галерея преображения улыбок до и после (виниры, элайнеры, имплантаты) с описанием процедур и лечащего врача.",
  },
  'dental-booking-wizard': {
    es: "Asistente de reserva dental en 4 pasos (motivo de consulta, doctor o sillón, fecha/hora y datos del paciente) con generación de archivo de calendario .ics.",
    ru: "Пошаговый мастер онлайн-записи к стоматологу в 4 шага с выбором причины, врача, времени и созданием события календаря .ics.",
  },
  'dental-team-directory': {
    es: "Directorio de odontólogos, ortodoncistas y cirujanos maxilofaciales con número de colegiado, biografía y botón directo de reserva.",
    ru: "Каталог врачей-стоматологов, ортодонтов и хирургов с номером лицензии, описанием квалификации и кнопкой записи.",
  },
  'dental-emergency-banner': {
    es: "Banner de urgencias odontológicas 24/7 para dolor agudo, traumatismos y flemones con botón de llamada inmediata y huecos reservados el mismo día.",
    ru: "Баннер экстренной стоматологической помощи 24/7 при острой боли и травмах с кнопкой прямого звонка и слотами «день в день».",
  },
  // ── Moving & Logistics ────────────────────────────────────────
  'move-inventory-calculator': {
    es: "Calculadora interactiva de volumen (m³) y presupuesto de mudanza: desglose pieza a pieza de muebles con recomendación de furgoneta y precio en tiempo real.",
    ru: "Интерактивный калькулятор объёма мебели (м³) и стоимости переезда: попредметный выбор с расчётом кубометров, подбором фургона и точной ценой.",
  },
  'fleet-dispatch-timeline': {
    es: "Panel de control y matriz de despacho de furgonetas: porcentaje de carga volumétrica, asignación de conductor, estado en ruta y horarios.",
    ru: "Диспетчерский пульт и матрица расписания фургонов: шкала загрузки по объёму, назначенные водители, статус на линии и таймлайн.",
  },
  'hiring-pipeline-board': {
    es: "Tablero Kanban de selección de personal para transportistas y mozos: seguimiento de candidatos por fases (solicitud, entrevista, prueba y contratado) con datos de vehículo propio.",
    ru: "Канбан-доска найма водителей и грузчиков: воронка кандидатов по этапам (заявка, интервью, тестовый рейс, оформлен) с данными о собственном авто.",
  },
  'move-manifest-card': {
    es: "Albarán detallado de mudanza y porte: direcciones de origen y destino, condición de ascensor/escaleras, inventario de muebles y seguimiento de estado.",
    ru: "Подробный путевой лист переезда: адреса погрузки/выгрузки, условия подъёма по этажам, опись мебели и прогресс выполнения.",
  },
  'moving-hero': {
    es: "Hero para empresas de mudanzas y portes: formulario de cálculo rápido de ruta, distintivo de furgoneta en el día y sellos de seguro de mercancías.",
    ru: "Главный экран для сервиса переездов и перевозок: быстрый расчёт по маршруту, выезд день-в-день и гарантия страховки груза.",
  },
  'moving-volume-estimator': {
    es: "Guía visual de cubicaje por tipo de vivienda (estudio, piso de 1-2 habitaciones, piso de 3 habitaciones, casa) con furgoneta y mozos recomendados.",
    ru: "Наглядный гид по объёму жилья (студия, 1-2 комнатная, 3 комнатная, дом) с рекомендацией фургона и количества грузчиков.",
  },
  'moving-fleet-grid': {
    es: "Catálogo de furgonetas y camiones de mudanza: dimensiones interiores de la caja, carga útil en kg, plataforma elevadora y adecuación de mudanza.",
    ru: "Каталог автопарка для переездов: внутренние габариты кузова, грузоподъёмность, гидролифт и подходящий тип переезда.",
  },
  'moving-careers-banner': {
    es: "Banner de captación de empleo para conductores con furgoneta propia, chóferes de flota y mozos: tarifas por hora, cobros semanales y solicitud online.",
    ru: "Баннер найма водителей со своим авто, в штат и грузчиков: почасовые ставки, еженедельные выплаты и быстрая онлайн-заявка.",
  },
  'moving-pricing-tiers': {
    es: "Planes de precios transparentes: Furgoneta + Conductor, Mudanza Completa con 2 Mozos y Servicio Llave en Mano con embalaje completo.",
    ru: "Тарифные планы: Фургон с водителем, Полный переезд с 2 грузчиками и Переезд под ключ с упаковкой всех вещей.",
  },
  'moving-application-form': {
    es: "Formulario accesible de solicitud de empleo para transportistas y mozos: tipo de carnet de conducir (B, C1, C), datos de furgoneta propia y experiencia.",
    ru: "Доступная форма онлайн-заявки на работу водителем или грузчиком: категория прав (B, C1, C), параметры своего авто и опыт работы.",
  },
  // ── Food Delivery & Kitchen OS ("BiteFlow") ─────────────────
  'food-hero-plate': {
    es: "Hero pop tipo sticker: un plato gigante cambia de receta al ritmo del titular, los ingredientes orbitan, pasa un repartidor y gira con el scroll; incluye buscador de dirección, marquesina y botón de pausa.",
    ru: "Главный экран в стиле поп-стикеров: большая тарелка меняет блюда в такт заголовку, ингредиенты вращаются по орбите, проезжает курьер и тарелка крутится при скролле; поиск адреса и пауза анимации.",
  },
  'food-menu-board': {
    es: "Carta de reparto con pestañas fijas y scroll-spy, búsqueda en vivo y filtros dietéticos, tarjetas sticker que aparecen al hacer scroll y botón de añadir que lanza el plato hacia la cesta.",
    ru: "Меню доставки с липкими вкладками и scroll-spy, живым поиском и диетическими фильтрами, карточками-стикерами и кнопкой добавления с анимацией полёта блюда в корзину.",
  },
  'food-scroll-story': {
    es: "Historia interactiva «Del fuego a tu puerta»: un escenario fijo cambia de escena (pedido, cocina, repartidor, mesa) al avanzar cada paso con el scroll, con barra de progreso.",
    ru: "Скролл-история «От огня до вашей двери»: закреплённая сцена переключает этапы (заказ, кухня, курьер, стол) по мере прокрутки с индикатором прогресса.",
  },
  'food-partner-pitch': {
    es: "Sección B2B para restaurantes: calculadora de ahorro que compara agregadores frente a plataforma propia con cifra anual animada, y formulario validado con sello de confirmación.",
    ru: "B2B-секция для ресторанов: калькулятор экономии, сравнивающий агрегаторы с собственной платформой, и форма заявки со штампом подтверждения.",
  },
  'food-footer': {
    es: "Pie de tienda con pegatina inclinada de cupón de descuento, columnas de enlaces, horario de cocina y contacto, y marca gigante con ola animada.",
    ru: "Подвал магазина со стикером купона, колонками ссылок, графиком кухни и контактами, а также крупным логотипом с волновой анимацией.",
  },
  'food-cart-drawer': {
    es: "Cesta lateral en <dialog> nativo: selector de raciones, barra de envío gratis, extras sugeridos en 1 clic, código promocional y paso rápido a cocina.",
    ru: "Боковая корзина на нативном <dialog>: счётчик порций, шкала бесплатной доставки, допродажи в 1 клик, промокод и быстрое оформление заказа.",
  },
  'food-order-map': {
    es: "Seguimiento en vivo del pedido: mapa animado con repartidor avanzando por la ruta, tiempo estimado, línea de fases, tarjeta del rider y resumen del ticket.",
    ru: "Отслеживание заказа в реальном времени: анимированная карта с движущимся курьером, таймер прибытия, шкала этапов, карточка курьера и чек.",
  },
  'food-kitchen-board': {
    es: "Pantalla de cocina (KDS) con tres columnas (En cola, En marcha, Listas): cronómetros de espera, alergias destacadas, botón de avanzar con View Transitions y modo compacto.",
    ru: "Экран кухни (KDS) с тремя колонками (Очередь, В работе, Готово): таймеры ожидания, выделенные аллергены, перенос карточек через View Transitions и компактный режим.",
  },
  'food-menu-manager': {
    es: "Gestor de carta y stock (CMS): interruptores 86 que suben los platos agotados arriba, edición de precio en línea por pasos, filtros y barra de guardado multicanal.",
    ru: "CMS меню и стоп-листа: переключатели 86 для мгновенного скрытия позиций, редактирование цены на месте, фильтры и панель сохранения по каналам.",
  },
  'food-rider-dispatch': {
    es: "Despacho de flota: mapa en vivo con cocina y repartidores, cola de pedidos sin asignar y flota ordenada por distancia; asignar dibuja la ruta y actualiza al rider.",
    ru: "Диспетчерская курьеров: живая карта кухни и курьеров, очередь неназначенных заказов и список по расстоянию; назначение строит маршрут.",
  },
  'food-orders-table': {
    es: "Libro de pedidos con buscador, filtros por estado con contadores, ordenación por hora o importe, cambio de estado por fila y tickets desplegables.",
    ru: "Журнал заказов с поиском, фильтрами по статусу со счётчиками, сортировкой по времени или сумме, сменой статуса и раскрывающимися чеками.",
  },
  'food-service-pulse': {
    es: "Cuadro de mando de servicio: KPIs animados, gráfica de pedidos por hora frente a la semana pasada, carga por partida, platos estrella y feed en vivo pausable.",
    ru: "Дашборд смены: анимированные KPI, график заказов по часам, загрузка станций кухни, хиты продаж и лента событий с паузой.",
  },
  'food-ops-nav': {
    es: "Navegación de Kitchen OS: columna tipo sticker con marca, enlaces con contadores y objetivo del turno en escritorio; tira deslizable de chips en móvil.",
    ru: "Навигация Kitchen OS: боковая панель в стиле стикеров со счётчиками и целью смены на десктопе; прокручиваемая полоса чипов на мобильных.",
  },
  'food-ops-topbar': {
    es: "Barra superior de Kitchen OS con buscador de pedidos, interruptores de aceptación y hora punta, cambio de tema, alertas y menú de equipo.",
    ru: "Верхняя панель Kitchen OS с поиском заказов, тумблерами приёма и пиковой нагрузки, темой, уведомлениями и меню команды.",
  },
  'food-ops-heading': {
    es: "Cabecera de página para Kitchen OS con kicker tipo sticker, título contundente, reloj de servicio en vivo y botones de acción.",
    ru: "Заголовок страницы Kitchen OS со стикер-кикером, крупным шрифтом, живыми часами смены и кнопками действий.",
  },
  'food-crew-sign-in': {
    es: "Acceso de personal por estación, número de empleado y PIN de 4 dígitos con teclado táctil grande; cada perfil entra directo a su pantalla.",
    ru: "Вход персонала по станции, номеру сотрудника и 4-значному PIN-коду с крупной экранной клавиатурой; каждая роль открывает свой экран.",
  },
  // ── Construction, Developments & Site OS ("Strukto") ────────
  'construction-blueprint-hero': {
    es: "Hero de plano azul que se dibuja solo con cruceta de coordenadas, alzado arquitectónico con grúa, ticker de obras activas y acceso a la calculadora.",
    ru: "Главный экран в стиле синего чертежа с саморисующимся фасадом, краном, перекрестием координат, лентой строек и переходом к смете.",
  },
  'construction-project-sheets': {
    es: "Catálogo filtrable de obras dibujadas como láminas de plano con alzados vectoriales, barras de avance y filtros por tipología o estado.",
    ru: "Фильтруемый каталог объектов в виде чертёжных листов с векторными фасадами, шкалой готовности и фильтрами по типу и статусу.",
  },
  'construction-build-sequence': {
    es: "Secuencia de obra guiada por el scroll: el edificio se levanta planta a planta conforme avanzan las fases estructurales y de acabados.",
    ru: "Последовательность строительства по скроллу: здание вырастает этаж за этажом по мере прохождения фаз от фундамента до отделки.",
  },
  'construction-tender-form': {
    es: "Formulario de solicitud de estudio y licitación con tipología de obra, superficie, presupuesto estimado y confirmación sellada.",
    ru: "Форма заявки на расчёт и тендер с выбором типа объекта, площади, ориентировочного бюджета и штампом подтверждения.",
  },
  'construction-footer': {
    es: "Pie arquitectónico con formato de cajetín de plano: datos registrales de la constructora, columnas de enlaces, certificaciones y retícula técnica.",
    ru: "Архитектурный подвал в виде чертёжного штампа: реквизиты компании, колонки ссылок, сертификаты и техническая сетка.",
  },
  'construction-cost-estimator': {
    es: "Calculadora técnica de presupuesto con edificio SVG que crece en tiempo real: calcula PEM, PEC, honorarios, licencias, IVA y plazo estimado.",
    ru: "Инженерный калькулятор сметы с растущим SVG-зданием: расчёт PEM, PEC, гонораров, лицензий, НДС и сроков строительства.",
  },
  'construction-iso-unit-picker': {
    es: "Selector isométrico 3D de viviendas: permite girar el edificio, explosionar plantas, revisar el plano acotado, filtrar libres y pedir dossier.",
    ru: "Изометрический 3D-выбор квартир: вращение здания, раздвижение этажей, поэтажный план, фильтр свободных и запрос досье.",
  },
  'construction-gantt-board': {
    es: "Diagrama de Gantt en plano azul con línea de hoy, ruta crítica resaltada, zoom por semanas o meses y reporte interactivo de avance por fase.",
    ru: "Диаграмма Ганта на чертеже с линией «сегодня», критическим путём, масштабом недели/месяцы и отчётом прогресса по этапам.",
  },
  'construction-sites-board': {
    es: "Tablero de obras activas con plano de situación interactivo, pines con pulso en retrasos, anillos de avance, certificación vs plan y filtros.",
    ru: "Мониторинг активных строек с картой города, пульсирующими метками рисков, кольцами прогресса, план/фактом бюджета и фильтрами.",
  },
  'construction-site-logbook': {
    es: "Diario digital de obra (libro de órdenes): tiempo meteorológico, contadores de cuadrillas por oficio, entradas con hora, checklist PRL y firma.",
    ru: "Электронный журнал работ: погода, счётчики бригад по специальностям, лента записей с временем, чек-лист охраны труда и подпись.",
  },
  'construction-units-ledger': {
    es: "Libro comercial de viviendas: barra apilada de libres, reservadas y vendidas, plano de ventas por planta y tabla ordenable con edición en línea.",
    ru: "Реестр продаж квартир: стек-диаграмма статусов, поэтажная матрица, сортируемая таблица и редактирование цен и статусов на месте.",
  },
  'construction-os-sidebar': {
    es: "Barra lateral de Site OS dibujada como panel de capas CAD con tarjeta de obra activa; se convierte en cajón desplegable en móvil.",
    ru: "Боковая панель Site OS в стиле панели слоёв CAD с карточкой активной стройки; на мобильных сворачивается в выдвижное меню.",
  },
  'construction-os-topbar': {
    es: "Barra superior de Site OS con ruta de hoja, selector de obra con meteorología, cambio entre plano azul y papel de calco, alertas y usuario.",
    ru: "Верхняя панель Site OS с номером листа, выбором объекта с погодой, переключением тем (синька/калька), уведомлениями и профилем.",
  },
  'construction-os-heading': {
    es: "Cabecera de página de Site OS con referencia de hoja, título sobre línea de cota con remates y botones de acción.",
    ru: "Заголовок страницы Site OS с номером листа, размерной линией с засечками и кнопками действий.",
  },
  'construction-sign-in': {
    es: "Portal de acceso a Site OS con tarjetas de perfil (Obra, Dirección, PRL, Comercial) que dirigen a cada usuario a su pantalla.",
    ru: "Портал входа в Site OS с карточками ролей (Участок, Дирекция, Охрана труда, Продажи), направляющими на нужный экран.",
  },
  // ── Real estate agency & CRM ("Nido") ────────────────────
  'estate-hero': {
    es: 'Hero inmobiliario con buscador de compra y alquiler (zona, tipo y precio máximo) que abre el listado ya filtrado, cifras de confianza y una propiedad destacada.',
    ru: 'Главный экран агентства с поиском покупки и аренды (район, тип, максимальная цена), который открывает отфильтрованный каталог, показатели доверия и избранный объект.',
  },
  'estate-listings-grid': {
    es: 'Listado de propiedades con filtros en vivo (operación, zona, tipo, habitaciones y precio), orden, favoritos guardados en el navegador, URL sincronizada y mapa opcional con precios.',
    ru: 'Каталог объектов с живыми фильтрами (сделка, район, тип, комнаты, цена), сортировкой, избранным в браузере, синхронизацией URL и картой с ценами.',
  },
  'estate-neighborhoods': {
    es: 'Guía de barrios con precio medio por m² y evolución anual; cada tarjeta abre el listado filtrado por zona.',
    ru: 'Гид по районам со средней ценой за м² и годовой динамикой; каждая карточка открывает каталог по району.',
  },
  'estate-property-gallery': {
    es: 'Galería de fotos de la vivienda con miniaturas, botones y flechas del teclado; dibuja estancias ilustradas si el anuncio aún no tiene fotos.',
    ru: 'Фотогалерея объекта с миниатюрами, кнопками и стрелками клавиатуры; рисует иллюстрации комнат, если фотографий ещё нет.',
  },
  'estate-agents-grid': {
    es: 'Directorio de agentes con iniciales, zonas, idiomas, operaciones cerradas, valoración y botones de llamada y email.',
    ru: 'Команда агентов: инициалы, районы, языки, закрытые сделки, рейтинг и кнопки звонка и email.',
  },
  'estate-valuation-cta': {
    es: 'Llamada a la acción para propietarios: cuánto vale tu casa, tres ventajas y enlace al asistente de valoración. Variante banner o sutil.',
    ru: 'Призыв для владельцев: сколько стоит ваше жильё, три преимущества и ссылка на мастер оценки. Варианты баннер и спокойный.',
  },
  'estate-mortgage-calculator': {
    es: 'Simulador de hipoteca con deslizadores y campos numéricos: cuota mensual, importe del préstamo, intereses totales y ahorro necesario con impuestos.',
    ru: 'Ипотечный калькулятор с ползунками и числовыми полями: ежемесячный платёж, сумма кредита, переплата и необходимые накопления с налогами.',
  },
  'estate-valuation-wizard': {
    es: 'Valoración de vivienda en tres pasos: dirección y tipo, superficie, estado y extras, y una horquilla de precio por €/m² de la zona con formulario de contacto.',
    ru: 'Оценка жилья в три шага: адрес и тип, площадь, состояние и опции, затем диапазон цены по району и форма для связи с агентом.',
  },
  'estate-visit-scheduler': {
    es: 'Reserva de visitas: agente, próximos seis días, horas con huecos ocupados desactivados, visita en persona o por vídeo y confirmación en la página.',
    ru: 'Запись на просмотр: агент, ближайшие шесть дней, слоты с занятыми временами, очно или по видео и подтверждение на странице.',
  },
  'estate-leads-pipeline': {
    es: 'Pipeline kanban de leads de compra y alquiler (nuevo, contactado, visita, oferta, cerrado) con botones para mover accesibles por teclado, contadores, llamada y notas.',
    ru: 'Канбан лидов покупателей и арендаторов (новый, связались, просмотр, оффер, закрыт) с кнопками перемещения с клавиатуры, счётчиками, звонком и заметками.',
  },
  // ── Gym & training club ("Forja") ────────────────────────
  'gym-hero': {
    es: 'Hero de gimnasio con llamadas a la prueba gratis y al horario, cifras del club y las próximas clases del día con plazas libres.',
    ru: 'Главный экран спортзала с кнопками пробного периода и расписания, цифрами клуба и ближайшими занятиями дня со свободными местами.',
  },
  'gym-disciplines': {
    es: 'Tarjetas de disciplinas con duración, kcal aproximadas e intensidad; cada una abre el horario filtrado.',
    ru: 'Карточки направлений с длительностью, примерными ккал и интенсивностью; каждая открывает отфильтрованное расписание.',
  },
  'gym-schedule': {
    es: 'Horario semanal con pestañas accesibles por día, filtros por disciplina, nivel, entrenador, sala, plazas libres y enlace para reservar. Se abre en el día de hoy.',
    ru: 'Недельное расписание с доступными вкладками по дням, фильтрами по направлениям, уровнем, тренером, залом, местами и ссылкой на запись. Открывается на сегодня.',
  },
  'gym-membership-plans': {
    es: 'Tarifas con interruptor mensual o anual que actualiza precios, el total anual y el ahorro.',
    ru: 'Абонементы с переключателем помесячно или за год, который обновляет цены, годовую сумму и экономию.',
  },
  'gym-trainers-grid': {
    es: 'Tarjetas del equipo de entrenadores con iniciales, especialidad, años, titulaciones, clases que imparten y una cita.',
    ru: 'Карточки тренеров с инициалами, специализацией, стажем, сертификатами, занятиями и цитатой.',
  },
  'gym-trial-form': {
    es: 'Alta de prueba gratis con datos del club; al enviar muestra un pase de 7 días con código de acceso y fechas. Preselecciona ?plan=.',
    ru: 'Запись на бесплатную пробу с контактами клуба; после отправки показывает пропуск на 7 дней с кодом и датами. Учитывает ?plan=.',
  },
  'gym-class-booking': {
    es: 'Reserva de clases para socios: día de la semana, clases con barra de aforo, reservar, cancelar o lista de espera, límite de reservas y lista de mis reservas en vivo.',
    ru: 'Запись на занятия для участников: день недели, занятия с заполненностью, запись, отмена или лист ожидания, лимит и список своих записей.',
  },
  'gym-progress-tracker': {
    es: 'Progreso del socio: anillo del objetivo mensual, racha semanal, sesiones por semana, marcas personales con su mejora y evolución del peso. SVG sin JavaScript.',
    ru: 'Прогресс участника: кольцо месячной цели, серия недель, тренировки по неделям, личные рекорды и динамика веса. SVG без JavaScript.',
  },
  'gym-occupancy-meter': {
    es: 'Aforo del club en directo con nivel tranquilo, moderado o lleno y la afluencia habitual por horas, resaltando la hora actual.',
    ru: 'Заполненность клуба в реальном времени (спокойно, средне, полно) и обычная посещаемость по часам с текущим часом.',
  },
  'estate-footer': {
    es: 'Pie de página para inmobiliaria con presentación, columnas de enlaces, tarjeta de oficina (dirección, teléfono, email y horario) y fila legal con el registro de la agencia.',
    ru: 'Подвал агентства недвижимости: описание, колонки ссылок, карточка офиса (адрес, телефон, email, часы) и юридическая строка с регистрацией.',
  },
  'estate-crm-sidebar': {
    es: 'Navegación del CRM inmobiliario con insignia de la agencia, enlaces agrupados con contadores y objetivo trimestral; en pantallas pequeñas se abre como panel lateral.',
    ru: 'Навигация CRM агентства: значок агентства, группы ссылок со счётчиками и квартальная цель; на маленьких экранах — выдвижная панель.',
  },
  'estate-crm-topbar': {
    es: 'Barra superior del CRM inmobiliario con botón de menú, buscador, cambio de tema, notificaciones y menú de usuario con popover nativo.',
    ru: 'Верхняя панель CRM: кнопка меню, поиск, смена темы, уведомления и меню пользователя на нативном popover.',
  },
  'estate-crm-heading': {
    es: 'Encabezado de página del CRM inmobiliario con migas de pan, título, descripción, botones de acción y selector de periodo opcional.',
    ru: 'Заголовок страницы CRM: хлебные крошки, заголовок, описание, кнопки действий и выбор периода.',
  },
  'estate-listings-table': {
    es: 'Tabla de gestión de anuncios: búsqueda, filtros por estado, orden por precio, visitas, leads y días publicados, aviso de precio a revisar y enlace a cada ficha.',
    ru: 'Таблица объявлений: поиск, фильтр по статусу, сортировка по цене, просмотрам, лидам и дням, пометка «пересмотреть цену» и ссылка на объект.',
  },
  'estate-agent-sign-in': {
    es: 'Acceso de agentes a pantalla partida: panel de marca con testimonio, cifras y calle ilustrada, y formulario con mostrar contraseña, recordar sesión y acceso con Google o Microsoft.',
    ru: 'Экран входа агентов: панель бренда с отзывом, цифрами и иллюстрацией улицы и форма с показом пароля, запоминанием и входом через Google или Microsoft.',
  },
  'gym-footer': {
    es: 'Pie de página de gimnasio con llamada a la prueba gratis a todo el ancho, tabla de horarios, columnas de enlaces, contacto y fila legal.',
    ru: 'Подвал спортзала: широкий призыв к бесплатной пробе, таблица часов работы, ссылки, контакты и юридическая строка.',
  },
  'gym-area-nav': {
    es: 'Navegación del área de socios: barra lateral con marca y objetivo mensual en escritorio y barra de pestañas fija abajo en móvil. Sin JavaScript.',
    ru: 'Навигация кабинета участника: боковая панель с логотипом и целью на десктопе и нижняя панель вкладок на телефоне. Без JavaScript.',
  },
  'gym-area-topbar': {
    es: 'Barra superior del área de socios con fecha de hoy, aforo en directo, pase de acceso con código, avisos y menú del socio (popovers nativos).',
    ru: 'Верхняя панель кабинета: сегодняшняя дата, заполненность клуба, пропуск с кодом доступа, уведомления и меню участника (нативные popover).',
  },
  'gym-area-heading': {
    es: 'Encabezado en mayúsculas para el área de socios con antetítulo, descripción, enlace de vuelta y botones de acción.',
    ru: 'Крупный заголовок кабинета участника с надзаголовком, описанием, ссылкой назад и кнопками.',
  },
  'gym-members-table': {
    es: 'Tabla de socios para el staff: búsqueda, filtros por estado y riesgo de baja, orden por visitas, última visita y alta, barras de actividad y recordatorio en un clic.',
    ru: 'Таблица участников для персонала: поиск, фильтры по статусу и риску ухода, сортировка по посещениям и датам, полосы активности и напоминание в один клик.',
  },
  'gym-sign-in': {
    es: 'Acceso al gimnasio con selector socio o staff, número de socio o email, PIN con mostrar y botones de acceso de demostración sobre fondo de rayas.',
    ru: 'Вход в спортзал: переключатель участник/персонал, номер или email, PIN с показом и демо-кнопки на полосатом фоне.',
  },
  // ── Online academy ("Lumen") ────────────────────────
  'academy-hero': {
    es: 'Hero de academia online con titular serif, buscador de cursos con temas populares, cifras de alumnos y tarjeta del curso destacado sobre un resplandor ámbar.',
    ru: 'Главный экран онлайн-академии с засечным заголовком, поиском курсов и популярными темами, цифрами и карточкой популярного курса на янтарном свечении.',
  },
  'academy-tracks': {
    es: 'Tarjetas de rutas por área con icono, descripción y número de cursos; cada una abre el catálogo filtrado por esa categoría.',
    ru: 'Карточки направлений с иконкой, описанием и числом курсов; каждая открывает каталог, отфильтрованный по категории.',
  },
  'academy-course-grid': {
    es: 'Catálogo de cursos con buscador, categorías, filtro por nivel y orden. Lee ?q= y ?cat= de la URL y anuncia el número de resultados.',
    ru: 'Каталог курсов с поиском, категориями, фильтром по уровню и сортировкой. Читает ?q= и ?cat= из URL и озвучивает число результатов.',
  },
  'academy-course-hero': {
    es: 'Cabecera de la ficha de curso: migas de pan, valoración y datos, instructor, qué aprenderás y tarjeta de matrícula fija con precio, descuento y contenido incluido.',
    ru: 'Шапка страницы курса: хлебные крошки, рейтинг и данные, преподаватель, чему вы научитесь и закреплённая карточка записи с ценой, скидкой и составом.',
  },
  'academy-curriculum': {
    es: 'Temario del curso como acordeón de módulos con tipo de clase, duración, clases de muestra gratuitas y botón para expandir o contraer todo.',
    ru: 'Программа курса в виде аккордеона модулей с типом урока, длительностью, бесплатными пробными уроками и кнопкой «развернуть всё».',
  },
  'academy-pricing-plans': {
    es: 'Planes de suscripción con interruptor mensual o anual que actualiza precios, el total anual y el ahorro.',
    ru: 'Тарифы подписки с переключателем помесячно или за год, который обновляет цены, годовую сумму и экономию.',
  },
  'academy-instructors': {
    es: 'Tarjetas del equipo docente con iniciales, cargo, biografía breve y cifras de alumnos, cursos y valoración.',
    ru: 'Карточки преподавателей с инициалами, должностью, краткой биографией и цифрами: ученики, курсы, рейтинг.',
  },
  'academy-reviews': {
    es: 'Resultados de alumnos: puntuación grande y tarjetas de opiniones con estrellas, cita, autor, ocupación y curso realizado.',
    ru: 'Результаты учеников: крупная оценка и карточки отзывов со звёздами, цитатой, автором, профессией и пройденным курсом.',
  },
  'academy-teach-form': {
    es: 'Solicitud para instructores: lista de ventajas junto a un formulario validado que envía a tu backend o muestra una confirmación en la página.',
    ru: 'Заявка преподавателя: список преимуществ рядом с проверяемой формой, которая отправляет данные на ваш бэкенд или показывает подтверждение на странице.',
  },
  'academy-footer': {
    es: 'Pie de página de academia con banda de llamada a la acción, columnas de enlaces, contacto y fila legal.',
    ru: 'Подвал академии с призывом к действию, колонками ссылок, контактами и юридической строкой.',
  },
  'academy-lesson-player': {
    es: 'Reproductor de curso: zona de clase con play, pausa, barra de posición y velocidad, anterior y siguiente, marcar como completada, temario con checks por clase, progreso total y apuntes guardados en el navegador.',
    ru: 'Плеер курса: зона урока с воспроизведением, паузой, перемоткой и скоростью, предыдущий и следующий урок, отметка о завершении, программа с отметками, общий прогресс и заметки в браузере.',
  },
  'academy-progress-board': {
    es: 'Inicio del alumno: anillo de meta semanal, semana de racha con minutos por día y tarjetas para seguir cada curso con su progreso. SVG y CSS puros.',
    ru: 'Главная ученика: кольцо недельной цели, неделя серии с минутами по дням и карточки продолжения курсов с прогрессом. Чистые SVG и CSS.',
  },
  'academy-quiz': {
    es: 'Test de opción múltiple: una pregunta cada vez, respuesta inmediata con explicación, nota final con mínimo para aprobar y repetir.',
    ru: 'Тест с выбором ответа: по одному вопросу, мгновенная обратная связь с объяснением, итоговый балл с проходным порогом и повтор.',
  },
  'academy-studio-stats': {
    es: 'Resumen del estudio del instructor: cuatro KPIs con cambio frente al mes anterior y gráfico de barras de 12 meses de ingresos y matrículas con cambio de métrica y tabla de datos para lectores de pantalla.',
    ru: 'Обзор студии преподавателя: четыре KPI с изменением к прошлому месяцу и столбчатый график выручки и записей за 12 месяцев с переключением метрики и таблицей для скринридеров.',
  },
  'academy-courses-table': {
    es: 'Gestor de cursos del instructor: búsqueda, filtros por estado, orden por alumnos, valoración, finalización e ingresos, estados en texto y enlace para editar.',
    ru: 'Менеджер курсов преподавателя: поиск, фильтры по статусу, сортировка по ученикам, рейтингу, завершаемости и выручке, статусы текстом и ссылка редактирования.',
  },
  'academy-area-nav': {
    es: 'Navegación del aula: barra lateral con marca y meta semanal en escritorio y barra de pestañas fija abajo en móvil. Sin JavaScript.',
    ru: 'Навигация кабинета: боковая панель с логотипом и недельной целью на десктопе и нижняя панель вкладок на телефоне. Без JavaScript.',
  },
  'academy-area-topbar': {
    es: 'Barra superior del aula con fecha de hoy, racha de estudio, cambio de tema, avisos y menú de usuario (popovers nativos).',
    ru: 'Верхняя панель кабинета с сегодняшней датой, серией занятий, сменой темы, уведомлениями и меню пользователя (нативные popover).',
  },
  'academy-area-heading': {
    es: 'Encabezado serif para el aula con antetítulo, descripción, enlace de vuelta y botones de acción.',
    ru: 'Заголовок кабинета с засечным шрифтом, надзаголовком, описанием, ссылкой назад и кнопками.',
  },
  'academy-sign-in': {
    es: 'Acceso a pantalla partida con panel ilustrado de la lámpara, selector alumno o instructor, mostrar contraseña y accesos de demostración.',
    ru: 'Вход на двух панелях с иллюстрацией лампы, переключателем ученик/преподаватель, показом пароля и демо-ссылками.',
  },
  // ── Music festival ("Sonora") ────────────────────────
  'festival-hero': {
    es: 'Hero de festival con titular condensado enorme, fechas y recinto, cuenta atrás en vivo, cabezas de cartel, llamadas a la acción y ecualizador animado sobre un resplandor de atardecer.',
    ru: 'Главный экран фестиваля с огромным узким заголовком, датами и площадкой, обратным отсчётом, хедлайнерами, кнопками действий и анимированным эквалайзером на закатном свечении.',
  },
  'festival-lineup': {
    es: 'Cartel con pestañas por día y una tarjeta por artista con portada generada, género, país, escenario y hora; los cabezas de cartel tienen tarjeta ancha.',
    ru: 'Афиша с вкладками по дням и карточкой артиста со сгенерированной обложкой, жанром, страной, сценой и временем; у хедлайнеров широкая карточка.',
  },
  'festival-schedule': {
    es: 'Horarios con pestañas por día, filtros por escenario y botón para añadir cada concierto a tu agenda; se avisa de los que coinciden. La agenda se guarda en el navegador.',
    ru: 'Расписание с вкладками по дням, фильтрами по сценам и кнопкой добавления в личную программу; пересекающиеся выступления отмечаются. Программа хранится в браузере.',
  },
  'festival-stages': {
    es: 'Una tarjeta por escenario con resplandor de color, descripción, aforo, número de conciertos y artista destacado.',
    ru: 'Карточка для каждой сцены с цветным свечением, описанием, вместимостью, числом выступлений и главным артистом.',
  },
  'festival-tickets': {
    es: 'Tipos de entrada con selector de cantidad, extras opcionales y resumen de pedido con el total en vivo; las agotadas se desactivan y lo dicen con texto.',
    ru: 'Типы билетов с выбором количества, дополнениями и живой сводкой заказа с итогом; распроданные отключены и помечены текстом.',
  },
  'festival-venue-info': {
    es: 'Tarjetas de información práctica junto a un plano estilizado del recinto y preguntas frecuentes con elementos nativos desplegables.',
    ru: 'Карточки с практической информацией рядом со схематичным планом площадки и FAQ на нативных раскрывающихся элементах.',
  },
  'festival-sponsors': {
    es: 'Muro de patrocinadores con teselas de texto en una cuadrícula adaptable y llamada para patrocinar.',
    ru: 'Стена спонсоров с текстовыми плитками в адаптивной сетке и призывом стать партнёром.',
  },
  'festival-footer': {
    es: 'Pie de festival con banda de entradas, alta en la newsletter, columnas de enlaces, contacto y fila legal.',
    ru: 'Подвал фестиваля с билетной полосой, подпиской на рассылку, колонками ссылок, контактами и юридической строкой.',
  },
  'festival-countdown': {
    es: 'Cuenta atrás en vivo hasta la apertura del festival en días, horas, minutos y segundos, anunciada a lectores de pantalla una vez por minuto.',
    ru: 'Живой обратный отсчёт до открытия фестиваля в днях, часах, минутах и секундах; для скринридеров обновляется раз в минуту.',
  },
  'festival-agenda-planner': {
    es: 'Agenda personal con los conciertos guardados en los horarios: agrupados por día, ordenados por hora, con coincidencias avisadas, quitar uno o vaciar todo. Se guarda en el navegador.',
    ru: 'Личная программа из сохранённых в расписании выступлений: по дням, по времени, с отметкой пересечений, удаление одного или всех. Хранится в браузере.',
  },
  'festival-ticket-wallet': {
    es: 'Pase digital con titular, entrada, días, acceso y un código tipo QR generado; el modo escaneo sube brillo y contraste y hay botón de imprimir.',
    ru: 'Цифровой пропуск с владельцем, типом билета, днями, входом и сгенерированным QR-кодом; режим сканирования повышает яркость, есть печать.',
  },
  // ── Fintech neobank ("Cobre") ────────────────────────
  'bank-hero': {
    es: 'Hero de neobanco con titular grotesco, llamadas a abrir cuenta y ver precios, cifras clave y un mock del producto con tarjeta metálica cobre, panel de saldo e insignia de reserva de impuestos.',
    ru: 'Главный экран необанка с заголовком, кнопками открытия счёта и тарифов, цифрами и макетом продукта: медная карта, панель баланса и налоговый резерв.',
  },
  'bank-features': {
    es: 'Cuadrícula bento de ventajas del producto con iconos; la primera ocupa dos columnas como punto focal.',
    ru: 'Бенто-сетка преимуществ продукта с иконками; первое занимает две колонки как акцент.',
  },
  'bank-card-showcase': {
    es: 'Selector de tarjetas: elige metal, virtual o de equipo y cambian la ilustración, el precio y las ventajas. Grupo de radios nativo, sin backend.',
    ru: 'Выбор карты: металлическая, виртуальная или командная — меняются иллюстрация, цена и преимущества. Нативные радиокнопки, без бэкенда.',
  },
  'bank-plans': {
    es: 'Planes con interruptor mensual o anual que actualiza precios y ahorro, con un plan recomendado destacado.',
    ru: 'Тарифы с переключателем помесячно или за год, который обновляет цены и экономию, с выделенным рекомендуемым тарифом.',
  },
  'bank-fee-table': {
    es: 'Tabla comparativa de lo que cuesta cada concepto en el neobanco frente a un banco tradicional, con la columna del neobanco destacada.',
    ru: 'Таблица сравнения стоимости услуг в необанке и в традиционном банке с выделенной колонкой необанка.',
  },
  'bank-savings-calculator': {
    es: 'Simulador de ahorro con deslizadores de ingreso inicial, aportación mensual y plazo; muestra el saldo final, los intereses y una barra comparativa.',
    ru: 'Симулятор накоплений с ползунками первоначального взноса, ежемесячного пополнения и срока; показывает итог, проценты и полосу соотношения.',
  },
  'bank-security': {
    es: 'Sección de confianza con la cifra de garantía de depósitos, cuatro pilares de protección y una fila de sellos regulatorios.',
    ru: 'Блок доверия с суммой гарантии вкладов, четырьмя опорами защиты и рядом регуляторных знаков.',
  },
  'bank-faq': {
    es: 'Preguntas frecuentes en acordeón nativo con una línea de contacto.',
    ru: 'Частые вопросы в виде нативного аккордеона со строкой контакта.',
  },
  'bank-onboarding': {
    es: 'Asistente para abrir cuenta en tres pasos con progreso, validación por paso, plan preseleccionado desde ?plan= y confirmación con el nuevo IBAN.',
    ru: 'Мастер открытия счёта из трёх шагов с прогрессом, проверкой на каждом шаге, предвыбором тарифа из ?plan= и подтверждением с новым IBAN.',
  },
  'bank-footer': {
    es: 'Pie de página de neobanco con banda de llamada a la acción, columnas de enlaces, contacto y el bloque legal regulatorio y de garantía de depósitos.',
    ru: 'Подвал необанка с призывом к действию, колонками ссылок, контактами и юридическим блоком о регулировании и гарантии вкладов.',
  },
  'bank-balance-card': {
    es: 'Saldo total con botón para ocultar o mostrar y lista de cuentas (corriente, ahorro, impuestos) con IBAN enmascarado, saldo, TAE y botón para copiar el IBAN.',
    ru: 'Общий баланс с кнопкой скрыть/показать и список счетов (текущий, накопительный, налоговый) с маскированным IBAN, балансом, ставкой и копированием IBAN.',
  },
  'bank-cashflow-chart': {
    es: 'Gráfico de barras agrupadas de ingresos y gastos en SVG puro con cambio de 6 o 12 meses, resultado neto y tabla de datos accesible.',
    ru: 'Групповая столбчатая диаграмма доходов и расходов на чистом SVG с переключением 6/12 месяцев, чистым результатом и доступной таблицей данных.',
  },
  'bank-spending-breakdown': {
    es: 'Gráfico de anillo del gasto por categoría a partir de tus movimientos, con leyenda de importe y porcentaje. SVG puro.',
    ru: 'Кольцевая диаграмма расходов по категориям на основе операций с легендой сумм и процентов. Чистый SVG.',
  },
  'bank-transactions-table': {
    es: 'Tabla de movimientos con búsqueda, filtros por categoría y tipo, orden por fecha o importe, estados, recuento y balance en vivo y exportación a CSV de lo filtrado.',
    ru: 'Таблица операций с поиском, фильтрами по категории и типу, сортировкой по дате или сумме, статусами, живым счётчиком и балансом и экспортом отфильтрованного в CSV.',
  },
  'bank-card-manager': {
    es: 'Gestión de tarjetas: elige una, muestra su número, congélala con un interruptor y fija su límite mensual con un medidor de gasto en vivo.',
    ru: 'Управление картами: выбор карты, показ номера, заморозка переключателем и месячный лимит с живым индикатором расходов.',
  },
  'bank-transfer-form': {
    es: 'Transferencia en dos pasos: cuenta de origen, beneficiario guardado o nuevo con validación IBAN (mod 97), importe con control de saldo, revisión y justificante.',
    ru: 'Перевод в два шага: счёт списания, сохранённый или новый получатель с проверкой IBAN (mod 97), сумма с контролем баланса, проверка и квитанция.',
  },
  'bank-app-nav': {
    es: 'Navegación del área de cliente: barra lateral con marca y medidor de reserva de impuestos en escritorio y barra de pestañas fija abajo en móvil. Sin JavaScript.',
    ru: 'Навигация кабинета клиента: боковая панель с логотипом и индикатором налогового резерва на десктопе и нижняя панель вкладок на телефоне. Без JavaScript.',
  },
  'bank-app-topbar': {
    es: 'Barra superior del área de cliente con fecha de hoy, indicador de estado, cambio de tema, avisos y menú de usuario (popovers nativos).',
    ru: 'Верхняя панель кабинета клиента: сегодняшняя дата, статус-чип, смена темы, уведомления и меню пользователя (нативные popover).',
  },
  'bank-app-heading': {
    es: 'Encabezado de página del área de cliente con antetítulo, descripción, enlace de vuelta y botones de acción.',
    ru: 'Заголовок страницы кабинета клиента с надзаголовком, описанием, ссылкой назад и кнопками.',
  },
  'bank-sign-in': {
    es: 'Acceso a pantalla partida con ilustración de tarjetas flotantes, testimonio, cifras, mostrar contraseña y acceso de demostración.',
    ru: 'Вход на двух панелях с иллюстрацией парящих карт, отзывом, цифрами, показом пароля и демо-ссылкой.',
  },
  // ── Law firm ("Fuero") ────────────────────────
  'law-hero': {
    es: 'Hero de despacho de abogados con titular serif, llamadas a la consulta gratuita y a las áreas, teléfono directo, cifras clave y una tarjeta "expediente" que muestra cómo el cliente sigue su caso.',
    ru: 'Главный экран юридической фирмы с засечным заголовком, кнопками бесплатной консультации и направлений, прямым телефоном, цифрами и карточкой «дело», показывающей, как клиент следит за делом.',
  },
  'law-practice-areas': {
    es: 'Áreas de práctica como pestañas accesibles: elige un área y lee su resumen, asuntos habituales y enlace a la consulta. Abre el área desde ?area=.',
    ru: 'Направления практики в виде доступных вкладок: выберите направление и прочитайте описание, типичные дела и ссылку на консультацию. Открывает направление из ?area=.',
  },
  'law-team': {
    es: 'Equipo de abogados con retratos de iniciales, cargo, años de ejercicio, idiomas y biografía, con filtro opcional por área de práctica.',
    ru: 'Команда юристов с портретами-инициалами, должностью, стажем, языками и биографией, с необязательным фильтром по направлению.',
  },
  'law-process': {
    es: '"Cómo trabajamos" en pasos numerados a lo largo de una línea vertical con grandes numerales serif.',
    ru: '«Как мы работаем» — пронумерованные шаги вдоль вертикальной линии с крупными засечными цифрами.',
  },
  'law-results': {
    es: 'Trayectoria: una fila de cifras de resultados y testimonios de clientes con el tipo de asunto y el resultado como etiqueta.',
    ru: 'Результаты: ряд цифр и отзывы клиентов с типом дела и итогом в виде метки.',
  },
  'law-fees': {
    es: 'Modelos de honorarios transparentes lado a lado (fijos, a resultado, iguala mensual) con precio, explicación y los asuntos a los que mejor encajan.',
    ru: 'Прозрачные модели гонораров рядом (фиксированный, за результат, месячная подписка) с ценой, описанием и подходящими делами.',
  },
  'law-consultation': {
    es: 'Reserva de consulta gratuita: elige área, uno de los próximos días laborables, hora y formato, y deja tus datos. Incluye un resumen de confirmación.',
    ru: 'Запись на бесплатную консультацию: направление, один из ближайших рабочих дней, время и формат, затем контактные данные. Есть итоговое подтверждение.',
  },
  'law-insights': {
    es: 'Artículos jurídicos en tres tarjetas con área, fecha, tiempo de lectura, título y extracto; la primera es destacada.',
    ru: 'Юридические статьи тремя карточками с направлением, датой, временем чтения, заголовком и анонсом; первая — крупная.',
  },
  'law-faq': {
    es: 'Preguntas frecuentes en acordeón nativo con una línea de contacto.',
    ru: 'Частые вопросы в виде нативного аккордеона со строкой контакта.',
  },
  'law-footer': {
    es: 'Pie de página de despacho con banda de llamada a la consulta, columnas de enlaces, contacto y el bloque legal de colegiación y secreto profesional.',
    ru: 'Подвал юридической фирмы с призывом к консультации, колонками ссылок, контактами и юридическим блоком о членстве в коллегии и адвокатской тайне.',
  },
  'law-case-summary': {
    es: 'Resumen del portal: expedientes activos, próxima cita, documentos pendientes de firma y saldo pendiente, con una lista "necesita tu atención" con enlaces para actuar.',
    ru: 'Обзор кабинета: активные дела, ближайшая встреча, документы на подпись и задолженность, плюс список «требует внимания» со ссылками.',
  },
  'law-case-explorer': {
    es: 'Explorador de expedientes: lista con filtros de estado y, para el seleccionado, abogado, barra de progreso, siguiente paso destacado y cronología vertical de hitos hechos y próximos.',
    ru: 'Обзор дел: список с фильтрами по статусу и для выбранного дела — юрист, прогресс, выделенный следующий шаг и вертикальная хронология выполненных и предстоящих этапов.',
  },
  'law-document-vault': {
    es: 'Caja de documentos del cliente con búsqueda, filtros por tipo y expediente, tabla de archivos, acción de firma electrónica y zona de subida por clic o arrastrando.',
    ru: 'Хранилище документов клиента с поиском, фильтрами по типу и делу, таблицей файлов, электронной подписью и зоной загрузки кликом или перетаскиванием.',
  },
  'law-message-thread': {
    es: 'Mensajería segura con tu abogado: conversación agrupada por día con burbujas del despacho y del cliente y un editor (Enter envía, Shift+Enter añade línea).',
    ru: 'Защищённая переписка с юристом: диалог по дням с пузырями фирмы и клиента и поле ввода (Enter отправляет, Shift+Enter — новая строка).',
  },
  'law-appointments': {
    es: 'Próximas citas con bloque de fecha, lugar o enlace de vídeo y abogado, calendario mensual con días marcados y descarga .ics para añadir al calendario.',
    ru: 'Ближайшие встречи с блоком даты, местом или видеоссылкой и юристом, календарь месяца с отмеченными днями и загрузка .ics.',
  },
  'law-invoices': {
    es: 'Honorarios y facturas: saldo pendiente, lista con concepto, vencimiento, importe y estado, y botón de pago que marca como pagada y actualiza el saldo (demo).',
    ru: 'Гонорары и счета: задолженность, список с назначением, сроком, суммой и статусом и кнопка оплаты, которая отмечает счёт оплаченным и обновляет сумму (демо).',
  },
  'law-portal-nav': {
    es: 'Navegación del portal del cliente: barra lateral con marca y medidor de progreso de casos en escritorio y barra de pestañas fija abajo en móvil. Sin JavaScript.',
    ru: 'Навигация кабинета клиента: боковая панель с логотипом и индикатором прогресса дел на десктопе и нижняя панель вкладок на телефоне. Без JavaScript.',
  },
  'law-portal-topbar': {
    es: 'Barra superior del portal del cliente con fecha de hoy, indicador de conexión segura, cambio de tema, avisos y menú de usuario (popovers nativos).',
    ru: 'Верхняя панель кабинета клиента: сегодняшняя дата, чип защищённого соединения, смена темы, уведомления и меню пользователя (нативные popover).',
  },
  'law-portal-heading': {
    es: 'Encabezado de página del portal del cliente con antetítulo, descripción, enlace de vuelta y botones de acción.',
    ru: 'Заголовок страницы кабинета клиента с надзаголовком, описанием, ссылкой назад и кнопками.',
  },
  'law-sign-in': {
    es: 'Acceso a pantalla partida con ilustración de la balanza, testimonio, cifras, mostrar contraseña y acceso de demostración.',
    ru: 'Вход на двух панелях с иллюстрацией весов, отзывом, цифрами, показом пароля и демо-ссылкой.',
  },
  // ── Winery ("Solera") ────────────────────────
  'wine-hero': {
    es: 'Hero de bodega con titular serif enorme, curvas de nivel topográficas, cifras clave y una gran botella generada que se inclina con el puntero.',
    ru: 'Главный экран винодельни с огромным засечным заголовком, топографическими линиями, ключевыми цифрами и большой сгенерированной бутылкой, наклоняющейся за курсором.',
  },
  'wine-vintage-scene': {
    es: 'Escena de scroll fijada "un año en el viñedo": cielo, colinas, hojas y uvas de un viñedo dibujado cambian de forma continua entre poda, brotación, envero, vendimia y crianza mientras entra el texto.',
    ru: 'Закреплённая сцена прокрутки «год на винограднике»: небо, холмы, листья и гроздья нарисованного виноградника плавно меняются от обрезки до выдержки, пока меняется текст.',
  },
  'wine-collection': {
    es: 'Carta de vinos como índice editorial: cada fila se abre (una a la vez) con la botella generada, notas de cata, perfil de 1 a 5, ventana de consumo y enlace a la caja del club, con filtro por tipo.',
    ru: 'Карта вин как крупный редакционный индекс: каждая строка раскрывается (по одной) с бутылкой, нотами дегустации, профилем 1–5, окном употребления и ссылкой на коробку клуба, с фильтром по типу.',
  },
  'wine-terroir': {
    es: 'Mapa interactivo de parcelas de la finca: elige una parcela (lista o dibujo) para ver variedad, altitud, suelo, año de plantación, orientación y los vinos que salen de ella.',
    ru: 'Интерактивная карта участков: выберите участок (список или схема), чтобы увидеть сорт, высоту, почву, год посадки, экспозицию и вина с него.',
  },
  'wine-story': {
    es: 'Historia familiar como cronología editorial: una cita destacada de la enóloga fija junto a cinco hitos con grandes años en contorno.',
    ru: 'История семьи как редакционная хронология: закреплённая цитата винодела рядом с пятью вехами и крупными контурными годами.',
  },
  'wine-visits': {
    es: 'Reserva de visitas: elige experiencia, fecha, hora y personas, mira cómo se actualiza el total y envía la solicitud. Las experiencias de temporada avisan si la fecha queda fuera.',
    ru: 'Запись на визит: выберите программу, дату, время и число гостей, следите за итогом и отправьте заявку. Сезонные программы предупреждают, если дата не в сезон.',
  },
  'wine-club': {
    es: 'Configurador del club de vino: elige botellas, estilo y frecuencia; la caja dibujada junto al formulario cambia botella a botella y el precio (con descuento por volumen) se actualiza en vivo.',
    ru: 'Конфигуратор винного клуба: выберите бутылки, стиль и частоту; нарисованный ящик меняется бутылка за бутылкой, а цена (со скидкой за объём) обновляется на лету.',
  },
  'wine-awards': {
    es: 'Puntuaciones de prensa como lista tipográfica: un número enorme por fila con el vino, la guía y el año. Sin insignias ni iconos.',
    ru: 'Оценки прессы как типографский список: огромное число в каждой строке с вином, гидом и годом. Без значков и иконок.',
  },
  'wine-faq': {
    es: 'Preguntas frecuentes en acordeón nativo con una línea de contacto.',
    ru: 'Частые вопросы в виде нативного аккордеона со строкой контакта.',
  },
  'wine-footer': {
    es: 'Pie de página de bodega con llamada final a la acción, columnas de enlaces, boletín y un gran logotipo en contorno.',
    ru: 'Подвал винодельни с финальным призывом, колонками ссылок, рассылкой и огромным контурным логотипом.',
  },
  'wine-bottle-label': {
    es: 'Botella o etiqueta tipográfica dibujada en SVG a partir de los datos del vino (nombre, variedad, añada y sus colores de etiqueta). No necesita imágenes.',
    ru: 'Типографская бутылка или этикетка в SVG по данным вина (название, сорт, год и цвета этикетки). Картинки не нужны.',
  },
  'wine-member-summary': {
    es: 'Inicio del área de socios: próxima caja con cuenta atrás y sus botellas, cifras de la socia (botellas, nota media, crédito, años) y una sugerencia de qué abrir este mes.',
    ru: 'Главная кабинета участника: ближайшая коробка с обратным отсчётом и бутылками, цифры участника (бутылки, средняя оценка, кредит, годы) и подсказка, что открыть в этом месяце.',
  },
  'wine-shipment-tracker': {
    es: 'Envíos como lista desplegable con botellas, cronología vertical, transportista y seguimiento. Las cajas próximas se pueden aplazar, saltar o enviar a otra dirección (demo).',
    ru: 'Отправления в раскрывающемся списке с бутылками, вертикальной хронологией, перевозчиком и трекингом. Ближайшие коробки можно отложить, пропустить или отправить на другой адрес (демо).',
  },
  'wine-cellar': {
    es: 'Bodega personal: botellas que quedan, barra de ventana de consumo con marca de hoy y estado en lenguaje claro, nota de 1 a 5, botón "abrir una" y filtro en bodega / terminadas / todas.',
    ru: 'Личный погреб: остаток бутылок, шкала окна употребления с отметкой «сегодня» и понятным статусом, оценка 1–5, кнопка «открыть одну» и фильтр: в погребе / допиты / все.',
  },
  'wine-tasting-notebook': {
    es: 'Cuaderno de cata: elige un vino, ajusta cuerpo, acidez, taninos y madera, valóralo y escribe una nota; las catas se listan de más reciente a más antigua y se pueden borrar (guardadas en localStorage).',
    ru: 'Дневник дегустаций: выберите вино, задайте тело, кислотность, танины и дуб, оцените и напишите заметку; записи идут от новых к старым и удаляются (хранятся в localStorage).',
  },
  'wine-plan-manager': {
    es: 'Gestión del plan del club: botellas por envío, estilo, frecuencia e interruptor de pausa, con el precio por envío y al año recalculado en vivo (demo).',
    ru: 'Управление планом клуба: бутылки в отправке, стиль, частота и переключатель паузы, цена за отправку и за год пересчитывается на лету (демо).',
  },
  'wine-member-nav': {
    es: 'Navegación del área de socios: logotipo y pestañas de texto en una fila de cabecera en escritorio y barra de pestañas fija abajo en móvil. Solo texto, sin JavaScript.',
    ru: 'Навигация кабинета участника: логотип и текстовые вкладки в шапке на десктопе и закреплённая нижняя панель на телефонах. Только текст, без JavaScript.',
  },
  'wine-member-topbar': {
    es: 'Lado derecho de la cabecera de socios: logotipo en móvil, fecha de hoy, cambio de tema, avisos y menú de la socia (popovers nativos).',
    ru: 'Правая часть шапки кабинета: логотип на телефоне, сегодняшняя дата, смена темы, уведомления и меню участника (нативные popover).',
  },
  'wine-member-heading': {
    es: 'Encabezado de página del área de socios con antetítulo, título serif grande, descripción, enlace de vuelta y un hueco para acciones.',
    ru: 'Заголовок страницы кабинета участника с надзаголовком, крупным засечным названием, описанием, ссылкой назад и слотом для действий.',
  },
  'wine-sign-in': {
    es: 'Acceso a pantalla partida con una gran etiqueta de vino generada y un testimonio de socia, mostrar/ocultar contraseña, recordarme y acceso de demostración.',
    ru: 'Вход на двух панелях с большой сгенерированной этикеткой и отзывом участницы, показ пароля, «запомнить меня» и демо-ссылка.',
  },
  // ── Perfumery ("Umbra") ────────────────────────
  'perf-hero': {
    es: 'Hero de perfumería con un titular serif enorme sobre nubes lentas de color tomadas del acorde de la fragancia (derivan y siguen al puntero), un gran frasco generado y sus notas flotando alrededor como texto.',
    ru: 'Главный экран парфюмерии с огромным заголовком на дрейфующих облаках цвета из аккорда аромата (они следуют за курсором), большим сгенерированным флаконом и парящими вокруг нотами в виде текста.',
  },
  'perf-skin': {
    es: '"Evolución en piel": mueve un deslizador de horas (0–10 h) y mira cómo se despliega una fragancia. Una curva por capas muestra cómo suben y se apagan las notas de salida, corazón y fondo, y cada nota tiene un estado escrito que se actualiza en vivo.',
    ru: '«Эволюция на коже»: двигайте ползунок часов (0–10 ч) и смотрите, как раскрывается аромат. Кривая по слоям показывает, как поднимаются и затихают верхние, сердечные и базовые ноты, а у каждой ноты есть текстовый статус.',
  },
  'perf-collection': {
    es: 'Las fragancias como carril horizontal de tarjetas altas: cada una dibuja su frasco en sus colores, lista sus notas por capas y deja elegir tamaño con el precio actualizándose antes del botón de añadir.',
    ru: 'Ароматы в виде горизонтальной ленты высоких карточек: каждая рисует свой флакон в своих цветах, перечисляет ноты по слоям и даёт выбрать объём с ценой, меняющейся перед кнопкой добавления.',
  },
  'perf-map': {
    es: 'Mapa olfativo: cada fragancia es un punto luminoso entre fresco y cálido (horizontal) y ligero y denso (vertical). Elige una en la lista o en el mapa para leer su historia, perfumista, estela, duración y vecina más cercana.',
    ru: 'Ольфакторная карта: каждый аромат — светящаяся точка между свежим и тёплым (по горизонтали) и лёгким и плотным (по вертикали). Выберите его в списке или на карте, чтобы узнать историю, парфюмера, шлейф, стойкость и ближайшего соседа.',
  },
  'perf-atelier': {
    es: 'Materias primas como lista tipográfica: nombre, origen y método, una gran proporción en contorno de kilos de materia por kilo de esencia y una barra logarítmica que la hace visible. Sin imágenes ni iconos.',
    ru: 'Сырьё как типографский список: название, происхождение и метод, огромное контурное соотношение килограммов сырья на килограмм эссенции и логарифмическая шкала. Без картинок и иконок.',
  },
  'perf-quiz': {
    es: 'Test de perfil olfativo de cuatro preguntas: una a una con grandes respuestas y contador de pasos; el resultado muestra la mejor coincidencia con su frasco, sus notas y una segunda opción, puntuada con un voto ponderado.',
    ru: 'Тест ароматического профиля из четырёх вопросов: по одному, с крупными вариантами и счётчиком шагов; результат показывает лучший вариант с флаконом, нотами и второй вариант по взвешенному голосованию.',
  },
  'perf-discovery': {
    es: 'Constructor del set de descubrimiento: elige hasta seis viales de 2 ml en tarjetas grandes que dibujan su frasco, mira cómo se actualizan el total y el avance hacia el envío gratis y envía la solicitud.',
    ru: 'Конструктор набора для знакомства: выберите до шести флакончиков по 2 мл на крупных карточках с рисунком флакона, следите за итогом и прогрессом до бесплатной доставки и отправьте заявку.',
  },
  'perf-faq': {
    es: 'Preguntas frecuentes en acordeón nativo con una línea de contacto.',
    ru: 'Частые вопросы в виде нативного аккордеона со строкой контакта.',
  },
  'perf-footer': {
    es: 'Pie de página de perfumería con llamada final a la acción, columnas de enlaces, boletín y un gran logotipo en contorno.',
    ru: 'Подвал парфюмерии с финальным призывом, колонками ссылок, рассылкой и огромным контурным логотипом.',
  },
  'perf-bottle': {
    es: 'Frasco de perfume dibujado en SVG a partir de los datos de la fragancia: base de vidrio grueso, líquido en sus colores de acorde a cualquier nivel, tapón metálico y etiqueta tipográfica. No necesita imágenes.',
    ru: 'Флакон духов в SVG по данным аромата: толстое стеклянное дно, жидкость в цветах аккорда на любом уровне, металлический колпачок и типографская этикетка. Картинки не нужны.',
  },
  'perf-account-summary': {
    es: 'Inicio del área de cliente: el pedido en curso con una cronología escrita de cuatro pasos y sus frascos, las cifras de la clienta (frascos, crédito, años, pedidos) y un aviso del frasco que se acaba.',
    ru: 'Главная кабинета клиента: заказ в работе с текстовой хронологией из четырёх шагов и флаконами, цифры клиента (флаконы, кредит, годы, заказы) и напоминание о заканчивающемся флаконе.',
  },
  'perf-shelf': {
    es: 'La estantería de la clienta: cada frasco dibujado a su nivel real. Un deslizador marca cuánto queda (el frasco se vacía en pantalla), el estado se escribe en lenguaje claro, aparece un enlace para reponer por debajo del 25% y cada frasco se valora de 1 a 5.',
    ru: 'Полка клиента: каждый флакон нарисован на реальном уровне жидкости. Ползунок задаёт остаток (флакон опустошается на экране), статус написан простыми словами, ниже 25% появляется ссылка на повторный заказ, каждый флакон оценивается от 1 до 5.',
  },
  'perf-layering': {
    es: 'Laboratorio de capas: elige dos fragancias y una proporción; un vial mezcla sus colores en esa proporción y se listan las notas de ambas por capas. Ponle nombre a una mezcla y guárdala (localStorage); las guardadas se cargan o se borran.',
    ru: 'Лаборатория слоёв: выберите два аромата и пропорцию; флакончик смешивает их цвета в этой пропорции, ноты обоих перечислены по слоям. Назовите смесь и сохраните (localStorage); сохранённые можно загрузить или удалить.',
  },
  'perf-order-tracker': {
    es: 'Pedidos como acordeón nativo exclusivo: id, fecha, estado y total; el cuerpo lista los frascos, una cronología escrita, transportista y seguimiento. Los pedidos en preparación se pueden cambiar de dirección o cancelar (demo).',
    ru: 'Заказы в эксклюзивном нативном аккордеоне: номер, дата, статус и сумма; внутри — флаконы, текстовая хронология, перевозчик и трекинг. Заказы в подготовке можно изменить по адресу или отменить (демо).',
  },
  'perf-account-nav': {
    es: 'Navegación del área de cliente: logotipo y pestañas de texto en una fila de cabecera en escritorio y barra de pestañas fija abajo en móvil. Solo texto, sin JavaScript.',
    ru: 'Навигация кабинета клиента: логотип и текстовые вкладки в шапке на десктопе и закреплённая нижняя панель на телефонах. Только текст, без JavaScript.',
  },
  'perf-account-topbar': {
    es: 'Lado derecho de la cabecera de cliente: logotipo en móvil, fecha de hoy, cambio de tema, avisos y menú de la clienta (popovers nativos).',
    ru: 'Правая часть шапки кабинета: логотип на телефоне, сегодняшняя дата, смена темы, уведомления и меню клиента (нативные popover).',
  },
  'perf-account-heading': {
    es: 'Encabezado de página del área de cliente con antetítulo, título serif grande, descripción, enlace de vuelta y un hueco para acciones.',
    ru: 'Заголовок страницы кабинета клиента с надзаголовком, крупным засечным названием, описанием, ссылкой назад и слотом для действий.',
  },
  'perf-sign-in': {
    es: 'Acceso a pantalla partida con un gran frasco generado y un testimonio, mostrar/ocultar contraseña, recordarme y acceso de demostración.',
    ru: 'Вход на двух панелях с большим сгенерированным флаконом и отзывом, показ пароля, «запомнить меня» и демо-ссылка.',
  },
  // ── Restaurant ("Lumbre") ────────────────────────
  'rest-hero': {
    es: 'Hero de restaurante con un logotipo enorme relleno de un degradado de brasa lento, chispas que suben desde abajo (solo CSS, generadas con una semilla), lema, horario, dos botones y tres cifras clave. No necesita fotografía.',
    ru: 'Главный экран ресторана с огромным логотипом, залитым медленным градиентом углей, искрами, поднимающимися снизу (чистый CSS, по зерну), слоганом, часами работы, двумя кнопками и тремя ключевыми цифрами. Фото не нужны.',
  },
  'rest-tasting': {
    es: 'El menú degustación plato a plato: una lista de pases numerados junto a un gran plato generado; elige un pase y el plato se redibuja con sus ingredientes, maridaje, temperatura de servicio y los kilómetros que ha viajado.',
    ru: 'Дегустационное меню блюдо за блюдом: список пронумерованных подач рядом с большой сгенерированной тарелкой; выберите подачу — тарелка перерисуется с ингредиентами, сочетанием, температурой подачи и пройденными километрами.',
  },
  'rest-menu': {
    es: 'La carta como lista tipográfica de precios con puntos guía; un filtro de dieta (todo, vegetariano, vegano, sin gluten) oculta platos y secciones vacías en vivo y un contador dice cuántos se muestran. Los platos agotados salen tachados con una etiqueta de texto.',
    ru: 'Меню à la carte как типографский прайс с точечными линиями; фильтр по диете (всё, вегетарианское, веганское, без глютена) на лету скрывает блюда и пустые разделы, счётчик показывает количество. Закончившиеся блюда зачёркнуты с текстовой пометкой.',
  },
  'rest-origin': {
    es: 'De dónde viene la comida como un radar: el restaurante en el centro de anillos concéntricos (50, 100, 200, 400 km) y cada productor un punto a su distancia real. Elige uno en la lista o en el radar; la distancia media se calcula con los datos.',
    ru: 'Откуда продукты — в виде радара: ресторан в центре концентрических колец (50, 100, 200, 400 км), каждый производитель — точка на реальном расстоянии. Выберите его в списке или на радаре; среднее расстояние считается по данным.',
  },
  'rest-booking': {
    es: 'Reserva de mesa con plano de sala: elige fecha, hora y comensales y escoge tu mesa en el plano del comedor (barra, sala, patio, con la brasa dibujada). Las mesas ocupadas, pequeñas o en día cerrado se desactivan y dicen por qué; una región en vivo informa de cuántas quedan.',
    ru: 'Бронирование стола с планом зала: выберите дату, время и число гостей, затем свой стол на плане (барная стойка, зал, патио, с нарисованным мангалом). Занятые, слишком маленькие столы и выходные дни отключены с причиной; live-регион сообщает, сколько осталось.',
  },
  'rest-faq': {
    es: 'Preguntas frecuentes en acordeón nativo con una línea de contacto.',
    ru: 'Частые вопросы в виде нативного аккордеона со строкой контакта.',
  },
  'rest-footer': {
    es: 'Pie de página de restaurante con llamada final a la acción, columnas de enlaces, boletín y un gran logotipo en contorno.',
    ru: 'Подвал ресторана с финальным призывом, колонками ссылок, рассылкой и огромным контурным логотипом.',
  },
  'rest-plate': {
    es: 'Plato visto desde arriba dibujado en SVG a partir de los datos de un pase: borde, fondo y un emplatado en uno de cuatro estilos (pincelada, torre, esparcido, cuenco) construido con su paleta y una semilla, de modo que cada plato tiene su propia composición repetible. No necesita imágenes.',
    ru: 'Тарелка сверху в SVG по данным подачи: борт, центр и подача в одном из четырёх стилей (мазок, башня, россыпь, чаша) из палитры и зерна — у каждого блюда своя повторяемая композиция. Картинки не нужны.',
  },
  'rest-account-summary': {
    es: 'Inicio del área de cliente: la próxima reserva como una fecha enorme con cuenta atrás, su mesa, comensales, menú y nota; las cifras del cliente (visitas, saldo de vales, años, próxima celebración) y una tarjeta para reservar de nuevo según sus preferencias.',
    ru: 'Главная кабинета клиента: ближайшая бронь с огромной датой и обратным отсчётом, стол, гости, меню и заметка; цифры клиента (визиты, баланс сертификатов, годы, ближайшее торжество) и карточка повторной брони по предпочтениям.',
  },
  'rest-reservations': {
    es: 'Las reservas del cliente en dos vistas (próximas / pasadas) con un grupo de radio; cada fila muestra fecha, hora, comensales, mesa, menú y estado en palabras; las próximas se pueden cancelar (gratis hasta 24 h antes, con la norma de cobro en el mensaje en vivo) o cambiar.',
    ru: 'Брони клиента в двух видах (предстоящие / прошедшие) через группу радио; в каждой строке дата, время, гости, стол, меню и статус словами; предстоящие можно отменить (бесплатно за 24 ч, правило штрафа — в live-сообщении) или изменить.',
  },
  'rest-preferences': {
    es: 'Lo que la cocina debe saber antes de que llegues: alergias (grupo de casillas), dieta, zona preferida, una nota para el chef y una lista de celebraciones que añadir o quitar. Se guarda en localStorage (demo) con confirmación visible.',
    ru: 'Что кухне нужно знать до вашего прихода: аллергии (группа флажков), диета, предпочтительная зона, заметка для шефа и список торжеств, которые можно добавлять и удалять. Сохраняется в localStorage (демо) с видимым подтверждением.',
  },
  'rest-gift-cards': {
    es: 'Vales regalo dibujados como tarjetas con el código en monoespaciada, un saldo grande y la caducidad, con botón de copiar código; un saldo total arriba y un formulario para añadir otro por código (LUM-XXXX-XXXX, saldo demo de 50 €).',
    ru: 'Подарочные сертификаты в виде карточек с кодом моноширинным шрифтом, крупным балансом и сроком, с кнопкой копирования; общий баланс сверху и форма добавления по коду (LUM-XXXX-XXXX, демо-баланс 50 €).',
  },
  'rest-account-nav': {
    es: 'Navegación del área de cliente: logotipo y pestañas de texto en una fila de cabecera en escritorio y barra de pestañas fija abajo en móvil. Solo texto, sin JavaScript.',
    ru: 'Навигация кабинета клиента: логотип и текстовые вкладки в шапке на десктопе и закреплённая нижняя панель на телефонах. Только текст, без JavaScript.',
  },
  'rest-account-topbar': {
    es: 'Lado derecho de la cabecera de cliente: logotipo en móvil, fecha de hoy, cambio de tema, avisos y menú del cliente (popovers nativos).',
    ru: 'Правая часть шапки кабинета: логотип на телефоне, сегодняшняя дата, смена темы, уведомления и меню клиента (нативные popover).',
  },
  'rest-account-heading': {
    es: 'Encabezado de página del área de cliente con antetítulo, título serif grande, descripción, enlace de vuelta y un hueco para acciones.',
    ru: 'Заголовок страницы кабинета клиента с надзаголовком, крупным засечным названием, описанием, ссылкой назад и слотом для действий.',
  },
  'rest-sign-in': {
    es: 'Acceso a pantalla partida con un gran plato generado y un testimonio, mostrar/ocultar contraseña, recordarme y acceso de demostración.',
    ru: 'Вход на двух панелях с большой сгенерированной тарелкой и отзывом, показ пароля, «запомнить меня» и демо-ссылка.',
  },
  // ── Architecture ("Cota") ────────────────────────
  'arch-hero': {
    es: 'Hero de estudio de arquitectura: un titular condensado y pesado sobre una cuadrícula de delineante y un gran alzado que se dibuja solo línea a línea al cargar, con cotas de plano, tres cifras clave y dos botones. No necesita fotografía.',
    ru: 'Главный экран архитектурного бюро: тяжёлый узкий заголовок на чертёжной сетке и большой фасад, который сам прорисовывается линия за линией, с размерными линиями, тремя цифрами и двумя кнопками. Фото не нужны.',
  },
  'arch-projects': {
    es: 'Obra construida como índice: un filtro por tipo reduce una lista numerada; al elegir un proyecto aparecen su planta y alzado generados junto a superficie, coste por metro cuadrado, material, programa, lugar y año. Todo se dibuja a partir de los datos.',
    ru: 'Построенные объекты как указатель: фильтр по типу сужает нумерованный список; выбранный проект показывает сгенерированные план и фасад рядом с площадью, стоимостью за м², материалом, программой, местом и годом. Всё рисуется по данным.',
  },
  'arch-sun': {
    es: 'Estudio solar interactivo: una casa y un edificio vecino al sur en sección; deslizadores de hora y altura del vecino y un selector de mes mueven el sol (altura y azimut reales para la latitud), proyectan sombras e iluminan u oscurecen la fachada sur, con las horas de sol directo en texto.',
    ru: 'Интерактивный расчёт инсоляции: дом и соседнее здание с юга в разрезе; ползунки времени и высоты соседа и выбор месяца двигают солнце (реальные высота и азимут для широты), отбрасывают тени и освещают или затеняют южный фасад; часы прямого солнца — текстом.',
  },
  'arch-process': {
    es: '"Del solar a las llaves" como diagrama de Gantt que también es un acordeón exclusivo: cada fase es una fila cuya barra empieza donde acaba la anterior y es proporcional a sus semanas; abre una fila para leer qué ocurre en ella.',
    ru: '«От участка до ключей» как диаграмма Ганта и одновременно эксклюзивный аккордеон: у каждой фазы полоса начинается там, где кончается предыдущая, и пропорциональна неделям; откройте строку, чтобы прочитать, что в ней происходит.',
  },
  'arch-estimate': {
    es: 'Calculadora de coste de obra: ajusta superficie, obra nueva o reforma, calidad y plantas para obtener un rango de precio con desglose (obra, honorarios, licencias), coste por metro cuadrado y una barra de calendario de proyecto, licencia y obra; más un formulario breve de solicitud.',
    ru: 'Калькулятор стоимости строительства: задайте площадь, новое строительство или реконструкцию, качество и этажность — получите диапазон цены с разбивкой (работы, гонорары, разрешения), стоимость за м² и календарную полосу проекта, разрешений и работ; плюс короткая форма заявки.',
  },
  'arch-principles': {
    es: 'Cómo trabaja el estudio como cuatro principios numerados en una rejilla tipográfica pesada: cifras enormes en contorno, un título condensado en negrita y un párrafo breve cada uno. Sin iconos.',
    ru: 'Как работает бюро — четыре нумерованных принципа в тяжёлой типографской сетке: огромные контурные цифры, жирный узкий заголовок и короткий абзац. Без иконок.',
  },
  'arch-faq': {
    es: 'Preguntas frecuentes en acordeón nativo con una línea de contacto.',
    ru: 'Частые вопросы в виде нативного аккордеона со строкой контакта.',
  },
  'arch-footer': {
    es: 'Pie de página de estudio de arquitectura con llamada final a la acción, columnas de enlaces, boletín y un gran logotipo en contorno.',
    ru: 'Подвал архитектурного бюро с финальным призывом, колонками ссылок, рассылкой и огромным контурным логотипом.',
  },
  'arch-elevation': {
    es: 'Alzado de edificio dibujado en SVG a partir de una semilla: plantas, módulos, ventanas, balcones, una puerta y una de tres cubiertas, con cotas de plano. `progress` lo construye planta a planta (lo demás sale punteado y tenue) y `draw` hace que las líneas se dibujen solas al cargar.',
    ru: 'Фасад здания в SVG по зерну: этажи, модули, окна, балконы, дверь и одна из трёх крыш, с размерными линиями. `progress` строит его этаж за этажом (остальное пунктиром и бледно), `draw` заставляет линии прорисовываться при загрузке.',
  },
  'arch-plan': {
    es: 'Planta dibujada en SVG por partición binaria del espacio: un rectángulo se divide en estancias a partir de una semilla, nombradas por tamaño, con su superficie en metros cuadrados, apertura de puertas, muros exteriores gruesos, flecha de norte y cotas. Cada proyecto tiene su propia planta repetible.',
    ru: 'План этажа в SVG методом бинарного разбиения: прямоугольник делится на помещения по зерну, называется по размеру, подписывается площадью в м², с дверьми и дугами открывания, толстыми наружными стенами, стрелкой севера и размерами. У каждого проекта свой повторяемый план.',
  },
  'arch-work-summary': {
    es: 'Resumen de la obra del cliente: nombre y dirección, una cifra enorme de avance junto a un alzado construido planta a planta hasta ese avance, las fases como lista escrita con la actual marcada, el equipo y lo que espera respuesta del cliente con enlaces.',
    ru: 'Обзор стройки клиента: название и адрес, огромная цифра прогресса рядом с фасадом, построенным этаж за этажом до этого прогресса, фазы текстовым списком с отметкой текущей, команда и то, что ждёт ответа клиента, со ссылками.',
  },
  'arch-budget': {
    es: 'El presupuesto de obra a la vista: totales, una fila por partida con una barra de lo pagado frente a su presupuesto, y los modificados; los pendientes se pueden aprobar o rechazar y los totales se actualizan en vivo (demo).',
    ru: 'Бюджет стройки как на ладони: итоги, строка на статью со шкалой оплаченного относительно бюджета и изменения; ожидающие можно утвердить или отклонить, итоги обновляются на лету (демо).',
  },
  'arch-decisions': {
    es: 'Decisiones que debe tomar el cliente (pavimento, color de carpintería…): cada tarjeta tiene su fecha límite y opciones pulsables que explican sus pros y contras con palabras y el coste extra; elegir y confirmar la bloquea (demo).',
    ru: 'Решения, которые должен принять клиент (покрытие пола, цвет столярки…): у каждой карточки срок и нажимаемые варианты с описанием плюсов и минусов словами и доплатой; выбор и подтверждение фиксируют его (демо).',
  },
  'arch-diary': {
    es: 'El diario de obra: una cronología vertical de entradas semanales, de más reciente a más antigua, cada una con fecha, fase, título y lo que se vio; un buscador filtra las entradas al escribir y un contador en vivo dice cuántas se muestran. `limit` muestra solo las últimas.',
    ru: 'Журнал стройки: вертикальная хронология еженедельных записей от новых к старым с датой, фазой, заголовком и увиденным; поиск фильтрует записи при вводе, живой счётчик показывает количество. `limit` показывает только последние.',
  },
  'arch-documents': {
    es: 'Documentos del proyecto como lista con filtro de estado (todos, por firmar, firmados); cada fila muestra nombre, tipo, fecha, tamaño y un estado en palabras; los pendientes se firman con una segunda confirmación explícita y cada fila tiene botón de descarga (demo).',
    ru: 'Документы проекта списком с фильтром по статусу (все, на подпись, подписанные); в строке название, вид, дата, размер и статус словами; ожидающие подписываются с явным вторым подтверждением, у каждой строки есть кнопка скачивания (демо).',
  },
  'arch-account-nav': {
    es: 'Navegación del área de cliente: logotipo y pestañas de texto en una fila de cabecera en escritorio y barra de pestañas fija abajo en móvil. Solo texto, sin JavaScript.',
    ru: 'Навигация кабинета клиента: логотип и текстовые вкладки в шапке на десктопе и закреплённая нижняя панель на телефонах. Только текст, без JavaScript.',
  },
  'arch-account-topbar': {
    es: 'Lado derecho de la cabecera de cliente: logotipo en móvil, fecha de hoy, cambio de tema, avisos y menú del cliente (popovers nativos).',
    ru: 'Правая часть шапки кабинета: логотип на телефоне, сегодняшняя дата, смена темы, уведомления и меню клиента (нативные popover).',
  },
  'arch-account-heading': {
    es: 'Encabezado de página del área de cliente con antetítulo, título condensado grande, descripción, enlace de vuelta y un hueco para acciones.',
    ru: 'Заголовок страницы кабинета клиента с надзаголовком, крупным узким названием, описанием, ссылкой назад и слотом для действий.',
  },
  'arch-sign-in': {
    es: 'Acceso a pantalla partida con un gran alzado generado y un testimonio, mostrar/ocultar contraseña, recordarme y acceso de demostración.',
    ru: 'Вход на двух панелях с большим сгенерированным фасадом и отзывом, показ пароля, «запомнить меня» и демо-ссылка.',
  },
  // ── Theater ("Telón") ────────────────────────
  'thea-hero': {
    es: 'Hero de teatro guiado por el scroll: dos telones de terciopelo cubren el escenario y se abren al hacer scroll, revelando el titular, tres carteles destacados en abanico y un foco que sigue al puntero. Sin JavaScript o con movimiento reducido el telón ya está abierto.',
    ru: 'Главный экран театра, управляемый прокруткой: два бархатных занавеса закрывают сцену и раздвигаются при скролле, открывая заголовок, три афиши веером и прожектор, следующий за курсором. Без JavaScript или при сниженной анимации занавес уже открыт.',
  },
  'thea-marquee': {
    es: 'Cinta de marquesina de teatro: los títulos de los espectáculos corren en una línea continua de grandes versales cursivas separadas por estrellas, en dos filas en sentidos opuestos; se pausa al pasar el ratón y se detiene con prefers-reduced-motion.',
    ru: 'Бегущая строка театральной афиши: названия спектаклей идут непрерывной линией крупного курсива, разделённого звёздами, в двух рядах в противоположных направлениях; пауза при наведении и остановка при prefers-reduced-motion.',
  },
  'thea-shows': {
    es: 'La cartelera como cuadrícula de tienda: búsqueda, filtro por género y orden (próxima función, precio, valoración) filtran y reordenan tarjetas con cartel generado; cada tarjeta muestra género, teatro, duración, próxima función y precio "desde".',
    ru: 'Афиша как сетка магазина: поиск, фильтр по жанру и сортировка (ближайший сеанс, цена, рейтинг) на лету фильтруют и переупорядочивают карточки со сгенерированными афишами; жанр, театр, длительность, ближайший сеанс и цена «от».',
  },
  'thea-show-detail': {
    es: 'Ficha del espectáculo y tienda de butacas en uno: selector de espectáculo (también con ?show=id), cartel, sinopsis, reparto y funciones; al elegir función se marcan las butacas ocupadas en el plano, se muestran precios por zona, se eligen hasta seis butacas (o "mejores butacas juntas") y se añaden al carrito con reserva de diez minutos.',
    ru: 'Страница спектакля и магазин мест в одном: выбор спектакля (также через ?show=id), афиша, описание, актёры и сеансы; выбор сеанса отмечает занятые места на плане зала, показывает цены зон, позволяет выбрать до шести мест (или «лучшие места рядом») и добавить в корзину с удержанием десять минут.',
  },
  'thea-cart': {
    es: 'Carrito y pago en uno: entradas por espectáculo y función con butacas y precios, una reserva de diez minutos que libera las butacas al llegar a cero, código promocional, totales en vivo y formulario de pago (nombre, email, método, condiciones) que confirma con un mensaje de demostración. El carrito vive en localStorage.',
    ru: 'Корзина и оплата в одном: билеты по спектаклям и сеансам с местами и ценами, удержание десять минут, освобождающее места по истечении, промокод, итоги на лету и форма оплаты (имя, email, способ, условия) с демо-подтверждением. Корзина хранится в localStorage.',
  },
  'thea-faq': {
    es: 'Preguntas frecuentes en acordeón nativo con una línea de contacto.',
    ru: 'Частые вопросы в виде нативного аккордеона со строкой контакта.',
  },
  'thea-footer': {
    es: 'Pie de página de tienda de teatro con llamada final a la acción, columnas de enlaces, boletín y un gran logotipo en contorno.',
    ru: 'Подвал театральной кассы с финальным призывом, колонками ссылок, рассылкой и огромным контурным логотипом.',
  },
  'thea-poster': {
    es: 'Cartel de espectáculo dibujado en SVG a partir de sus datos: cuatro estilos (telón, foco, máscara, escenario) construidos con una paleta de tres colores y una semilla, con el título en serif de display, el género y el teatro. Cada espectáculo tiene su propio cartel repetible. No necesita imágenes.',
    ru: 'Афиша спектакля в SVG по данным: четыре стиля (занавес, прожектор, маска, сцена) из палитры трёх цветов и зерна, с заголовком дисплейной антиквой, жанром и театром. У каждого спектакля своя повторяемая афиша. Картинки не нужны.',
  },
  'thea-seat-map': {
    es: 'Plano de sala de teatro con butacas reales y seleccionables: patio curvo, anfiteatro y cuatro palcos bajo un escenario. Cada butaca es una casilla nativa dentro de una etiqueta, así que funciona con teclado y lector de pantalla; el plano se desplaza en horizontal en móvil para mantener un tamaño táctil cómodo.',
    ru: 'План театрального зала с настоящими выбираемыми местами: изогнутый партер, амфитеатр и четыре ложи под сценой. Каждое место — нативный чекбокс в метке, работает с клавиатурой и скринридером; на телефоне план прокручивается горизонтально для удобного размера касания.',
  },
  'thea-tickets': {
    es: 'La cartera de entradas: cada entrada se dibuja como un billete clásico con talón perforado (espectáculo, fecha, teatro, apertura de sala, butaca) y un código generado; "mostrar código" lo abre a pantalla completa en un diálogo nativo para escanearlo en la puerta; "transferir" es una acción de demostración. Los códigos son patrones de demostración.',
    ru: 'Кошелёк билетов: каждый билет нарисован как классический билет с перфорированным корешком (спектакль, дата, театр, открытие зала, место) и сгенерированным кодом; «показать код» открывает его на весь экран в нативном диалоге для сканирования у входа; «передать» — демо-действие. Коды — демонстрационные узоры.',
  },
  'thea-account-summary': {
    es: 'Inicio del área de cliente: la próxima función como una fecha enorme con cuenta atrás en vivo, su título, butacas, teatro y apertura de sala junto a su cartel generado; las cifras de la clienta y dos sugerencias del género del último pedido.',
    ru: 'Главная кабинета клиента: ближайший спектакль с огромной датой и обратным отсчётом, название, места, театр и открытие зала рядом со сгенерированной афишей; цифры клиента и два предложения в жанре последнего заказа.',
  },
  'thea-orders': {
    es: 'Pedidos como acordeón nativo exclusivo: id, fecha, estado y total; el cuerpo lista espectáculo, función y butacas de cada línea y las acciones (cambiar de sesión o devolver, gratis hasta 48 horas antes; demo). Los pedidos pagados en el carrito de este navegador se añaden arriba.',
    ru: 'Заказы в эксклюзивном нативном аккордеоне: номер, дата, статус и сумма; внутри — спектакль, сеанс и места каждой строки и действия (сменить сеанс или вернуть, бесплатно за 48 часов; демо). Заказы, оплаченные в корзине этого браузера, добавляются сверху.',
  },
  'thea-account-nav': {
    es: 'Navegación del área de cliente: logotipo y pestañas de texto en una fila de cabecera en escritorio y barra de pestañas fija abajo en móvil. Solo texto, sin JavaScript.',
    ru: 'Навигация кабинета клиента: логотип и текстовые вкладки в шапке на десктопе и закреплённая нижняя панель на телефонах. Только текст, без JavaScript.',
  },
  'thea-account-topbar': {
    es: 'Lado derecho de la cabecera de cliente: logotipo en móvil, fecha de hoy, cambio de tema, avisos y menú de la clienta (popovers nativos).',
    ru: 'Правая часть шапки кабинета: логотип на телефоне, сегодняшняя дата, смена темы, уведомления и меню клиента (нативные popover).',
  },
  'thea-account-heading': {
    es: 'Encabezado de página del área de cliente con antetítulo, título serif cursivo grande, descripción, enlace de vuelta y un hueco para acciones.',
    ru: 'Заголовок страницы кабинета клиента с надзаголовком, крупным курсивным названием, описанием, ссылкой назад и слотом для действий.',
  },
  'thea-sign-in': {
    es: 'Acceso a pantalla partida con un gran cartel generado y un testimonio, mostrar/ocultar contraseña, recordarme y acceso de demostración.',
    ru: 'Вход на двух панелях с большой сгенерированной афишей и отзывом, показ пароля, «запомнить меня» и демо-ссылка.',
  },
  // ── Fishing ("Corcho") ────────────────────────
  'fish-hero': {
    es: 'Hero de tienda de pesca: un titular enorme sobre ondas CSS que se expanden despacio, dos botones, tres cifras de promesa y las categorías como una gran lista tipográfica de enlaces con el número de productos de cada una. Sin fotografía ni iconos.',
    ru: 'Главный экран рыболовного магазина: огромный заголовок на медленно расходящихся CSS-кругах, две кнопки, три цифры-обещания и категории как большой типографский список ссылок с числом товаров. Без фото и иконок.',
  },
  'fish-cast': {
    es: 'Una escena guiada por el scroll que funciona como un corto: un escenario fijo muestra un río al amanecer; al hacer scroll el cielo pasa de primera luz a pleno día, la caña se balancea, la línea vuela en arco y se dibuja sola, el corcho cae, se expanden las ondas y un pez pica. Cuatro leyendas se encienden por turnos.',
    ru: 'Сцена, управляемая прокруткой, как короткий фильм: закреплённая сцена показывает реку на рассвете; при скролле небо меняется от первого света до полного дня, удилище взмахивает, леска летит дугой и сама прорисовывается, поплавок падает, расходятся круги и рыба берёт наживку. По очереди загораются четыре подписи.',
  },
  'fish-shop': {
    es: 'El catálogo como cuadrícula de tienda con filtrado real: búsqueda, filtro por categoría, precio máximo, interruptor "solo con stock" y orden; las tarjetas dibujan su propia ilustración generada con marca, valoración, precio (precio anterior tachado en oferta), un botón de guardar y añadir rápido.',
    ru: 'Каталог как сетка магазина с настоящей фильтрацией: поиск, категория, максимальная цена, переключатель «только в наличии» и сортировка; карточки рисуют свою сгенерированную иллюстрацию с брендом, рейтингом, ценой (старая цена зачёркнута), кнопкой «сохранить» и быстрым добавлением.',
  },
  'fish-product': {
    es: 'La ficha de producto: un selector (también con ?p=id), ilustración generada, valoración y stock, selectores de opciones cuyos extras cambian el precio en vivo, un selector de cantidad, añadir al carrito y guardar, una tabla de especificaciones y las especies para las que sirve.',
    ru: 'Страница товара: выбор (также через ?p=id), сгенерированная иллюстрация, рейтинг и наличие, селекторы опций, доплаты которых меняют цену на лету, количество, добавить в корзину и сохранить, таблица характеристик и виды рыбы, для которых подходит.',
  },
  'fish-kit': {
    es: '"Monta tu equipo" por especies: elige el pez y mira cuándo pica mejor en un gráfico de barras de doce meses (marcando el mes actual), el tipo de agua, un consejo y el material recomendado como tarjetas marcables con un total del equipo en vivo y un botón que lo añade al carrito.',
    ru: '«Соберите снаряжение» по видам рыбы: выберите рыбу и посмотрите, когда она клюёт лучше всего, на диаграмме из двенадцати месяцев (с отметкой текущего), тип воды, совет и рекомендованное снаряжение карточками с флажками, итогом комплекта на лету и кнопкой добавления в корзину.',
  },
  'fish-cart': {
    es: 'Carrito y pago en uno: líneas con ilustración, opciones y selector de cantidad, una barra de progreso del envío gratis, un código promocional, totales en vivo y un formulario de pago que confirma el pedido con un mensaje de demostración. El carrito vive en localStorage.',
    ru: 'Корзина и оплата в одном: строки с иллюстрацией, опциями и счётчиком, полоса прогресса бесплатной доставки, промокод, итоги на лету и форма оформления с демо-подтверждением. Корзина хранится в localStorage.',
  },
  'fish-faq': {
    es: 'Preguntas frecuentes en acordeón nativo con una línea de contacto.',
    ru: 'Частые вопросы в виде нативного аккордеона со строкой контакта.',
  },
  'fish-footer': {
    es: 'Pie de página de tienda de pesca con llamada final a la acción, columnas de enlaces, boletín y un gran logotipo en contorno.',
    ru: 'Подвал рыболовного магазина с финальным призывом, колонками ссылок, рассылкой и огромным контурным логотипом.',
  },
  'fish-art': {
    es: 'Ilustración de producto dibujada en SVG a partir de los datos del artículo: una caña con empuñadura de corcho y anillas, un carrete con bobina y manivela, un señuelo (cuchara, shad o minnow según la semilla), una bobina de línea o una sacadera / cubo de cebo, coloreados con su paleta. No necesita imágenes.',
    ru: 'Иллюстрация товара в SVG по данным: удилище с пробковой ручкой и кольцами, катушка со шпулей и ручкой, приманка (колеблющаяся блесна, шэд или миннов по зерну), шпуля лески или подсак / ведро для наживки, раскрашенные по палитре. Картинки не нужны.',
  },
  'fish-account-summary': {
    es: 'Inicio del área de cliente: el pedido en camino con una cronología escrita de cuatro pasos y sus artículos dibujados como pequeñas ilustraciones, las cifras del cliente (puntos, pedidos, guardados) y "qué pica este mes", calculado con las épocas de cada especie.',
    ru: 'Главная кабинета клиента: заказ в пути с текстовой хронологией из четырёх шагов и товарами в виде мини-иллюстраций, цифры клиента (баллы, заказы, сохранённое) и «что клюёт в этом месяце» по сезонам видов.',
  },
  'fish-orders': {
    es: 'Pedidos como acordeón nativo exclusivo: id, fecha, estado y total; el cuerpo lista cada artículo con su ilustración, una cronología escrita, transportista y seguimiento, y las acciones (devolver en 30 días una vez entregado; demo). Los pedidos pagados en este navegador se añaden arriba.',
    ru: 'Заказы в эксклюзивном нативном аккордеоне: номер, дата, статус и сумма; внутри — каждый товар с иллюстрацией, текстовая хронология, перевозчик и трекинг, действия (возврат в течение 30 дней после доставки; демо). Заказы, оплаченные в этом браузере, добавляются сверху.',
  },
  'fish-wishlist': {
    es: 'La lista de deseos como tarjetas con ilustración, nombre, precio y stock; cada tarjeta se puede mover al carrito (o enlaza a su ficha si tiene opciones) o quitar, y un contador dice cuántos hay guardados. Se incluyen los guardados en la tienda.',
    ru: 'Список желаний карточками с иллюстрацией, названием, ценой и наличием; каждую можно переместить в корзину (или перейти на страницу, если есть опции) или удалить, счётчик показывает количество. Сохранённое в магазине учитывается.',
  },
  'fish-account-nav': {
    es: 'Navegación del área de cliente: logotipo y pestañas de texto en una fila de cabecera en escritorio y barra de pestañas fija abajo en móvil. Solo texto, sin JavaScript.',
    ru: 'Навигация кабинета клиента: логотип и текстовые вкладки в шапке на десктопе и закреплённая нижняя панель на телефонах. Только текст, без JavaScript.',
  },
  'fish-account-topbar': {
    es: 'Lado derecho de la cabecera de cliente: logotipo en móvil, fecha de hoy, cambio de tema, avisos y menú del cliente (popovers nativos).',
    ru: 'Правая часть шапки кабинета: логотип на телефоне, сегодняшняя дата, смена темы, уведомления и меню клиента (нативные popover).',
  },
  'fish-account-heading': {
    es: 'Encabezado de página del área de cliente con antetítulo, título grande, descripción, enlace de vuelta y un hueco para acciones.',
    ru: 'Заголовок страницы кабинета клиента с надзаголовком, крупным названием, описанием, ссылкой назад и слотом для действий.',
  },
  'fish-sign-in': {
    es: 'Acceso a pantalla partida con una gran ilustración de caña generada y un testimonio, mostrar/ocultar contraseña, recordarme y acceso de demostración.',
    ru: 'Вход на двух панелях с большой сгенерированной иллюстрацией удилища и отзывом, показ пароля, «запомнить меня» и демо-ссылка.',
  },
  // ── Motocross ("Barro") ────────────────────────
  'moto-hero': {
    es: 'Hero de tienda de motos de cross: un titular enorme condensado sobre rayas de velocidad diagonales (solo CSS), dos botones, tres cifras de promesa y las categorías como una gran lista tipográfica de enlaces con el número de productos de cada una. Sin fotografía ni iconos.',
    ru: 'Главный экран магазина кроссовых мотоциклов: огромный узкий заголовок на быстрых диагональных полосах скорости (чистый CSS), две кнопки, три цифры-обещания и категории как большой типографский список ссылок с числом товаров. Без фото и иконок.',
  },
  'moto-ride': {
    es: 'Una escena guiada por el scroll que funciona como un corto: un escenario fijo muestra una moto rodando por una pista de tierra al atardecer; al hacer scroll las montañas pasan a dos velocidades, las ruedas giran, llega una rampa y la moto salta, se inclina en el aire y aterriza con polvo. Cuatro leyendas se encienden por turnos.',
    ru: 'Сцена, управляемая прокруткой, как короткий фильм: закреплённая сцена показывает мотоцикл на грунтовой трассе на закате; при скролле горы проплывают с двумя скоростями, колёса вращаются, появляется трамплин, и мотоцикл прыгает, наклоняется в воздухе и приземляется в пыли. По очереди загораются четыре подписи.',
  },
  'moto-shop': {
    es: 'El catálogo como cuadrícula de tienda con filtrado real: búsqueda, filtro por categoría, precio máximo, interruptor "solo con stock" y orden; las tarjetas dibujan su propia ilustración generada con marca, valoración, precio (precio anterior tachado en oferta), un botón de guardar y añadir rápido.',
    ru: 'Каталог как сетка магазина с настоящей фильтрацией: поиск, категория, максимальная цена, переключатель «только в наличии» и сортировка; карточки рисуют свою сгенерированную иллюстрацию с брендом, рейтингом, ценой (старая цена зачёркнута), кнопкой «сохранить» и быстрым добавлением.',
  },
  'moto-product': {
    es: 'La ficha de producto: un selector (también con ?p=id), ilustración generada, valoración y stock, selectores de opciones (color, talla, pack de taller) cuyos extras cambian el precio en vivo, un selector de cantidad, añadir al carrito y guardar, una tabla de especificaciones y, en las motos, un enlace al comparador.',
    ru: 'Страница товара: выбор (также через ?p=id), сгенерированная иллюстрация, рейтинг и наличие, селекторы опций (цвет, размер, пакет мастерской), доплаты которых меняют цену на лету, количество, добавить в корзину и сохранить, таблица характеристик и для мотоциклов — ссылка на сравнение.',
  },
  'moto-compare': {
    es: 'Compara hasta tres motos lado a lado: marca las motos y aparece una tabla con una fila por cifra (cilindrada, potencia, peso, altura del asiento, recorrido de suspensión, tiempos) con barras horizontales a escala del mejor valor, la mejor cifra de cada fila marcada con palabras y un enlace a cada moto.',
    ru: 'Сравните до трёх мотоциклов бок о бок: отметьте модели — появится таблица со строкой на показатель (объём, мощность, масса, высота сиденья, ход подвески, тактность) с горизонтальными шкалами относительно лучшего значения, лучшее в строке отмечено словами, и ссылка на каждую модель.',
  },
  'moto-finance': {
    es: 'Simulador de financiación: elige una moto, una entrada (10–50 %) y un plazo (12–60 meses); la cuota se calcula con amortización francesa y la sección muestra el importe financiado, los intereses totales, el coste total y un gráfico de barras de capital frente a interés por año, más un formulario breve de solicitud.',
    ru: 'Симулятор финансирования: выберите мотоцикл, первый взнос (10–50 %) и срок (12–60 месяцев); платёж считается по аннуитетной схеме, секция показывает сумму кредита, проценты, полную стоимость и диаграмму основного долга и процентов по годам, плюс короткую форму заявки.',
  },
  'moto-size-guide': {
    es: 'Guía de tallas de equipación: tres deslizadores de altura, pecho y cintura recomiendan una talla, resaltan su fila en una tabla de tallas real y explican con palabras lo cerca que está cada medida.',
    ru: 'Таблица размеров экипировки: три ползунка — рост, грудь и талия — рекомендуют размер, подсвечивают его строку в настоящей таблице и словами объясняют, насколько близка каждая мерка.',
  },
  'moto-cart': {
    es: 'Carrito y pago en uno: líneas con ilustración, opciones y selector de cantidad, una barra de progreso del envío gratis, un código promocional, totales en vivo y un formulario de pago que confirma el pedido con un mensaje de demostración. El carrito vive en localStorage.',
    ru: 'Корзина и оплата в одном: строки с иллюстрацией, опциями и счётчиком, полоса прогресса бесплатной доставки, промокод, итоги на лету и форма оформления с демо-подтверждением. Корзина хранится в localStorage.',
  },
  'moto-faq': {
    es: 'Preguntas frecuentes en acordeón nativo con una línea de contacto.',
    ru: 'Частые вопросы в виде нативного аккордеона со строкой контакта.',
  },
  'moto-footer': {
    es: 'Pie de página de tienda de motos con llamada final a la acción, columnas de enlaces, boletín y un gran logotipo en contorno.',
    ru: 'Подвал магазина мотоциклов с финальным призывом, колонками ссылок, рассылкой и огромным контурным логотипом.',
  },
  'moto-art': {
    es: 'Ilustración de producto dibujada en SVG a partir de los datos del artículo: una moto de cross de perfil (ruedas de tacos con radios, chasis, horquilla, depósito, placa de número, escape), un casco, una bota, un guante, una camiseta o un recambio, coloreados con su paleta y con el número de su semilla. No necesita imágenes.',
    ru: 'Иллюстрация товара в SVG по данным: кроссовый мотоцикл сбоку (колёса с шипами и спицами, рама, вилка, бак, номерная табличка, глушитель), шлем, ботинок, перчатка, джерси или запчасть, раскрашенные по палитре с номером из зерна. Картинки не нужны.',
  },
  'moto-account-summary': {
    es: 'Inicio del área de cliente: el pedido en camino con una cronología escrita de cuatro pasos y sus artículos dibujados como pequeñas ilustraciones, las cifras del piloto y "tu garaje": para cada moto, las horas de motor y cada tarea de mantenimiento como una barra de horas desde el último servicio frente a su intervalo, con un estado en palabras; un botón anota dos horas y las barras se mueven.',
    ru: 'Главная кабинета клиента: заказ в пути с текстовой хронологией из четырёх шагов и товарами в виде мини-иллюстраций, цифры гонщика и «ваш гараж»: для каждого мотоцикла моточасы и каждая работа по обслуживанию в виде шкалы часов с последнего ТО относительно интервала, со статусом словами; кнопка добавляет два часа, шкалы двигаются.',
  },
  'moto-orders': {
    es: 'Pedidos como acordeón nativo exclusivo: id, fecha, estado y total; el cuerpo lista cada artículo con su ilustración, una cronología escrita, transportista y seguimiento, y las acciones (devolver en 30 días una vez entregado; demo). Los pedidos pagados en este navegador se añaden arriba.',
    ru: 'Заказы в эксклюзивном нативном аккордеоне: номер, дата, статус и сумма; внутри — каждый товар с иллюстрацией, текстовая хронология, перевозчик и трекинг, действия (возврат в течение 30 дней после доставки; демо). Заказы, оплаченные в этом браузере, добавляются сверху.',
  },
  'moto-wishlist': {
    es: 'La lista de deseos como tarjetas con ilustración, nombre, precio y stock; cada tarjeta se puede mover al carrito (o enlaza a su ficha si tiene opciones) o quitar, y un contador dice cuántos hay guardados. Se incluyen los guardados en la tienda.',
    ru: 'Список желаний карточками с иллюстрацией, названием, ценой и наличием; каждую можно переместить в корзину (или перейти на страницу, если есть опции) или удалить, счётчик показывает количество. Сохранённое в магазине учитывается.',
  },
  'moto-account-nav': {
    es: 'Navegación del área de cliente: logotipo y pestañas de texto en una fila de cabecera en escritorio y barra de pestañas fija abajo en móvil. Solo texto, sin JavaScript.',
    ru: 'Навигация кабинета клиента: логотип и текстовые вкладки в шапке на десктопе и закреплённая нижняя панель на телефонах. Только текст, без JavaScript.',
  },
  'moto-account-topbar': {
    es: 'Lado derecho de la cabecera de cliente: logotipo en móvil, fecha de hoy, cambio de tema, avisos y menú del cliente (popovers nativos).',
    ru: 'Правая часть шапки кабинета: логотип на телефоне, сегодняшняя дата, смена темы, уведомления и меню клиента (нативные popover).',
  },
  'moto-account-heading': {
    es: 'Encabezado de página del área de cliente con antetítulo, título grande, descripción, enlace de vuelta y un hueco para acciones.',
    ru: 'Заголовок страницы кабинета клиента с надзаголовком, крупным названием, описанием, ссылкой назад и слотом для действий.',
  },
  'moto-sign-in': {
    es: 'Acceso a pantalla partida con una gran moto generada y un testimonio de piloto, mostrar/ocultar contraseña, recordarme y acceso de demostración.',
    ru: 'Вход на двух панелях с большим сгенерированным мотоциклом и отзывом гонщика, показ пароля, «запомнить меня» и демо-ссылка.',
  },
  // ── AI-agents workspace ("Nexo") ────────────────────────
  'agt-chat': {
    es: 'Chat general para un espacio de agentes de IA (solo UI): lista de conversaciones, registro de mensajes con bloques de herramientas que se abren, un compositor con selector de agente y un inspector con el modelo, las herramientas y las instrucciones del agente elegido. Al enviar, una demo emite una respuesta de ejemplo palabra a palabra, con botón de detener.',
    ru: 'Общий чат для рабочего пространства ИИ-агентов (только UI): список бесед, журнал сообщений с раскрываемыми блоками инструментов, поле ввода с выбором агента и панель с моделью, инструментами и инструкциями выбранного агента. Отправка запускает демо с потоковой выдачей готового ответа по словам и кнопкой «Остановить».',
  },
  'agt-agents': {
    es: 'Gestión de agentes (solo UI): una lista filtrable con estado, modelo, herramientas y tasa de éxito, pausar/activar y un diálogo nativo para crear o editar un agente con nombre, utilidad, modelo, instrucciones, un deslizador de creatividad y casillas de herramientas.',
    ru: 'Управление агентами (только UI): фильтруемый список со статусом, моделью, инструментами и долей успеха, пауза/активация и нативный диалог создания или правки агента: имя, назначение, модель, инструкции, ползунок креативности и флажки инструментов.',
  },
  'agt-users': {
    es: 'Gestión de usuarios (solo UI): una tabla de miembros con búsqueda que en móvil pasa a tarjetas apiladas, selector de rol por miembro, suspender/reactivar y quitar con confirmación, un diálogo de invitación y la matriz de permisos por rol escrita como una tabla real.',
    ru: 'Управление пользователями (только UI): таблица участников с поиском, на телефонах превращается в карточки; выбор роли, приостановка/возобновление и удаление с подтверждением, диалог приглашения и матрица прав по ролям как настоящая таблица.',
  },
  'agt-integrations': {
    es: 'De dónde saca el espacio sus APIs (solo UI): tarjetas de servicios para conectar o desconectar, una tabla de claves de API con valores enmascarados, rotar (con revelado único) y revocar con confirmación, un diálogo para añadir clave con mostrar/ocultar, webhooks con acción de enviar prueba y un ejemplo de petición copiable.',
    ru: 'Откуда пространство берёт API (только UI): карточки сервисов для подключения и отключения, таблица API-ключей с маской, ротация (единовременный показ) и отзыв с подтверждением, диалог добавления ключа с показом/скрытием, вебхуки с отправкой теста и копируемый пример запроса.',
  },
  'agt-usage': {
    es: 'Consumo y límites (solo UI): medidores de tokens y gasto, un gráfico de barras diario conmutable entre 7 y 30 días con su tabla equivalente, el reparto por agente y ajustes de límite de gasto (deslizador de presupuesto e interruptores) que actualizan los medidores.',
    ru: 'Расход и лимиты (только UI): шкалы токенов и затрат, дневная диаграмма с переключением 7/30 дней и таблицей-аналогом, доля расхода по агентам и настройки лимита (ползунок бюджета и переключатели), обновляющие шкалы.',
  },
  'agt-sidebar': {
    es: 'Navegación del espacio de agentes de IA: nombre del espacio, las áreas como lista de texto con la actual marcada y un medidor de plan/consumo; barra de pestañas inferior en móvil.',
    ru: 'Навигация рабочего пространства ИИ-агентов: название, разделы текстовым списком с отмеченным текущим и шкалой тарифа/расхода; на телефонах — нижняя панель вкладок.',
  },
  'agt-topbar': {
    es: 'Barra superior del espacio de agentes de IA: título de sección, estado del sistema, cambio de tema, avisos y menú de usuario (popovers nativos).',
    ru: 'Верхняя панель пространства ИИ-агентов: название раздела, статус системы, смена темы, уведомления и меню пользователя (нативные popover).',
  },
  'agt-heading': {
    es: 'Encabezado de página del espacio de agentes de IA con antetítulo, título grande, descripción y un hueco para acciones.',
    ru: 'Заголовок страницы пространства ИИ-агентов с надзаголовком, крупным названием, описанием и слотом для действий.',
  },
  'agt-sign-in': {
    es: 'Acceso a pantalla partida para el espacio de agentes de IA: una conversación de ejemplo dibujada a un lado y el formulario con botón de SSO, mostrar/ocultar contraseña y acceso de demostración al otro.',
    ru: 'Вход на двух панелях для пространства ИИ-агентов: нарисованная демо-беседа и форма с кнопкой SSO, показом пароля и демо-ссылкой.',
  },
  // ── Custom bicycle workshop ("Biela") ────────────────────────
  'biela-bike': {
    es: 'Una bicicleta dibujada en SVG a partir de una geometría real (distancia entre ejes, vainas, ángulos del sillín y la dirección) para gravel, ruta, ciudad y pista. El color del cuadro es una variable CSS, el grosor de los tubos sigue el material, se activan guardabarros, portabultos, luz con dinamo y piezas de cuero, y las ruedas pueden girar con el scroll.',
    ru: 'Велосипед, нарисованный в SVG по настоящей геометрии (колёсная база, перья, углы подседельной и рулевой трубы) для гревела, шоссе, города и трека. Цвет рамы — CSS-переменная, толщина труб зависит от материала, включаются крылья, багажник, динамо-фара и кожаные детали, а колёса могут вращаться при прокрутке.',
  },
  'biela-configurator': {
    es: 'Configurador en vivo de una bici a medida (solo UI): tipo, material del cuadro, transmisión (filtrada por tipo), ruedas, color, extras y talla mientras se actualiza el dibujo. El precio y el plazo se recalculan en una región en vivo, un diálogo nativo reserva plaza con un código de demostración y la bici se comparte por la URL.',
    ru: 'Конфигуратор велосипеда на заказ в реальном времени (только UI): тип, материал рамы, трансмиссия (по типу), колёса, цвет, опции и размер — рисунок обновляется сразу. Цена и срок пересчитываются в live-области, нативный диалог бронирует место с демо-кодом, а сборку можно передать ссылкой.',
  },
  'biela-builds': {
    es: 'Galería de bicis a medida ya construidas (solo UI): cada tarjeta muestra el dibujo, para quién se hizo, la ficha como lista de definiciones, el precio y un enlace que abre el configurador con esa bici como punto de partida; filtro por tipo y orden por precio o fecha.',
    ru: 'Галерея готовых велосипедов на заказ (только UI): карточка с рисунком, для кого сделан, спецификацией списком определений, ценой и ссылкой, открывающей конфигуратор с этой сборкой; фильтр по типу и сортировка по цене или дате.',
  },
  'biela-fit': {
    es: 'Calculadora de talla y ajuste (solo UI): a partir de la altura, la entrepierna, la flexibilidad y el tipo de bici estima la talla del cuadro, la altura del sillín, la potencia, el ancho del manillar, las bielas y la caída, con deslizadores emparejados con campos numéricos, validación y un enlace al configurador con la talla ya puesta.',
    ru: 'Калькулятор размера и посадки (только UI): по росту, длине ноги, гибкости и типу велосипеда оценивает размер рамы, высоту седла, вынос, ширину руля, шатуны и разницу высот; ползунки в паре с числовыми полями, проверка значений и ссылка в конфигуратор с готовым размером.',
  },
  'biela-slots': {
    es: 'Cola de construcción del taller (solo UI): una tarjeta por mes con las plazas ocupadas dibujadas como cuadrados y escritas con palabras; al elegir un mes se ve su nota y un enlace al configurador o, si está completo, un pequeño formulario de lista de espera.',
    ru: 'Очередь сборки мастерской (только UI): карточка на каждый месяц с занятыми местами в виде квадратов и словами; выбор месяца показывает заметку и ссылку в конфигуратор или, если мест нет, форму листа ожидания.',
  },
  'biela-visit': {
    es: 'Reserva de visita al taller (solo UI): los próximos días abiertos (de martes a sábado) generados en el navegador, horas con algunas ya ocupadas y solo mañanas los sábados, el motivo de la visita, validación y una confirmación que se anuncia y recibe el foco.',
    ru: 'Запись в мастерскую (только UI): ближайшие рабочие дни (со вторника по субботу) строятся в браузере, время с занятыми слотами и только утро по субботам, причина визита, проверка полей и подтверждение, которое озвучивается и получает фокус.',
  },
  'biela-hero': {
    es: 'Hero de portada para un taller de bicis a medida: un titular grande, dos llamadas a la acción, tres datos y una tarjeta tipo plano con una bici dibujada grande cuyas ruedas giran con el scroll y que se puede repintar eligiendo un color.',
    ru: 'Главный экран мастерской велосипедов на заказ: крупный заголовок, две кнопки, три факта и карточка в духе чертежа с большим рисунком велосипеда, колёса которого крутятся при прокрутке, а цвет можно менять.',
  },
  'biela-process': {
    es: 'Cómo se hace una bici, paso a paso: una lista numerada donde cada etapa se abre para mostrar qué pasa en el taller y cuántas semanas lleva, con una sola etapa abierta a la vez (details exclusivo nativo).',
    ru: 'Как делается велосипед шаг за шагом: нумерованный список, где каждый этап раскрывается и показывает, что происходит в мастерской и сколько недель это занимает; открыт только один этап (нативный эксклюзивный details).',
  },
  'biela-materials': {
    es: 'Comparación de los materiales del cuadro como una tabla real: tacto, peso del cuadro, vida útil, reparación, suplemento y plazo; en móvil cada fila pasa a una tarjeta con etiquetas que conserva el nombre de cada columna.',
    ru: 'Сравнение материалов рамы настоящей таблицей: ощущение, вес рамы, срок службы, ремонтопригодность, доплата и срок; на телефонах каждая строка становится карточкой с подписями, сохраняющей названия столбцов.',
  },
  'biela-header': {
    es: 'Cabecera fija para un taller de bicis: nombre, navegación principal que en móvil pasa a un menú con popover nativo, cambio de tema y un botón de llamada a la acción.',
    ru: 'Закреплённая шапка мастерской велосипедов: название, основная навигация, на телефонах превращающаяся в меню на нативном popover, смена темы и кнопка действия.',
  },
  'biela-footer': {
    es: 'Pie de página para un taller de bicis: dirección y contacto, horario con una línea en vivo de «abierto ahora / cerrado» calculada en el navegador, algunos enlaces y una frase de cierre.',
    ru: 'Подвал мастерской велосипедов: адрес и контакты, часы работы со строкой «открыто сейчас / закрыто», вычисляемой в браузере, несколько ссылок и завершающая фраза.',
  },
  // ── Tech Event & Conference ("Pulse") ───────────────────────
  'pulse-header': {
    es: 'Cabecera fija para conferencias tech con logo luminoso, navegación de 5 páginas con badge de ruta activa, cambio de tema claro/oscuro y menú móvil accesible.',
    ru: 'Закреплённая шапка технологической конференции: светящийся логотип, 5 страниц с бейджем активного маршрута, смена темы и мобильное меню.',
  },
  'pulse-footer': {
    es: 'Pie de página de congreso tecnológico con columnas temáticas de enlaces, formulario de suscripción a novedades con toast de confirmación, redes sociales y código de conducta.',
    ru: 'Подвал технологической конференции: колонки тематических ссылок, форма подписки с тостом подтверждения, соцсети и кодекс поведения.',
  },
  'pulse-hero': {
    es: 'Hero para cumbre tecnológica con cuenta atrás en vivo hacia el evento, estadísticas de asistentes y ponentes, y botones de llamada a la acción para comprar entradas o ver el programa.',
    ru: 'Главный экран технологического саммита: живой таймер обратного отсчёта, статистика участников и спикеров, кнопки покупки билетов и расписания.',
  },
  'pulse-tracks': {
    es: 'Cuadrícula de los 4 ejes temáticos de la conferencia (IA y Agentes, Cloud y Plataformas, DevEx y Web, Ciberseguridad) con iconos SVG y temas clave.',
    ru: 'Сетка 4 тематических треков конференции (AI & Agents, Cloud & Platforms, DevEx & Web, Ciberseguridad) с SVG-иконками и ключевыми темами.',
  },
  'pulse-speakers': {
    es: 'Directorio interactivo de ponentes y keynotes con filtro instantáneo por track temático, badges de sesión magistral y avatares generados.',
    ru: 'Интерактивный каталог спикеров и ключевых докладчиков с мгновенным фильтром по трекам, бейджами keynote и аватарами.',
  },
  'pulse-schedule': {
    es: 'Programa interactivo de 3 días con selector de fecha, filtro por track, buscador de ponencias en tiempo real y agenda personal persistida en localStorage.',
    ru: 'Интерактивная 3-дневная программа: переключатель дней, фильтр по трекам, поиск докладов в реальном времени и личное расписание в localStorage.',
  },
  'pulse-tickets': {
    es: 'Pase de entradas con selector de unidades, selector de pase (Virtual, Full Pass, VIP), validación de cupón de descuento, desglose de impuestos y modal de reserva accesible.',
    ru: 'Покупка билетов: выбор количества и категорий (Virtual, Full Pass, VIP), промокод со скидкой, расчёт налогов и доступное модальное окно оформления.',
  },
  'pulse-venue': {
    es: 'Plano interactivo SVG del palacio de congresos con selección visual de escenarios y salas, junto a información de transporte, metro y hoteles con descuento.',
    ru: 'Интерактивная SVG-схема выставочного комплекса с выбором залов и сцен, а также маршрутами транспорта, метро и отелями со скидкой.',
  },
  'pulse-sponsors': {
    es: 'Muro de patrocinadores por categorías (Platinum, Gold, Silver, Comunidades colaboradoras) y llamada a la acción para empresas interesadas en patrocinar.',
    ru: 'Стена партнёров и спонсоров по уровням (Platinum, Gold, Silver, сообщества) с кнопкой для заявок на спонсорство.',
  },
  // ── University & Higher Education ("Veritas") ────────────────
  'univ-header': {
    es: 'Cabecera institucional universitaria con escudo oficial, barra de utilidades con próxima jornada de puertas abiertas, navegación de 5 páginas con badge de ruta activa, cambio de tema y menú móvil.',
    ru: 'Институциональная шапка университета: официальный герб, верхняя информационная строка с датой дня открытых дверей, 5 страниц с активным маршрутом, смена темы и мобильное меню.',
  },
  'univ-footer': {
    es: 'Pie de página universitario con sellos de acreditación oficial (ANECA, EQUIS, ABET), directorio de facultades, boletín académico, enlaces legales y de transparencia.',
    ru: 'Университетский подвал: знаки официальной аккредитации (ANECA, EQUIS, ABET), каталог факультетов, академический бюллетень, юридическая информация и портал прозрачности.',
  },
  'univ-hero': {
    es: 'Hero universitario de prestigio: distintivo Forbes #1 en empleabilidad, tipografía clásica, buscador interactivo de titulaciones por nivel y facultad, botones de acción y estadísticas del campus.',
    ru: 'Главный экран университета: бейдж Forbes #1 по трудоустройству, классическая типографика, интерактивный поиск направлений по уровню и факультету, кнопки действий и показатели кампуса.',
  },
  'univ-programs': {
    es: 'Catálogo de titulaciones oficiales con pestañas por nivel (Grados, Másters, Doctorado, Executive), chips de filtrado por facultad, buscador en tiempo real y fichas con créditos ECTS y salidas profesionales.',
    ru: 'Каталог официальных направлений: вкладки уровней (бакалавриат, магистратура, аспирантура, executive), фильтр по факультетам, живой поиск и карточки с кредитами ECTS и профессиями.',
  },
  'univ-admissions': {
    es: 'Ruta de admisión universitaria en 4 pasos con requisitos clave, junto a una tabla con el calendario oficial de convocatorias ordinarias y extraordinarias.',
    ru: 'План поступления в университет в 4 шага с требованиями к кандидатам, а также таблица официального календаря приёмных волн.',
  },
  'univ-calculator': {
    es: 'Calculadora interactiva de matrícula y becas al mérito académico con cálculo de cuotas en 10 mensualidades, extras de colegio mayor y polideportivo, y modal de solicitud.',
    ru: 'Интерактивный калькулятор стоимости обучения и академических стипендий: расчёт рассрочки на 10 месяцев, общежитие, спорткомплекс и модальная заявка.',
  },
  'univ-research': {
    es: 'Escaparate de institutos de investigación punteros (IA, Biomedicina, Transición Energética) con métricas de financiación de 54M €, publicaciones Nature/IEEE y banner de transferencia tecnológica a empresas.',
    ru: 'Витрина институтов передовых исследований (ИИ, биомедицина, чистая энергия) с грантами на 54M €, статьями Nature/IEEE и блоком трансфера технологий для бизнеса.',
  },
  'univ-campus': {
    es: 'Instalaciones y vida universitaria: biblioteca 24 horas, FabLab de prototipado, colegio mayor y polideportivo olímpico, más directorio de clubes estudiantiles y convenios internacionales Erasmus+.',
    ru: 'Инфраструктура и студенческая жизнь: круглосуточная библиотека, FabLab, университетское общежитие и спорткомплекс, а также клубы и международный обмен Erasmus+.',
  },
  'univ-open-day': {
    es: 'Módulo de jornadas de puertas abiertas con tarjetas de sesión presencial y online streaming, formulario interactivo de inscripción con selector de acompañantes y modal con código QR de acceso.',
    ru: 'Блок дней открытых дверей: карточки очных и онлайн-сессий, интерактивная форма регистрации с выбором гостей и модальное окно с QR-пропуском на кампус.',
  },

  // ── Shared account shells & base components ─────────────────
  'combobox': {
    es: "Selector con búsqueda según el patrón ARIA combobox: escribe para filtrar, flechas para moverte y Enter para elegir.",
    ru: "Выпадающий список с поиском по шаблону ARIA combobox: ввод для фильтрации, стрелки и Enter для выбора.",
  },
  'glass-checkbox': {
    es: "Casilla de verificación nativa para interfaces oscuras con descripción, estado indeterminado, variantes y tamaños.",
    ru: "Нативный чекбокс для тёмных интерфейсов с описанием, неопределённым состоянием, вариантами и размерами.",
  },
  'date-input': {
    es: "Campo de fecha sobre el selector nativo con etiqueta, ayuda, estado de error, variantes y tamaños.",
    ru: "Поле даты на нативном выборе даты с подписью, подсказкой, ошибкой, вариантами и размерами.",
  },
  'sortable-table': {
    es: "Tabla de datos con columnas ordenables al hacer clic, anunciadas con aria-sort y región de scroll enfocable en pantallas pequeñas.",
    ru: "Таблица данных с сортировкой по клику, aria-sort и прокручиваемой областью с фокусом на маленьких экранах.",
  },
  'account-sign-in': {
    es: "Acceso dividido compartido para las áreas de cliente de las plantillas: panel con ilustración y cita junto a un formulario.",
    ru: "Общий разделённый экран входа для клиентских зон шаблонов: панель с иллюстрацией и цитатой рядом с формой.",
  },
  'account-nav': {
    es: "Navegación compartida del área de cliente: pestañas de texto en escritorio y barra inferior fija en móvil.",
    ru: "Общая навигация клиентской зоны: текстовые вкладки на десктопе и нижняя панель на телефонах.",
  },
  'account-topbar': {
    es: "Acciones compartidas de la cabecera del área de cliente: fecha, tema, avisos y menú de usuario en popovers nativos.",
    ru: "Общие действия шапки клиентской зоны: дата, тема, уведомления и меню пользователя в нативных поповерах.",
  },
  'account-heading': {
    es: "Cabecera de página compartida del área de cliente: sobretítulo, título, descripción, enlace de vuelta y acciones.",
    ru: "Общий заголовок страницы клиентской зоны: надзаголовок, заголовок, описание, ссылка назад и действия.",
  },

  // ── Sliders & Carousels (v0.9.0) ─────────────────────────────
  'hero-slider': {
    es: "Héroe a ancho completo con fundido entre imágenes, pies de foto, puntos, gesto de deslizar y autoplay pausable.",
    ru: "Полноэкранный hero с плавной сменой кадров, подписями, точками, свайпом и автопрокруткой с паузой.",
  },
  'fade-carousel': {
    es: "Carrusel de fotos compacto con fundido, etiqueta con pie de foto y contador 01 / 04.",
    ru: "Компактная фотокарусель с плавной сменой, подписью и счётчиком 01 / 04.",
  },
  'thumbnail-gallery-slider': {
    es: "Foto principal con tira de miniaturas clicables debajo, al lado o sobre la imagen.",
    ru: "Главное фото с полосой кликабельных миниатюр снизу, сбоку или поверх изображения.",
  },
  'ken-burns-slider': {
    es: "Presentación cinematográfica con zoom y paneo lentos, barras de progreso tipo stories y botón de pausa.",
    ru: "Кинематографичный слайд-шоу с медленным зумом и панорамой, полосами прогресса как в stories и кнопкой паузы.",
  },
  'coverflow-carousel': {
    es: "Carrusel coverflow 3D: la tarjeta frontal te mira y las vecinas giran en perspectiva.",
    ru: "3D-карусель coverflow: передняя карточка смотрит на вас, соседние поворачиваются в перспективе.",
  },
  'stacked-cards-slider': {
    es: "Baraja de tarjetas de fotos apiladas: Siguiente manda la de arriba al fondo, con disposiciones en abanico, pila e inclinada.",
    ru: "Колода стопкой фотокарточек: «Далее» отправляет верхнюю в конец; раскладки веер, стопка и наклон.",
  },
  'filmstrip-carousel': {
    es: "Tira de película de 35 mm con fotogramas, perforaciones, numeración y desplazamiento con imán.",
    ru: "Киноплёнка 35 мм с кадрами, перфорацией, номерами кадров и прокруткой с привязкой.",
  },
  'split-slider': {
    es: "Slider de dos columnas con foto y texto que se deslizan a la vez; paginador numerado y botón siguiente.",
    ru: "Слайдер в две колонки: фото и текст сменяются синхронно; нумерованный пейджер и кнопка «Далее».",
  },
  'vertical-slider': {
    es: "Slider vertical con scroll-snap y un carril lateral de puntos, números o líneas.",
    ru: "Вертикальный слайдер со scroll-snap и боковой рейкой из точек, цифр или линий.",
  },
  'fullscreen-slider': {
    es: "Slider a altura de ventana con títulos enormes, número de diapositiva y línea de progreso; desliza, funde o hace zoom.",
    ru: "Слайдер на высоту окна с огромными заголовками, номером слайда и линией прогресса; сдвиг, затухание или зум.",
  },
  'polaroid-carousel': {
    es: "Fila de copias instantáneas inclinadas con pies manuscritos que se enderezan al pasar el ratón.",
    ru: "Ряд наклонённых моментальных снимков с рукописными подписями, которые выравниваются при наведении.",
  },
  'parallax-slider': {
    es: "Slider horizontal de tarjetas donde cada foto se mueve más lento que su tarjeta para dar profundidad.",
    ru: "Горизонтальный слайдер карточек, где каждое фото движется медленнее карточки — эффект глубины.",
  },
  'before-after-slider': {
    es: "Comparador de imágenes arrastrable sobre un input range nativo (accesible con teclado).",
    ru: "Сравнение изображений перетаскиванием на нативном input range (управление с клавиатуры).",
  },
  'lightbox-carousel': {
    es: "Cuadrícula de fotos que abre un carrusel a pantalla completa en un diálogo nativo, con teclas, gesto y pies de foto.",
    ru: "Сетка фото, открывающая полноэкранную карусель в нативном диалоге: клавиши, свайп и подписи.",
  },
  'peek-carousel': {
    es: "Carrusel en modo centro: la diapositiva activa queda en medio y las vecinas asoman atenuadas, desenfocadas o reducidas.",
    ru: "Карусель с центральным слайдом: активный по центру, соседние выглядывают приглушёнными, размытыми или уменьшенными.",
  },
  'infinite-marquee-gallery': {
    es: "Marquesina infinita de fotos en una a tres filas que corren en sentidos opuestos, con botón de pausa.",
    ru: "Бесконечная лента фото в одну–три строки, идущих в противоположные стороны, с кнопкой паузы.",
  },
  'masonry-carousel': {
    es: "Tablero masonry horizontal: columnas de fotos con alturas alternas que se desplazan hacia el lado.",
    ru: "Горизонтальная masonry-доска: колонки фото разной высоты, прокручиваемые вбок.",
  },
  'post-carousel': {
    es: "Carril de tarjetas de entradas con portada, categoría, extracto, autor y tiempo de lectura; en tarjeta, superpuesto o minimal.",
    ru: "Лента карточек статей с обложкой, категорией, анонсом, автором и временем чтения; карточка, оверлей или минимализм.",
  },
  'featured-post-slider': {
    es: "Artículo destacado grande y una lista de titulares (tablist) que lo cambia, con autoplay y barras de progreso opcionales.",
    ru: "Крупная главная статья и список заголовков (tablist), который её меняет; автопрокрутка и полосы прогресса по желанию.",
  },
  'news-ticker': {
    es: "Barra de última hora con insignia en vivo y titulares que se desplazan, giran uno a uno o se quedan fijos; pausable.",
    ru: "Лента срочных новостей с «живым» бейджем и заголовками, которые бегут, переворачиваются по одному или стоят на месте; с паузой.",
  },
  'story-carousel': {
    es: "Anillos de historias estilo Instagram que abren un visor a pantalla completa con progreso segmentado, zonas táctiles y pausa.",
    ru: "Кольца историй как в Instagram, открывающие полноэкранный просмотр с сегментным прогрессом, зонами касания и паузой.",
  },
  'category-post-rail': {
    es: "Carril de entradas con chips de filtro por categoría (píldoras, subrayado o segmentado) y contador de resultados en vivo.",
    ru: "Лента статей с чипами-фильтрами по категориям (таблетки, подчёркивание или сегменты) и живым счётчиком результатов.",
  },
  'magazine-slider': {
    es: "Slider de portadas editoriales con titular serif cursivo gigante, número de edición y foto enmarcada.",
    ru: "Редакционный слайдер обложек с огромным курсивным засечным заголовком, номером выпуска и фото в рамке.",
  },
  'timeline-carousel': {
    es: "Línea de tiempo horizontal con marcadores de año (tablist) y un panel con foto para cada hito.",
    ru: "Горизонтальная лента времени с метками годов (tablist) и панелью с фото для каждого события.",
  },
  'quote-slider': {
    es: "Un testimonio grande a la vez con botones de avatar para cambiar de persona; centrado, a la izquierda o en tarjeta.",
    ru: "Один крупный отзыв за раз и кнопки-аватары для смены автора; по центру, слева или карточкой.",
  },
  'video-card-carousel': {
    es: "Carril de miniaturas de vídeo con icono de reproducción, insignia de duración y canal; reproductor integrado opcional en un diálogo nativo.",
    ru: "Лента превью видео со значком воспроизведения, длительностью и каналом; встроенный плеер в нативном диалоге по желанию.",
  },
  'product-carousel': {
    es: "Carril de productos con insignia, valoración, precio rebajado y botón de añadir al carrito que emite product-carousel:add.",
    ru: "Лента товаров с бейджем, рейтингом, ценой со скидкой и кнопкой «В корзину», вызывающей product-carousel:add.",
  },
  'logo-carousel': {
    es: "Banda «Confían en nosotros» con logos de socios: marquesina infinita, cuadrícula estática o desvanecida; wordmarks o tus imágenes.",
    ru: "Лента «Нам доверяют» с логотипами партнёров: бесконечная строка, статичная сетка или плавное затухание; текстовые знаки или ваши изображения.",
  },
  'team-carousel': {
    es: "Carril de miembros del equipo con foto, cargo, bio que sube al pasar el ratón o enfocar, y enlaces sociales.",
    ru: "Лента участников команды с фото, должностью, био, выезжающей при наведении или фокусе, и ссылками на соцсети.",
  },
  'event-carousel': {
    es: "Carril de próximos eventos con bloque de fecha, lugar, precio y estado agotado; fechas localizables.",
    ru: "Лента ближайших событий с блоком даты, местом, ценой и статусом «распродано»; даты с локализацией.",
  },
  'onboarding-slider': {
    es: "Pasos de bienvenida de una app con puntos, Omitir, Atrás y Empezar; emite onboarding:finish.",
    ru: "Шаги онбординга приложения с точками, «Пропустить», «Назад» и «Начать»; вызывает onboarding:finish.",
  },
  'range-slider': {
    es: "Control de rango con pista rellena, burbuja de valor flotante, marcas y prefijo/sufijo; nativo y listo para formularios.",
    ru: "Ползунок диапазона с заполненной дорожкой, плавающим значением, делениями и префиксом/суффиксом; нативный, для форм.",
  },
  'dual-range-slider': {
    es: "Rango mínimo/máximo en una pista con tramo resaltado y campos numéricos sincronizados; los tiradores no se cruzan.",
    ru: "Диапазон мин/макс на одной дорожке с выделенным отрезком и синхронными числовыми полями; ползунки не пересекаются.",
  },
  'stepped-slider': {
    es: "Slider que se ajusta a paradas con nombre (planes, plazas, velocidades) con etiquetas clicables y línea de detalle.",
    ru: "Слайдер с остановками-названиями (тарифы, места, скорости), кликабельными подписями и строкой с описанием.",
  },
  'vertical-range-slider': {
    es: "Faders verticales para volumen o un banco de ecualizador; estilos fader, píldora o medidor LED.",
    ru: "Вертикальные фейдеры для громкости или банка эквалайзера; стили фейдер, таблетка или LED-индикатор.",
  },
  'gradient-value-slider': {
    es: "Slider sobre un degradado cuyo tirador toma el color de debajo, más una palabra de zona (nunca solo color).",
    ru: "Слайдер на градиенте: ползунок принимает цвет под ним, плюс слово-зона (не только цвет).",
  },
  'satisfaction-slider': {
    es: "Slider NPS / opinión de 0 a 10 con una cara SVG que pasa de triste a feliz y una palabra para cada nota.",
    ru: "Слайдер NPS / отзыва от 0 до 10 с SVG-лицом, которое меняется от грустного к счастливому, и словом для каждой оценки.",
  },
  'knob-slider': {
    es: "Dial giratorio (role=\"slider\") que arrastras, desplazas o mueves con el teclado; estilos arco, muesca o punteado.",
    ru: "Поворотный регулятор (role=\"slider\"): тяните, прокручивайте или двигайте с клавиатуры; стили дуга, метка или точки.",
  },
  // ── New primitives & blocks ─────────────────────────────────
  'button-group': {
    es: "Une botones o enlaces relacionados en una barra segmentada, horizontal o vertical, con iconos, botones solo icono y acción peligrosa.",
    ru: "Объединяет связанные кнопки или ссылки в сегментированную панель, горизонтальную или вертикальную, с иконками и опасным действием.",
  },
  'toggle-button': {
    es: "Botón de dos estados (negrita, favorito, silenciar) con aria-pressed, icono que se rellena al activarse y evento toggle-button:change.",
    ru: "Кнопка с двумя состояниями (жирный, избранное, без звука) с aria-pressed, иконкой, которая заполняется, и событием toggle-button:change.",
  },
  'theme-toggle': {
    es: "Selector de tema oscuro / claro / sistema como botón de icono, interruptor o control segmentado; pone data-theme y recuerda la elección.",
    ru: "Переключатель тёмной / светлой / системной темы: кнопка-иконка, свитч или сегменты; ставит data-theme и запоминает выбор.",
  },
  'input-group': {
    es: "Campo con complementos: icono o texto inicial, unidad final y botón de acción integrado, como Copiar o Buscar.",
    ru: "Поле с дополнениями: иконка или текст в начале, единица в конце и встроенная кнопка вроде «Копировать» или «Поиск».",
  },
  'form-field': {
    es: "Contenedor de campo con etiqueta, insignia Opcional/Obligatorio, descripción, contador de caracteres en vivo y mensaje de error accesible.",
    ru: "Обёртка поля с подписью, меткой «Необязательно/Обязательно», описанием, счётчиком символов и доступным сообщением об ошибке.",
  },
  'swatch-group': {
    es: "Muestras de color y estampado junto al nombre de cada opción para variantes de producto o filtros de tienda, con contadores y opciones agotadas.",
    ru: "Образцы цвета и узора рядом с названием варианта для товаров или фильтров магазина, со счётчиками и недоступными вариантами.",
  },
  'alert-dialog': {
    es: "Modal de confirmación para acciones destructivas sobre el dialog nativo, con Cancelar enfocado primero y frase opcional que hay que escribir.",
    ru: "Модальное подтверждение опасных действий на нативном dialog: фокус сначала на «Отмена», опционально нужно ввести фразу.",
  },
  'hover-card': {
    es: "Tarjeta de vista previa que se abre al pasar el ratón o enfocar un enlace, con avatar, bio y cifras; se puede recorrer y cerrar con Escape.",
    ru: "Карточка-превью при наведении или фокусе на ссылку: аватар, био и цифры; на неё можно навести, закрывается по Escape.",
  },
  'dropdown-menu': {
    es: "Botón de menú con iconos, atajos, grupos, separadores, elementos marcables y acción peligrosa; flechas y búsqueda por letra.",
    ru: "Кнопка-меню с иконками, сочетаниями клавиш, группами, разделителями, отмечаемыми пунктами и опасным действием; стрелки и поиск по букве.",
  },
  'announcement-banner': {
    es: "Barra fina para lanzamientos u ofertas con etiqueta, enlace y botón de cerrar que se recuerda por campaña.",
    ru: "Тонкая полоса для релизов и акций с меткой, ссылкой и кнопкой закрытия, которая запоминается для каждой кампании.",
  },
  'attachment-list': {
    es: "Archivos adjuntos como miniaturas de imagen y filas de documento con tipo, tamaño, progreso de subida, error y botón de quitar.",
    ru: "Вложения: плитки изображений и строки документов с типом, размером, прогрессом загрузки, ошибкой и кнопкой удаления.",
  },
  'avatar': {
    es: "Foto de usuario con iniciales de respaldo coloreadas según el nombre, punto de presencia, anillo e insignia en cinco tamaños.",
    ru: "Аватар с инициалами, окрашенными по имени, индикатором присутствия, обводкой и значком в пяти размерах.",
  },
  'list-item': {
    es: "Fila para ajustes, bandejas y directorios con media, título, descripción, metadato y acción final, o toda la fila como enlace.",
    ru: "Строка для настроек, почты и каталогов: медиа, заголовок, описание, метаданные и действие справа или вся строка-ссылка.",
  },
  'price-tag': {
    es: "Precio localizado con moneda, precio anterior con insignia de descuento, periodo de facturación y nota, leído bien por lectores de pantalla.",
    ru: "Цена с учётом локали: валюта, старая цена со скидкой, период оплаты и примечание; корректно читается скринридерами.",
  },
  'collapsible': {
    es: "Región única de mostrar/ocultar sobre details/summary nativos, con textos distintos abierto y cerrado y animación de altura suave.",
    ru: "Одиночный раскрывающийся блок на нативных details/summary с разными подписями и плавной анимацией высоты.",
  },
  'video-player': {
    es: "Vídeo nativo con barra de controles personalizable: botón grande de play, barra de progreso, velocidad, silencio, pantalla completa, subtítulos y atajos.",
    ru: "Нативное видео с настраиваемой панелью: большая кнопка, перемотка, скорость, звук, полный экран, субтитры и горячие клавиши.",
  },
  'table-of-contents': {
    es: "Índice \"En esta página\" con scroll-spy, niveles h2/h3, progreso de lectura y recogida automática de los encabezados del artículo.",
    ru: "Оглавление «На этой странице» со scroll-spy, уровнями h2/h3, прогрессом чтения и автосбором заголовков статьи.",
  },
  'aspect-ratio': {
    es: "Caja que fija la proporción ancho/alto para imágenes, vídeo y embeds, con brillo de carga y pie opcional.",
    ru: "Контейнер с фиксированным соотношением сторон для изображений, видео и встраиваний, с шиммером загрузки и подписью.",
  },
  'separator': {
    es: "Divisor horizontal o vertical: sólido, degradado, discontinuo o punteado, con etiqueta opcional centrada o alineada.",
    ru: "Горизонтальный или вертикальный разделитель: сплошной, градиент, пунктир или точки, с подписью по центру или сбоку.",
  },
  'resizable-panels': {
    es: "Dos paneles separados por un tirador arrastrable y usable con teclado, horizontal o vertical, con límites y tamaño recordado.",
    ru: "Две панели с перетаскиваемым разделителем (и с клавиатуры), по горизонтали или вертикали, с ограничениями и сохранением размера.",
  },
  'marquee': {
    es: "Desplazamiento infinito de palabras, insignias o cualquier contenido en cuatro direcciones, con bordes difuminados, pausa al pasar y botón de pausa.",
    ru: "Бесконечная прокрутка слов, бейджей или любой разметки в четырёх направлениях с затуханием краёв, паузой и кнопкой паузы.",
  },
  'code-snippet': {
    es: "Código resaltado con el Shiki integrado de Astro: pestañas de archivo, insignia de lenguaje, números de línea, líneas destacadas y botón de copiar.",
    ru: "Подсветка кода встроенным Shiki из Astro: вкладки файлов, метка языка, номера и выделение строк, кнопка копирования.",
  },
  'link-in-bio-section': {
    es: "Página \"link in bio\" de una columna con avatar, bio, iconos sociales, tarjeta destacada y lista de botones-enlace.",
    ru: "Одноколоночная страница «ссылка в био»: аватар, био, соцсети, избранная карточка и список кнопок-ссылок.",
  },
  'docs-article-section': {
    es: "Página de documentación a tres columnas: navegación, artículo con migas, aviso, código y anterior/siguiente, e índice \"En esta página\" con scroll-spy.",
    ru: "Страница документации в три колонки: навигация, статья с хлебными крошками, подсказкой, кодом и «назад/далее», оглавление со scroll-spy.",
  },
  'content-split-section': {
    es: "Bloque editorial con antetítulo, título, párrafos y checklist junto a una imagen con tarjeta de dato flotante; reversible.",
    ru: "Редакционный блок: надзаголовок, заголовок, абзацы и чек-лист рядом с изображением и плавающей карточкой цифры; можно отзеркалить.",
  },
  'services-cards-section': {
    es: "Tarjetas de servicios con icono, número, elementos incluidos, precio \"desde\" y enlace, con una destacada como la más pedida.",
    ru: "Карточки услуг с иконкой, номером, составом, ценой «от» и ссылкой; одна выделена как самая популярная.",
  },
  // ── Tessera UI (component-library template) ─────────────────
  'tess-header': {
    es: "Cabecera de librería de componentes: logotipo con versión, navegación con la página actual en píldora, botón de búsqueda ⌘K, estrellas de GitHub, cambio de tema y menú móvil.",
    ru: "Шапка сайта библиотеки компонентов: логотип с версией, навигация с текущей страницей-пилюлей, поиск ⌘K, звёзды GitHub, смена темы и мобильное меню.",
  },
  'tess-hero': {
    es: "Hero de librería: píldora de versión, titular, comando de instalación copiable, dos llamadas a la acción y un collage de componentes reales que funcionan y cambian de color.",
    ru: "Главный экран библиотеки: плашка релиза, заголовок, копируемая команда установки, два призыва и коллаж живых компонентов со сменой акцента.",
  },
  'tess-features': {
    es: "Rejilla de seis ventajas y un escaparate de código que muestra la fuente de un componente junto a lo que renderiza.",
    ru: "Сетка из шести преимуществ и витрина кода: исходник компонента рядом с результатом.",
  },
  'tess-catalog': {
    es: "Catálogo de componentes con búsqueda en vivo (⌘K), chips de categoría con contadores, minipreviews dibujadas, estado New/Beta, estado vacío y modo resumen.",
    ru: "Каталог компонентов: живой поиск (⌘K), чипы категорий со счётчиками, нарисованные мини-превью, статусы New/Beta, пустое состояние и компактный режим.",
  },
  'tess-component-doc': {
    es: "Página de documentación de un componente: barra lateral agrupada, pestañas Vista/Código con el componente real, instalación, uso, ejemplos, tabla de props, accesibilidad, anterior/siguiente e índice.",
    ru: "Страница документации компонента: боковое меню, вкладки Превью/Код с живым компонентом, установка, использование, примеры, таблица props, доступность, навигация и оглавление.",
  },
  'tess-pricing': {
    es: "Precios de librería: cambio mensual/anual que actualiza todos los precios, tres planes con el popular destacado, listas de ventajas y FAQ plegable.",
    ru: "Цены библиотеки: переключатель месяц/год обновляет все цены, три тарифа с выделенным популярным, списки возможностей и раскрывающийся FAQ.",
  },
  'tess-changelog': {
    es: "Notas de versión en tarjetas con versión, fecha, resumen y cambios Añadido / Mejorado / Corregido, filtrables por tipo.",
    ru: "Заметки о релизах в карточках: версия, дата, сводка и изменения Added / Improved / Fixed с фильтром по типу.",
  },
  'tess-footer': {
    es: "Llamada a la acción final con marquesina de ventajas y comando de instalación, columnas de enlaces, newsletter y logotipo perfilado.",
    ru: "Финальный призыв с бегущей строкой преимуществ и командой установки, колонки ссылок, подписка и контурный логотип.",
  },
  'liquid-glass': {
    es: "Superficie base de cristal líquido: el fondo se curva en el borde como una lente gruesa, con franja de color, borde de luz y movimiento de gel.",
    ru: "Базовая поверхность из жидкого стекла: фон преломляется у края как толстая линза, с цветной каймой, бликом и упругим движением.",
  },
  'liquid-glass-button': {
    es: "Botón de cristal que se hincha bajo el puntero, se abomba al pulsar y se estira como gel al arrastrarlo.",
    ru: "Стеклянная кнопка: набухает под курсором, выгибается при нажатии и тянется как гель при перетаскивании.",
  },
  'liquid-glass-card': {
    es: "Panel de cristal cuyo fondo se curva en el borde como una lente gruesa, con orbes de demo y brillo que sigue al puntero.",
    ru: "Стеклянная панель, фон которой преломляется у края как толстая линза, с демо-сферами и бликом за курсором.",
  },
  'liquid-glass-badge': {
    es: "Píldora de cristal de una palabra con una banda de luz que fluye a través del cristal y del texto.",
    ru: "Стеклянная плашка на одно слово с полосой света, текущей сквозь стекло и текст.",
  },
  'liquid-glass-tabs': {
    es: "Pestañas accesibles cuya selección es una lente de cristal que se desliza con muelle y curva las etiquetas que cruza.",
    ru: "Доступные вкладки: выбор — стеклянная линза, которая скользит на пружине и преломляет подписи под собой.",
  },
  'liquid-glass-switch': {
    es: "Interruptor nativo cuyo botón se hincha en una lente de cristal transparente al cruzar la pista.",
    ru: "Нативный переключатель: ползунок раздувается в прозрачную стеклянную линзу, пока пересекает дорожку.",
  },
  'liquid-glass-checkbox': {
    es: "Checkbox nativo bajo una cúpula de cristal que amplía el check y rebota al cambiar.",
    ru: "Нативный чекбокс под стеклянным колпачком, который увеличивает галочку и пружинит при смене.",
  },
  'liquid-orb': {
    es: "Orbe brillante que cambia de forma: su silueta se transforma como una gota de líquido. Decorativo, solo CSS.",
    ru: "Глянцевый шар, меняющий форму: его силуэт перетекает, как капля жидкости. Декоративный, только CSS.",
  },
  'liquid-progress': {
    es: "Barra de progreso lineal cuyo frente avanza como un líquido ondulante. Solo CSS.",
    ru: "Линейный индикатор прогресса с волнистым жидким фронтом. Только CSS.",
  },
  'liquid-glass-lens': {
    es: "Un bloque de cristal líquido que arrastras sobre una imagen: amplía el centro, curva los bordes y separa el color en el canto. WebGL, así que refracta igual en todos los navegadores.",
    ru: "Блок жидкого стекла, который можно двигать по изображению: увеличивает центр, изгибает края и расщепляет цвет у кромки. WebGL, поэтому преломляет одинаково во всех браузерах.",
  },
  // ── Builder sync: buttons, cards, loaders, menus, backgrounds, text effects and the Synth / Type / Vinyl / Topo / Roast sets ──
  'jelly-button': {
    es: "Botón brillante y blandito que se aplasta al pulsarlo y vuelve con un rebote elástico. Solo CSS.",
    ru: "Глянцевая «мягкая» кнопка: сплющивается при нажатии и пружинисто возвращается с упругим перехлёстом. Чистый CSS.",
  },
  'fireworks-button': {
    es: "Botón que estalla en un anillo de chispas de colores al hacer clic.",
    ru: "Кнопка, которая при клике рассыпается кольцом цветных искр.",
  },
  'hold-to-confirm-button': {
    es: "Protección para acciones destructivas: mantén pulsado (ratón, Espacio o Enter) hasta que se complete el relleno y se emite un evento de confirmación.",
    ru: "Защита опасных действий: удерживайте кнопку (мышью, Пробелом или Enter), пока не заполнится шкала, — затем срабатывает событие подтверждения.",
  },
  'rain-glass-card': {
    es: "Panel de cristal esmerilado cubierto de gotas de agua que se deslizan lentamente. Solo CSS.",
    ru: "Панель из матового стекла с каплями воды, которые медленно стекают вниз. Чистый CSS.",
  },
  'aurora-border-card': {
    es: "Tarjeta con un anillo de degradado aurora giratorio y un suave resplandor debajo.",
    ru: "Карточка с вращающимся кольцом градиента «северное сияние» и мягким свечением снизу.",
  },
  'spotlight-card': {
    es: "Tarjeta cuya superficie y borde se iluminan bajo el puntero. Se convierte en enlace si se indica href.",
    ru: "Карточка, поверхность и рамка которой подсвечиваются под курсором. При заданном href становится ссылкой.",
  },
  'flip-card': {
    es: "Tarjeta 3D de dos caras que se voltea, con botón accesible y giro opcional al pasar el cursor.",
    ru: "Двусторонняя 3D-карточка с переворотом, доступной кнопкой и необязательным переворотом при наведении.",
  },
  'tide-loader': {
    es: "Cargador circular con dos olas superpuestas que suben y bajan dentro de un anillo. Solo CSS.",
    ru: "Круговой индикатор загрузки с двумя волнами, которые поднимаются и опускаются внутри кольца. Чистый CSS.",
  },
  'hourglass-loader': {
    es: "Reloj de arena en SVG que vacía su arena, se da la vuelta y vuelve a empezar.",
    ru: "SVG-песочные часы: песок пересыпается, часы переворачиваются, и всё повторяется.",
  },
  'chomp-loader': {
    es: "Un comecocos redondo que va masticando una fila de puntos en movimiento.",
    ru: "Круглый «пожиратель», жующий бегущую дорожку из точек.",
  },
  'segmented-ring-progress': {
    es: "Progreso circular formado por segmentos de arco que se iluminan en secuencia. SVG en línea.",
    ru: "Круговой прогресс из сегментов дуги, которые загораются по очереди. Встроенный SVG.",
  },
  'mega-menu-columns': {
    es: "Mega menú clásico de SaaS: paneles anchos con columnas de enlaces con icono y una tarjeta destacada opcional.",
    ru: "Классическое мега-меню SaaS: широкие панели с колонками ссылок с иконками и необязательной карточкой-акцентом.",
  },
  'mega-menu-tabs': {
    es: "Mega menú con una lista vertical de categorías; al pasar por una categoría cambian los enlaces de la derecha.",
    ru: "Мега-меню с вертикальным списком категорий: при наведении на категорию меняются ссылки справа.",
  },
  'mega-menu-showcase': {
    es: "Mega menú de tienda con columnas de enlaces y grandes tarjetas con degradado para colecciones y ofertas.",
    ru: "Мега-меню магазина с колонками ссылок и крупными градиентными плитками для коллекций и распродаж.",
  },
  'mega-menu-docs': {
    es: "Mega menú de documentación con filtro en vivo, secciones de enlaces con insignias y un pie de accesos rápidos.",
    ru: "Мега-меню документации с живым фильтром, разделами ссылок с бейджами и подвалом быстрых ссылок.",
  },
  'aurora-background': {
    es: "Contenedor de sección con bandas de aurora de color difuminado que se mueven lentamente tras el contenido. Solo CSS.",
    ru: "Обёртка секции с медленно плывущими размытыми полосами «северного сияния» за контентом. Чистый CSS.",
  },
  'grain-gradient-background': {
    es: "Degradado suave de varios colores con textura de grano de película en SVG, para un aspecto táctil de impresión.",
    ru: "Мягкий многоцветный градиент с SVG-текстурой плёночного зерна для тактильного, «печатного» вида.",
  },
  'dot-grid-spotlight-background': {
    es: "Cuadrícula de puntos discreta que se ilumina en un círculo suave bajo el puntero.",
    ru: "Спокойная сетка точек, которая мягко подсвечивается кругом под курсором.",
  },
  'beams-background': {
    es: "Finos haces de luz verticales que aparecen, se desplazan y se desvanecen como focos entre la niebla.",
    ru: "Тонкие вертикальные лучи света появляются, смещаются и гаснут, как прожекторы в дымке.",
  },
  'mesh-orbs-background': {
    es: "Grandes orbes de color suave que flotan y se solapan, mezclados como un degradado mesh.",
    ru: "Крупные мягкие цветные сферы плавают и перекрываются, смешиваясь как mesh-градиент.",
  },
  'ink-text': {
    es: "Texto que aparece letra a letra como tinta que se extiende sobre el papel, al hacer scroll.",
    ru: "Текст проявляется буква за буквой, как чернила, растекающиеся по бумаге, — при прокрутке.",
  },
  'bloom-text': {
    es: "Las letras florecen una a una con un rebote elástico y un brillo que se desvanece.",
    ru: "Буквы распускаются одна за другой с упругим перехлёстом и затухающим свечением.",
  },
  'aura-text': {
    es: "Texto con degradado y un halo difuminado que respira lentamente detrás.",
    ru: "Градиентный текст с размытым ореолом, который медленно «дышит» позади.",
  },
  'thermal-text': {
    es: "Texto de mapa de calor: un degradado de frío a caliente sigue al puntero por las letras.",
    ru: "Текст-тепловая карта: градиент от холодного к горячему следует за курсором по буквам.",
  },
  'synth-header': {
    es: "Cabecera de hardware inspirada en Dieter Rams y Eurorack con número de serie del modelo, navegación con LEDs, cambio de chasis anodizado claro/oscuro y menú móvil.",
    ru: "Шапка в духе Дитера Рамса и Eurorack: серийный номер модели, навигация с LED-индикаторами, переключатель светлого/тёмного анодированного корпуса и мобильное меню.",
  },
  'synth-hero': {
    es: "Hero con la placa frontal de un módulo Eurorack insignia, osciloscopio SVG interactivo en vivo (seno/sierra/cuadrada/triangular), diales giratorios de frecuencia y wavefold y franja de telemetría.",
    ru: "Главный экран с лицевой панелью флагманского модуля Eurorack: живой интерактивный SVG-осциллограф (синус/пила/меандр/треугольник), поворотные ручки частоты и wavefold и полоса телеметрии.",
  },
  'synth-sequencer': {
    es: "Secuenciador de 16 pasos con Web Audio API sin dependencias, 4 pistas sintetizadas (bombo, charles, bajo y lead), control de BPM, 3 presets y silencio por pista.",
    ru: "16-шаговый секвенсор на Web Audio API без зависимостей: 4 синтезированные дорожки (бочка, хай-хэт, бас, лид), ползунок BPM, 3 пресета и mute для каждой дорожки.",
  },
  'synth-module-grid': {
    es: "Catálogo de módulos Eurorack filtrable por VCO/VCF/envolvente/secuenciador/utilidad, con placas frontales en SVG y calculadora en vivo de alimentación y ancho para un skiff de 84 HP.",
    ru: "Каталог модулей Eurorack с фильтром по VCO/VCF/огибающим/секвенсорам/утилитам, SVG-панелями и живым калькулятором питания и ширины для кейса на 84 HP.",
  },
  'synth-patchbay': {
    es: "Patchbay Eurorack interactivo en SVG con 5 módulos que dibuja cables bezier por colores (AUDIO/CV/GATE/CLOCK) en 4 recetas de patch seleccionables.",
    ru: "Интерактивный SVG-патчбей Eurorack из 5 модулей: цветные кабели-кривые Безье (AUDIO/CV/GATE/CLOCK) для 4 выбираемых схем коммутации.",
  },
  'synth-spec-sheet': {
    es: "Ficha técnica de hardware por módulo: ancho en HP/mm, profundidad, barras de consumo ±12V/+5V, impedancia de E/S e inventario de jacks.",
    ru: "Техпаспорт с выбором модуля: ширина в HP/мм, глубина, шкалы потребления ±12V/+5V, импеданс входов/выходов и список гнёзд.",
  },
  'synth-firmware-log': {
    es: "Registro de firmware filtrable por revisión de hardware (Rev A / Rev B) con hashes SHA-256 desplegables, botón de copiar y pasos de flasheo por USB-DFU.",
    ru: "Журнал прошивок с фильтром по ревизии железа (Rev A / Rev B), раскрываемыми хешами SHA-256, кнопкой копирования и шагами прошивки через USB-DFU.",
  },
  'synth-footer': {
    es: "Pie industrial con diagrama de bloques del flujo de señal en SVG, enlaces de directorio, suscripción a novedades técnicas y colofón DIN/CE.",
    ru: "Индустриальный подвал со SVG-схемой прохождения сигнала, ссылками разделов, подпиской на инженерную рассылку и колофоном DIN/CE.",
  },
  'type-header': {
    es: "Cabecera brutalista suiza en retícula con marca geométrica de la fundición, contador del catálogo, navegación activa, inversión claro/oscuro del espécimen y llamada a la prueba.",
    ru: "Швейцарская бруталистская шапка на сетке: геометрический знак словолитни, счётчик каталога, активная навигация, инверсия образца светлый/тёмный и кнопка пробной версии.",
  },
  'type-hero': {
    es: "Titular monumental editable en vivo: los visitantes escriben en el espécimen del hero, cambian de familia tipográfica y activan las líneas métricas.",
    ru: "Монументальный редактируемый заголовок: посетители печатают прямо в образце, меняют гарнитуру и включают линии оптической метрики.",
  },
  'type-specimen-tester': {
    es: "Probador interactivo de fuentes variables con selector de familia, controles de peso/tamaño/espaciado/interlineado, alineación, cursiva/mayúsculas/inversión y barra de CSS en vivo.",
    ru: "Интерактивный тестер вариативных шрифтов: выбор гарнитуры, ползунки насыщенности/кегля/трекинга/интерлиньяжа, выравнивание, курсив/капс/инверсия и живая строка CSS.",
  },
  'type-glyph-inspector': {
    es: "Matriz de glifos filtrable con escenario de inspección de 220 px, guías métricas en SVG (altura de mayúsculas, altura x, línea base, descendente) y valores Unicode/HTML/CSS copiables.",
    ru: "Матрица глифов с фильтром, сценой просмотра 220 px, SVG-линиями метрик (высота прописных, x-высота, базовая линия, нижний выносной) и копируемыми значениями Unicode/HTML/CSS.",
  },
  'type-license-calculator': {
    es: "Calculadora interactiva de licencias perpetuas de fuentes para escritorio, web, app y broadcast, con tamaño de la organización, descuentos por paquete y copia del presupuesto.",
    ru: "Интерактивный калькулятор бессрочных лицензий шрифтов для Desktop, Web, App и Broadcast: размер организации, скидки за комплект и копирование расчёта.",
  },
  'type-family-catalog': {
    es: "Índice editorial suizo de tipografías filtrable por sans/serif/display/mono, con cajones desplegables con línea de prueba editable y tira de pesos.",
    ru: "Швейцарский редакционный указатель гарнитур с фильтром Sans/Serif/Display/Mono и раскрывающимися блоками с редактируемой строкой образца и шкалой начертаний.",
  },
  'type-in-use-gallery': {
    es: "Archivo suizo asimétrico de trabajos editoriales, de identidad, carteles y digitales hechos con composiciones tipográficas en CSS/SVG puro.",
    ru: "Асимметричный швейцарский архив работ — редакционных, айдентики, плакатов и цифровых — на чистых типографских композициях CSS/SVG.",
  },
  'type-footer': {
    es: "Pie editorial de la fundición con coordenadas del estudio, nota del PDF de especímenes, enlaces a familias y formulario validado para pedir el pack de fuentes de prueba.",
    ru: "Редакционный подвал словолитни: координаты студии, заметка о PDF с образцами, ссылки на гарнитуры и форма запроса пробного пакета шрифтов с проверкой.",
  },
  'vinyl-header': {
    es: "Cabecera editorial de jazz kissa japonés con sello de catálogo, sello de archivo, cambio de tema día/noche y cajón de discos sincronizado en vivo.",
    ru: "Редакционная шапка японского джаз-кисса: штамп каталога, архивная печать, переключатель дневной/вечерней темы и синхронизированный ящик с пластинками.",
  },
  'vinyl-hero': {
    es: "Hero de un prensado destacado con franja obi japonesa vertical bermellón, portada geométrica en SVG y disco de 12 pulgadas con surcos que se desliza al interactuar.",
    ru: "Главный экран с избранным тиражом: вертикальная киноварная японская полоса оби, геометрическая SVG-обложка и выдвигающаяся 12-дюймовая пластинка с бороздками.",
  },
  'vinyl-turntable-preview': {
    es: "Vista previa de tocadiscos interactiva con disco SVG giratorio, brazo que pivota, sintetizador ambiental de acordes y crujidos con Web Audio, cambio de cara A/B y 33⅓/45 RPM.",
    ru: "Интерактивный проигрыватель: вращающийся SVG-диск, поворотный тонарм, синтез эмбиент-аккордов и треска на Web Audio, смена сторон A/B и скорости 33⅓/45.",
  },
  'vinyl-crate-browser': {
    es: "Catálogo de vinilos para rebuscar, filtrable por género, RPM, gramaje y disponibilidad, con fundas procedurales en SVG, franjas obi verticales y cajón sincronizado.",
    ru: "Каталог винила для «раскопок» с фильтрами по жанру, скорости, весу и наличию, процедурными SVG-конвертами, вертикальными оби и синхронизацией ящика.",
  },
  'vinyl-pressing-calculator': {
    es: "Presupuestador interactivo de prensado de vinilo: tirada, formato LP/gatefold/7 pulgadas, peso 140 g/180 g, color del vinilo y extras de obi japonés o test pressing.",
    ru: "Интерактивный расчёт тиража винила: объём, формат LP/Gatefold/7\", вес 140/180 г, цвет винила и опции японской оби и тест-прессинга.",
  },
  'vinyl-listening-bar': {
    es: "Ficha de la cadena Hi-Fi de referencia de un jazz kissa japonés (tocadiscos, amplificador de válvulas, altavoces de bocina) junto a un formulario de reserva de cabina de escucha.",
    ru: "Эталонный Hi-Fi тракт японского джаз-кисса (проигрыватель, ламповый усилитель, рупорные колонки) и форма бронирования кабины для прослушивания.",
  },
  'vinyl-release-sheet': {
    es: "Hoja de notas para coleccionistas con listados de las caras A/B, créditos de masterización y lacado, grabado de matriz, contador de copias numeradas y selector de cantidad.",
    ru: "Коллекционный вкладыш: треклисты сторон A/B, кредиты мастеринга и лаковых дисков, гравировка матрицы, счётчик нумерованного тиража и выбор количества.",
  },
  'vinyl-footer': {
    es: "Colofón de contraportada de LP con índice del catálogo, horarios del bar de escucha en Tokio y Madrid, notas técnicas de prensado y suscripción a envíos.",
    ru: "Колофон в духе задника LP: указатель каталога, часы баров для прослушивания в Токио и Мадриде, технические заметки о прессинге и подписка на рассылку.",
  },
  'topo-header': {
    es: "Cabecera cartográfica suiza con emblema de altitud, sello de datum WGS84, navegación activa, cambio de tema día/vivac y menú móvil.",
    ru: "Швейцарская картографическая шапка: эмблема высот, штамп датума WGS84, активная навигация, переключатель темы день/бивак и мобильное меню.",
  },
  'topo-hero': {
    es: "Hero de mapa topográfico con curvas de nivel, rosa de los vientos en SVG y selector de macizo (Pirineos, Picos, Dolomitas) que actualiza coordenadas UTM y datos de cumbre.",
    ru: "Главный экран с топографической картой, SVG-розой ветров и выбором массива (Пиренеи, Пикос, Доломиты), обновляющим координаты UTM и телеметрию вершины.",
  },
  'topo-elevation-profile': {
    es: "Perfil de cresta en SVG interactivo con 3 rutas, deslizador, puntos de paso clicables y lecturas en vivo de altitud, pendiente, agua y refugios.",
    ru: "Интерактивный SVG-профиль хребта: 3 маршрута, ползунок, кликабельные точки и живые показания высоты, уклона, воды и хижин.",
  },
  'topo-route-index': {
    es: "Directorio de rutas alpinas filtrable por grado SAC (T2–T5), desnivel y temporada, con minigráficas de cresta en SVG y datos de distancia y desnivel.",
    ru: "Каталог альпийских маршрутов с фильтрами по шкале SAC (T2–T5), набору высоты и сезону, SVG-спарклайнами хребта и данными о расстоянии и наборе.",
  },
  'topo-refuge-board': {
    es: "Panel de estado de refugios filtrable por guardado/libre/invernal, con barras de plazas libres, cota de nieve, viento, canal VHF y notas de aproximación.",
    ru: "Табло горных хижин с фильтром «с персоналом/без персонала/зимняя комната»: шкалы свободных мест, снеговая линия, ветер, канал УКВ и заметки о подходе.",
  },
  'topo-pack-calculator': {
    es: "Calculadora interactiva del peso base del equipo con pestañas por categoría, objetos propios, cambio kg/g/oz, barra de reparto proporcional y nivel ultraligero.",
    ru: "Интерактивный калькулятор базового веса снаряжения: вкладки категорий, свои предметы, единицы кг/г/унции, пропорциональная шкала и оценка ультралайта.",
  },
  'topo-waypoint-table': {
    es: "Tabla de itinerario alpino con selector de ritmo SAC/Munter (lento/normal/rápido) que recalcula la hora de llegada, el desnivel y la vía de escape de cada tramo.",
    ru: "Таблица альпийского маршрута с выбором темпа SAC/Munter (медленно/стандарт/быстро), пересчитывающим время, набор высоты и точку схода на каждом участке.",
  },
  'topo-footer': {
    es: "Pie con leyenda cartográfica: escala gráfica 1:25.000 en SVG, clave de la escala SAC, frecuencias VHF de rescate y suscripción a avisos de montaña.",
    ru: "Подвал-легенда карты: SVG-масштабная линейка 1:25 000, ключ шкалы SAC, спасательные частоты УКВ и подписка на горные сводки.",
  },
  'roast-header': {
    es: "Cabecera inspirada en el packaging nórdico con franja de fecha de tueste, enlaces, cambio de tema espresso/papel, contador de bolsas sincronizado y menú móvil.",
    ru: "Шапка в стиле скандинавской упаковки: полоса с датой обжарки, ссылки, переключатель темы эспрессо/бумага, синхронизированный счётчик пачек и мобильное меню.",
  },
  'roast-hero': {
    es: "Hero de café de especialidad nórdico que combina tipografía Fraunces con una ficha de bolsa de micro-lote, selector de molienda y botón de compra.",
    ru: "Главный экран скандинавского спешелти-кофе: заголовки Fraunces, карточка пачки микролота, выбор помола и кнопка покупки.",
  },
  'roast-flavor-matrix': {
    es: "Radar de sabor hexagonal en SVG de 6 ejes con chips de familias sensoriales (floral, cítrico, fruta de hueso, cacao, fermentado) y filtro de lotes por tueste.",
    ru: "Интерактивный шестиосевой SVG-радар вкуса с чипами вкусовых групп (цветочные, цитрусовые, косточковые, какао, ферментированные) и фильтром лотов по обжарке.",
  },
  'roast-brew-timer': {
    es: "Calculadora de ratio para métodos de goteo (V60, AeroPress, Chemex, espresso; dosis de 12–45 g) con temporizador de etapas en vivo (iniciar/pausa/reiniciar) para bloom y vertidos.",
    ru: "Калькулятор пропорций для пуровера (V60, AeroPress, Chemex, эспрессо; доза 12–45 г) с живым таймером этапов (старт/пауза/сброс) для блума и проливов.",
  },
  'roast-lot-cards': {
    es: "Tarjetas de bolsas de micro-lote con sello de origen, filtro por proceso (lavado/natural/honey/anaeróbico), puntuación SCA, precio 250 g/1 kg en vivo y sincronización de bolsas.",
    ru: "Карточки пачек микролотов со штампом происхождения, фильтром по обработке (мытая/натуральная/хани/анаэробная), баллом SCA, ценой 250 г/1 кг и синхронизацией пачек.",
  },
  'roast-transparency-ledger': {
    es: "Libro de precios de cosecha interactivo con el desglose en EUR/kg desde el precio en finca hasta el margen del tostador, comparado con el mínimo de Comercio Justo.",
    ru: "Интерактивная ведомость цен урожая: разбивка EUR/кг от цены на ферме до маржи обжарщика в сравнении с минимумом Fair Trade.",
  },
  'roast-subscription-builder': {
    es: "Configurador de suscripción de café de especialidad por perfil de sabor, peso de la bolsa, molienda y frecuencia de envío, con descuento en vivo y ticket de envío.",
    ru: "Конструктор подписки на спешелти-кофе: вкусовой профиль, вес пачки, помол и частота доставки с живой скидкой и квитанцией отправки.",
  },
  'roast-footer': {
    es: "Pie de tostador nórdico con calendario de cosecha de 12 meses por hemisferio, horarios de la sala de cata, enlaces y suscripción a la newsletter.",
    ru: "Подвал скандинавской обжарочной: 12-месячный календарь урожая по полушариям, часы каппинг-рума, ссылки и подписка на рассылку.",
  },
};
