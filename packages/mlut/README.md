# My Little UI Toolkit #

<img alt="Logo" src="https://github.com/mlutcss/mlut/raw/master/docs/img/logo-full.png" width="350"/>

[![GitHub Actions Workflow Status](https://img.shields.io/github/actions/workflow/status/mlutcss/mlut/test.yml?branch=master)](https://github.com/mlutcss/mlut/actions/workflows/test.yml)
[![](https://img.shields.io/npm/v/@mlut/core.svg)](https://www.npmjs.com/package/@mlut/core)
![made-by-humans](https://img.shields.io/badge/made_by-humans-green)
[![X (formerly Twitter) Follow](https://img.shields.io/twitter/follow/mlutcss)](https://x.com/mlutcss)

<div style="display: flex; flex-wrap: wrap; gap: 8px">
<a style="display:inline-block;vertical-align:top" href="https://www.tinylaunch.com/launch/10127" target="_blank" rel="noopener"><img src="https://tinylaunch.com/tinylaunch_badge_1.svg" alt="TinyLaunch Badge" style="width:275px; vertical-align:top" /></a>
<a style="display:inline-block;vertical-align:top" href="https://microlaunch.net/p/mlut?utm_source=badge-winner-microlaunch&utm_medium=badge" target="_blank"><img src="https://wild-dust-0517.microlaunch.workers.dev/microlaunch-winner-badges/ml_gold_light_v4.svg" alt="Microlaunch - Launch, get feedback, exposure and first customers over a month" style="width:270px;vertical-align:top;"/></a>
<a style="display:inline-block;vertical-align:top" href="https://productradar.ru/product/mlut?utm_source=badge" target="_blank"><img src="https://productradar.ru/badge?period=week&amp;rank=2&amp;theme=black" alt="Награда Продукт недели #2 | Product Radar" style="width:272px;vertical-align:top; object-fit: initial; border: none; margin:0;"></a>
</div>

The best CSS framework for custom websites and creative coding. <br> Make CSS exciting again!

## Table of Contents

- [Features](#features)
	- 🔠 [Strong naming convention](#strong-naming-convention)
	- 🎨 [Almost arbitrary by design](#almost-arbitrary-by-design)
	- ✋ [Great ergonomics](#great-ergonomics)
	- 🧩 [Handy extension](#handy-extension)
	- 👀 [And also...](#and-also)
- [Structure](#structure)
	- [Library](#library)
	- [Tools](#tools)
	- [Addons](#addons)
- [Packages](#packages)
- [Getting Started](#getting-started)
	- [Installation](#installation)
	- [Usage](#usage)
- [Documentation](#documentation)
- [Articles](#articles)
- [What next](#what-next)
- [Acknowledgement](#acknowledgement)
- [License](#license)

<img alt="GIF animation with usage example" src="https://github.com/mlutcss/mlut/raw/master/docs/img/jit-demo.gif"/>

## Features

### Strong naming convention
❌ **Tailwindcss**:
- `justify-*`: content, items or self?
- `flex` => `display: flex`, but `flex-auto` => `flex: 1 1 auto;`
- `bg-none` - reset all background? Nope, only `background-image`

❌ **Tachyons**:
- `br-0` => `border-right-width: 0`, but `br1` => `border-radius:.125rem`
- `normal`: line-height, font-weight or letter-spacing?
- `b`: bottom, border or `display: block`? Nope, it is `font-weight:bold`!

✅ **mlut**:
- `Jc-c` => `justify-content: center`, `Js-c` => `justify-self: center`
- `Bdr` => `border-right: 1px solid`, `Bdrd1` => `border-radius: 1px`

[One algorithm](https://docs.mlut.style/section-concepts.html#kssref-concepts-naming) for all. If you know CSS, you almost know mlut.

### Almost arbitrary by design
- [values](https://docs.mlut.style/section-concepts.html#kssref-concepts-values): `.Ml-1/7` => `margin-left: -14.3%`
- [states](https://docs.mlut.style/section-concepts.html#kssref-concepts-states): `Bgc-red200_h,f` => `.Bgc-red200_h\,f:hover, .Bgc-red200_h\,f:focus {...}`
- [at-rules](https://docs.mlut.style/section-concepts.html#kssref-concepts-at_rules): `@:p-c,w>=80r_D-f` => `@media (pointer: coarse), (min-width: 90rem) {...}`

### Great ergonomics
Shorter class names:
```html
<!-- Tailwindcss -->
<div class="relative -bottom-px col-span-full col-start-1 row-start-2 h-px bg-(--cardBg)"></div>

<!-- mlut -->
<div class="Ps B-1 Gc1/-1 Gcs1 Grs2 H1 Bgc-$cardBg"></div>
```
Convenient syntax for complex values, states and at-rules. It is like Vim for CSS.
#### ❌ Tailwindcss:
- `[@media(any-hover:hover){&:hover}]:opacity-100`
- `text-[length:var(--myVar,1.3rem)]`
- `supports-[margin:1svw]:ml-[1svw]`

#### ✅ mlut:
- `@:ah_O1_h` => `@media (any-hover) { .\@\:ah_O1_h:hover { opacity: 1 } }`
- `Fns-$myVar?1.3` => `font-size: var(--ml-myVar, 1.3rem);`
- `@s_Ml1svw` => `@supports (margin-left: 1svw) { .\@s_Ml1svw { margin-left: 1svw } }`

### Handy extension
Add utilities, states and custom at-rules with few lines of code
```scss
@use 'mlut' as ml with (
  // add utilities
  $utils-data: (
    'utils': (
      'registry': (
        'Mil': margin-inline,
        'Ir': (
          'properties': image-rendering,
          'keywords': (
            'p': pixelated,
          ),
        ),
      ),
    ),
  ),

  // add states
  $utils-config: (
    'states': (
      'custom': (
        'are': '[aria-expanded=“true”]',
      ),
    ),
  ),
);

@include ml.apply('Mil-15_-are Ir-p');

// CSS

.Mil-15_-are[aria-expanded=“true”] {
  margin-inline: -15px;
}

.Ir-p {
  image-rendering: pixelated;
}
```

### And also...
- 💅️ Written in [Sass](https://www.sass-lang.com/) and includes all its benefits
- ⚡ **JIT** (on-demand) and **AOT** mods are available
- 🔧 **Fully customizable**: change tokens, utilities names and any settings
- ✨ **Easy to integrate** in existing project. No name collisions with your CSS in the most projects. Increasing specificity in [one line](https://docs.mlut.style/section-settings.html#kssref-settings-utils-other-up_specificity) or for [one](https://docs.mlut.style/section-concepts.html#kssref-concepts-states-special-tu) utility.

## Structure ##
- Sass tools
- opt-in CSS library
- Sass addons
- JIT engine

### Library ###
The library part of toolkit consists of:

- base styles - variables and generic CSS like reset, normalize etc.
- helpers - similar to utilities: the same universal, but more complex and can consist of several CSS rules

The library is **modular** and you can include only what you need

### Tools ###
Sass tools include:

- settings based on which the everything works 
- mixins and functions with which you can generate utilities and write styles

### Addons ###
Addons may contains any tools, settings and styles. Addons now at the **preview** stage and in the future be moved to separate packages

## Packages ##

| Package | Description |
| ---  | --- |
| [mlut](https://github.com/mlutcss/mlut/blob/master/packages/mlut) | The main package for working with CLI |
| [@mlut/core](https://github.com/mlutcss/mlut/blob/master/packages/core) | The mlut core that contains Sass tools, CSS library and JIT engine |
| [@mlut/plugins](https://github.com/mlutcss/mlut/blob/master/packages/plugins) | The mlut plugins for Rollup, Vite, Webpack and Eleventy |
| [@mlut/web](https://github.com/mlutcss/mlut/blob/master/packages/web) | The package that can be used on a web page |

## Getting Started ##
There are 2 ways to start using mlut:

- script on a web page
- CLI or plugin

### Installation ###

#### NPM ####
```
npm i mlut -D
```

#### CDN ####

```html
<script src="https://unpkg.com/@mlut/web" type="module"></script>
```

### Usage ###

#### Script ####

Add the mlut script to your page and just use classes in the markup:
```html
<div class="P2u Bd-s">
  <h1 class="Fns3r C-red">mlut web</h1>
  <p class="Fnst-i">CDN version is very useful for atomic CSS framework</p>
</div>
```
You can also use Sass config with the special `style` tag
```html
<style type="text/scss">
  @use "@mlut/core/tools" with (
    $breakpoints: (
      'xxl': 1600px,
    ),
  );
</style>
```

#### CLI ####
You can use the toolkit in 2 modes

- **JIT**: generate utilities on demand. The JIT engine scans your markup and generates only the utilities you use. This is current and recommended mode of working with mlut. Here you can use our CLI or a plugin for bundlers
- **AOT**: generate utilities using Sass tools only. You specify in the Sass configuration what utilities you want and the generator creates them (usually more than you need). This is legacу mode, but it is still working and supported. We have no plans to deprecate it for now

CLI for the JIT mode:
```
Usage:
  mlut [-i input.scss] [-o output.css] [--watch] [options...]

Options:
  -h, --help            Print this help message
  -i, --input           Input Sass file
  -o, --output          Output CSS file
  -w, --watch           Watch for changes and rebuild as needed
  -m, --minify          Generate minified CSS file
      --content         Paths to content with markup
      --autoprefixer    Add vendor prefixes to CSS properties. The 'autoprefixer' is required
      --no-merge-mq     Prevent merging of CSS media queries during minification
```

In the input sass file, you can customize mlut and write your own styles. Input file is optional, but if you use it, you must import mlut
```scss
@use 'mlut' with (
  $breakpoints: (
    'xxl': 1600px,
  ),
  $colors: (
    'red0': #f20,
  ),
);

.complex-block {
  // CSS
}
```
You can add the JIT options here too. Options must be a **valid JSON**, but single quotes is allowed. Paths will be resolved relative to the JIT engine working directory
```scss
@use 'mlut' with (
  $jit: (
    'output': 'src/assets/css/style.css',
    'content': [
      'src/**/*.ejs', 'src/assets/js/*.js'
    ]
  ),
);
```
To start the build process:
```
npx mlut -i src/assets/sass/style.scss -w
```
Add the compiled CSS to your page and use mlut utils!
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link href="/assets/css/style.css" rel="stylesheet">
  </head>
  <body class="M0">
    <h1 class="C-red Fnw800 P2u">
      Lorem Ipsum
    </h1>
  </body>
</html>
```

#### Plugins ####

mlut has a plugins for Rollup, Vite, Webpack and Eleventy. See details [here](https://docs.mlut.style/section-start.html#kssref-start-integrations)

## Documentation ##
Available [here](https://docs.mlut.style/) or can be run locally. Documentation is included in this repo and is generated using [KSS-node](https://github.com/kss-node/kss-node) from the comments in the sources

## Articles ##
- Atomic CSS Deep Dive: [EN](https://dev.to/mr150/atomic-css-deep-dive-1hee), [RU](https://habr.com/ru/articles/833712/)
- [mlut - a new word in the Utility-First CSS approach](https://dev.to/mr150/mlut-a-new-word-in-the-utility-first-css-approach-gbl)
- Interactive lesson: [EN](https://htmlacademy.org/tutorials/17), [RU](https://htmlacademy.ru/demos/183/step/17)
- Man or boy test in CSS: [EN](https://javascript.plainenglish.io/man-or-boy-test-in-css-9c343c6817c8), [RU](https://tproger.ru/articles/man-or-boy-test-v-css)
- CSS counters in Atomic CSS — Part 1: [EN](https://blog.stackademic.com/css-counters-in-atomic-css-part-1-51c4127c5aab), [RU](https://tproger.ru/articles/css-counters-v-podhode-atomic-css---chast-1)
- CSS counters in Atomic CSS — Part 2: [EN](https://blog.stackademic.com/css-counters-in-atomic-css-part-2-d6fca66ce974), [RU](https://tproger.ru/articles/css-counters-v-podhode-atomic-css---chast-2)
- How to combine utilities and handwritten styles in Atomic CSS?: [EN](https://dev.to/ramimak/how-to-combine-utilities-and-handwritten-styles-in-atomic-css-95e), [RU](https://habr.com/ru/articles/990428/)
- How Atomic CSS and Functional Programming Are Related: [EN](https://www.freecodecamp.org/news/atomic-and-functional-css/), [RU](https://tproger.ru/articles/kak-svyazany-atomic-css-i-funkcionalnoe-programmirovanie)
- Atomic CSS - layout and ease of being: [RU](https://habr.com/ru/articles/981714/)
- How to make one plugin for all frontend bundlers at once: [RU](https://habr.com/ru/articles/856028/)
- I hired a junior dev for my open source project. This is what happened: [RU](https://habr.com/ru/articles/962468/)

## What next? ##
- multiple gradients
- first-class pseudoselectors with arguments like `has()`
- performance optimization
- plugins for editors and IDEs with hints and autocompletion
- and much more!

## Acknowledgement ##
- [CSS](https://www.w3.org/Style/CSS/)
- [Emmet](https://github.com/emmetio)
- [ACSS](https://acss.io/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Tachyons](https://tachyons.io/)

## License ##
MIT
		
