// src/components/docs/slider-previews.ts
// Several labelled demos per slider/carousel for the docs preview stage.
// Each example renders the component once with its props, stacked, so the
// main variants and sizes are visible on /docs/<slug>.

export interface SliderExample {
  label: string;
  props?: Record<string, any>;
  maxWidth?: string;
}

export const sliderPreview: Record<string, SliderExample[]> = {
  'hero-slider': [
    { label: "Glass caption · autoplay", props: {"variant": "glass"} },
    { label: "Solid caption · small · manual", props: {"variant": "solid", "size": "sm", "interval": 0} },
    { label: "Minimal caption", props: {"variant": "minimal", "size": "sm", "interval": 0} },
  ],
  'fade-carousel': [
    { label: "Rounded", props: {} },
    { label: "Framed · small", props: {"variant": "framed", "size": "sm"} },
    { label: "Square · large", props: {"variant": "square", "size": "lg"} },
  ],
  'thumbnail-gallery-slider': [
    { label: "Thumbnails below", props: {} },
    { label: "Thumbnails beside", props: {"variant": "side"} },
    { label: "Overlay strip · small", props: {"variant": "overlay", "size": "sm"} },
  ],
  'ken-burns-slider': [
    { label: "Centered title", props: {} },
    { label: "Left title · small · 5 s", props: {"variant": "left", "size": "sm", "interval": 5000} },
    { label: "Photos only", props: {"variant": "none", "size": "sm"} },
  ],
  'coverflow-carousel': [
    { label: "Rotate (classic coverflow)", props: {} },
    { label: "Scale · small", props: {"variant": "scale", "size": "sm"} },
    { label: "Flat", props: {"variant": "flat", "size": "sm"} },
  ],
  'stacked-cards-slider': [
    { label: "Fan", props: {} },
    { label: "Stack · small", props: {"variant": "stack", "size": "sm"} },
    { label: "Tilt", props: {"variant": "tilt", "size": "sm"} },
  ],
  'filmstrip-carousel': [
    { label: "Film", props: {} },
    { label: "Clean · large", props: {"variant": "clean", "size": "lg"} },
    { label: "Contact sheet · small", props: {"variant": "contact", "size": "sm"} },
  ],
  'split-slider': [
    { label: "Image left", props: {} },
    { label: "Image right · small", props: {"variant": "image-right", "size": "sm"} },
    { label: "Overlapping panel", props: {"variant": "overlap"} },
  ],
  'vertical-slider': [
    { label: "Dots rail", props: {} },
    { label: "Numbers · small", props: {"variant": "numbers", "size": "sm"} },
    { label: "Line rail · small", props: {"variant": "line", "size": "sm"} },
  ],
  'fullscreen-slider': [
    { label: "Slide", props: {"size": "sm"} },
    { label: "Fade", props: {"variant": "fade", "size": "sm"} },
    { label: "Zoom", props: {"variant": "zoom", "size": "sm"} },
  ],
  'polaroid-carousel': [
    { label: "White paper", props: {} },
    { label: "Cream · large", props: {"variant": "cream", "size": "lg"} },
    { label: "Dark · small", props: {"variant": "dark", "size": "sm"} },
  ],
  'parallax-slider': [
    { label: "Tall cards", props: {} },
    { label: "Wide · strong parallax", props: {"variant": "wide", "strength": 28} },
    { label: "Square · small", props: {"variant": "square", "size": "sm"} },
  ],
  'before-after-slider': [
    { label: "Circle handle", props: {} },
    { label: "Line · colour grading", props: {"variant": "line", "before": "/images/winery/hero.webp", "after": "/images/winery/hero.webp", "filter": "grayscale(1) contrast(0.9)", "beforeLabel": "Original", "afterLabel": "Graded"} },
    { label: "Pill · small", props: {"variant": "pill", "size": "sm", "start": 30} },
  ],
  'lightbox-carousel': [
    { label: "Grid", props: {} },
    { label: "Mosaic", props: {"variant": "mosaic", "size": "sm"} },
    { label: "Scrolling row · small", props: {"variant": "row", "size": "sm"} },
  ],
  'peek-carousel': [
    { label: "Dimmed neighbours", props: {} },
    { label: "Blurred · small", props: {"variant": "blur", "size": "sm"} },
    { label: "Scaled · no loop", props: {"variant": "scale", "loop": false} },
  ],
  'infinite-marquee-gallery': [
    { label: "Two rows", props: {} },
    { label: "Three rows · small · slow", props: {"rows": 3, "size": "sm", "speed": 60} },
    { label: "Single row · circles", props: {"rows": 1, "variant": "circle", "size": "sm"} },
  ],
  'masonry-carousel': [
    { label: "Caption on hover", props: {} },
    { label: "Zoom · small", props: {"variant": "zoom", "size": "sm"} },
    { label: "Plain · small", props: {"variant": "none", "size": "sm"} },
  ],
  'post-carousel': [
    { label: "Cards", props: {} },
    { label: "Overlay", props: {"variant": "overlay", "title": "Editor’s picks"} },
    { label: "Minimal · small", props: {"variant": "minimal", "size": "sm", "title": "More stories"} },
  ],
  'featured-post-slider': [
    { label: "Headlines beside", props: {} },
    { label: "Headlines below · autoplay 6 s", props: {"variant": "bottom", "interval": 6000, "size": "sm"} },
    { label: "Headlines over the photo", props: {"variant": "overlay"} },
  ],
  'news-ticker': [
    { label: "Marquee", props: {} },
    { label: "Flip one by one", props: {"variant": "flip", "label": "Update"} },
    { label: "Static · small", props: {"variant": "static", "size": "sm", "label": "New"} },
    { label: "Large", props: {"size": "lg", "speed": 45} },
  ],
  'story-carousel': [
    { label: "Gradient rings", props: {} },
    { label: "Solid rings · large", props: {"variant": "solid", "size": "lg"} },
    { label: "Squircle · small", props: {"variant": "square", "size": "sm"} },
  ],
  'category-post-rail': [
    { label: "Pills", props: {} },
    { label: "Underline · small", props: {"variant": "underline", "size": "sm"} },
    { label: "Segmented", props: {"variant": "segmented", "title": "Journal"} },
  ],
  'magazine-slider': [
    { label: "Classic", props: {} },
    { label: "Inverted paper", props: {"variant": "inverted", "size": "sm"} },
    { label: "Centered", props: {"variant": "centered", "size": "sm"} },
  ],
  'timeline-carousel': [
    { label: "Dots", props: {} },
    { label: "Big years · small", props: {"variant": "years", "size": "sm"} },
    { label: "Card markers", props: {"variant": "cards", "size": "sm"} },
  ],
  'quote-slider': [
    { label: "Centered", props: {} },
    { label: "Left aligned", props: {"variant": "left"} },
    { label: "Card · small", props: {"variant": "card", "size": "sm"} },
  ],
  'video-card-carousel': [
    { label: "Thumbnails", props: {} },
    { label: "Cinema", props: {"variant": "cinema", "title": "Featured films"} },
    { label: "Compact list cards", props: {"variant": "compact", "size": "lg", "title": "Up next"} },
  ],
  'product-carousel': [
    { label: "Cards", props: {} },
    { label: "Plain", props: {"variant": "plain", "title": "Recently viewed"} },
    { label: "Photo tiles · small", props: {"variant": "tile", "size": "sm", "title": "New in"} },
  ],
  'logo-carousel': [
    { label: "Marquee", props: {} },
    { label: "Static grid", props: {"variant": "grid", "title": "Our clients"} },
    { label: "Soft fade · large", props: {"variant": "fade", "size": "lg"} },
  ],
  'team-carousel': [
    { label: "Portrait with hover bio", props: {} },
    { label: "Round avatars · small", props: {"variant": "round", "size": "sm"} },
    { label: "Minimal", props: {"variant": "minimal", "title": "Our people"} },
  ],
  'event-carousel': [
    { label: "Stacked", props: {} },
    { label: "Side by side · Spanish dates", props: {"variant": "side", "locale": "es-ES", "title": "Próximos eventos"} },
    { label: "Ticket stub · small", props: {"variant": "ticket", "size": "sm"} },
  ],
  'onboarding-slider': [
    { label: "Card", props: {} },
    { label: "Phone frame", props: {"variant": "phone"} },
    { label: "Split", props: {"variant": "split", "finishLabel": "Create account"} },
  ],
  'range-slider': [
    { label: "Solid · bubble", props: {}, maxWidth: '460px' },
    { label: "Glass · currency · ticks", props: {"label": "Budget", "min": 0, "max": 5000, "step": 100, "value": 1200, "prefix": "€", "suffix": "", "ticks": 6, "variant": "glass"}, maxWidth: '460px' },
    { label: "Minimal · small", props: {"label": "Opacity", "variant": "minimal", "size": "sm"}, maxWidth: '460px' },
    { label: "Disabled · large", props: {"label": "Locked", "disabled": true, "size": "lg"}, maxWidth: '460px' },
  ],
  'dual-range-slider': [
    { label: "Price filter", props: {}, maxWidth: '460px' },
    { label: "Glass · years · large", props: {"label": "Year", "min": 1990, "max": 2027, "step": 1, "from": 2005, "to": 2020, "prefix": "", "variant": "glass", "size": "lg"}, maxWidth: '460px' },
    { label: "Minimal · small", props: {"variant": "minimal", "size": "sm", "label": "Distance", "prefix": "", "min": 0, "max": 50, "step": 1, "from": 5, "to": 25}, maxWidth: '460px' },
  ],
  'stepped-slider': [
    { label: "Dots", props: {}, maxWidth: '520px' },
    { label: "Bars · delivery", props: {"variant": "bars", "label": "Delivery", "value": 0, "stops": [{"label": "Standard", "detail": "3-5 days · free"}, {"label": "Express", "detail": "24 h · €6"}, {"label": "Same day", "detail": "Before 21:00 · €12"}]}, maxWidth: '520px' },
    { label: "Pills · small", props: {"variant": "pills", "size": "sm", "value": 2}, maxWidth: '520px' },
  ],
  'vertical-range-slider': [
    { label: "Equalizer faders", props: {} },
    { label: "LED meter mixer", props: {"label": "Mixer", "variant": "meter", "min": 0, "max": 100, "suffix": "%", "channels": [{"label": "Mic", "value": 72}, {"label": "Music", "value": 45}, {"label": "FX", "value": 30}]} },
    { label: "Pill volume · small", props: {"variant": "pill", "size": "sm", "label": "Volume", "min": 0, "max": 100, "suffix": "%", "channels": [{"label": "Master", "value": 80}]} },
  ],
  'gradient-value-slider': [
    { label: "Temperature", props: {}, maxWidth: '480px' },
    { label: "Spectrum (hue)", props: {"label": "Hue", "variant": "spectrum", "min": 0, "max": 360, "step": 1, "value": 200, "suffix": "°", "zones": [{"upTo": 60, "label": "Red–yellow"}, {"upTo": 180, "label": "Green–cyan"}, {"upTo": 300, "label": "Blue–violet"}, {"upTo": 360, "label": "Magenta"}]}, maxWidth: '480px' },
    { label: "Mono · small", props: {"variant": "mono", "size": "sm", "label": "Intensity", "min": 0, "max": 10, "step": 1, "value": 4, "suffix": "", "zones": [{"upTo": 3, "label": "Low"}, {"upTo": 7, "label": "Medium"}, {"upTo": 10, "label": "High"}]}, maxWidth: '480px' },
  ],
  'satisfaction-slider': [
    { label: "Face", props: {}, maxWidth: '520px' },
    { label: "Number scale", props: {"variant": "scale", "question": "How was your visit today?", "lowLabel": "Bad", "highLabel": "Great"}, maxWidth: '520px' },
    { label: "Minimal · small", props: {"variant": "minimal", "size": "sm", "value": 9, "question": "Rate our support"}, maxWidth: '520px' },
  ],
  'knob-slider': [
    { label: "Arc", props: {}, maxWidth: '200px' },
    { label: "Notch", props: {"label": "Resonance", "variant": "notch", "value": 30}, maxWidth: '200px' },
    { label: "Dots · dB · large", props: {"label": "Gain", "variant": "dots", "min": -12, "max": 12, "step": 0.5, "value": 3, "suffix": "dB", "size": "lg"}, maxWidth: '240px' },
    { label: "Small · disabled", props: {"label": "Locked", "size": "sm", "disabled": true}, maxWidth: '200px' },
  ],
};
