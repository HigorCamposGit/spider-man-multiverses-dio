# Multiverso Homem-Aranha — Projeto Interativo com HTML5, CSS3 e JavaScript

Projeto desenvolvido durante o bootcamp **Ri Happy — Front-end do Zero** da **Digital Innovation One (DIO)**, focado na construção de um layout rico com animações CSS, composição visual em camadas, carrossel 3D interativo e páginas temáticas dedicadas às versões cinematográficas do Homem-Aranha (**Tobey Maguire**, **Tom Holland** e **Andrew Garfield**).

## Demonstração e Repositório Base do Projeto
* **Página publicada (GitHub Pages):** [Acessar Multiverso Homem-Aranha](https://github.com/micheleambrosio/spider-man-multiverses-dio)
* **Código-fonte:** [Repositório no GitHub](https://github.com/micheleambrosio/spider-man-multiverses-dio)


## Sobre o Desafio
O objetivo central do desafio foi explorar técnicas avançadas de estilização e posicionamento em tela com CSS para criar uma experiência visual imersiva:

* **Composição e camadas:** uso de `position: relative`, `position: absolute` e `position: fixed`, controle de profundidade com `z-index`, sobreposição de blocos e fundos dinâmicos em tela cheia (`body::before` e vídeos em background).
* **Efeitos e animações CSS:** transições suaves (`transition`), `transform: scale(...)`, `filter: grayscale(100%)` nos cards fora de foco, `drop-shadow` nas imagens em destaque e `backdrop-filter` nas caixas de sinopse.
* **Carrossel 3D:** estrutura em perspectiva (`perspective: 3000px`, `transform-style: preserve-3d`, `rotateY` e `translateZ`) controlada por JavaScript para alternar entre os três universos.

## Tecnologias e Recursos Utilizados
* **HTML5:** marcação semântica (`<nav>`, `<main>`, `<section>` / blocos estruturados), codificação **UTF-8** (`<meta charset="UTF-8">`), atributos `alt` descritivos para acessibilidade e `rel="noopener noreferrer"` em links externos.
* **CSS3:**
  * Arquitetura modular separando `reset.css`, `global.css`, `estilo-principal.css`, `internal.css` e componentes em `assets/css/components/` (`_navigator.css`, `_pills.css`, `_link-button.css`, `_gallery.css`).
  * Variáveis CSS (`:root`) para paleta de cores, sobreposições, tipografia e tempos de transição.
  * Layout responsivo com unidades relativas (`rem`, `vh`, `vw`, `min()`), `object-fit` e *media queries*.
* **JavaScript (ES6+):** manipulação do DOM, eventos de `mouseenter` e `mouseleave` para troca dinâmica do plano de fundo e destaque do card, e controle da rotação 3D do carrossel carregado com `defer`.
* **Bibliotecas e fontes externas:** tipografia **Poppins** via Google Fonts e lightbox **Fancybox v4** para visualização ampliada das galerias de cenas.

## Estrutura de Pastas
```text
spider-man/
├── assets/
│   ├── css/
│   │   ├── components/
│   │   ├── estilo-principal.css
│   │   ├── global.css
│   │   ├── internal.css
│   │   └── reset.css
│   ├── images/
│   ├── scripts/
│   │   └── script.js
│   └── videos/
├── pages/
│   ├── andrew-garfield/
│   │   ├── spiderman1.html
│   │   └── spiderman2.html
│   ├── tobey-maguire/
│   │   ├── spiderman1.html
│   │   ├── spiderman2.html
│   │   └── spiderman3.html
│   └── tom-holland/
│       ├── spiderman1.html
│       ├── spiderman2.html
│       └── spiderman3.html
├── index.html
└── README.md
```

---

## 🤝 Conecte-se Comigo

<p align="center">
  <img src="https://github.com/HigorCamposGit.png" width="100px" style="border-radius: 50%;" alt="Foto de Higor de Campos" /><br />
  <b>Projeto atualizado por:</b> <a href="https://github.com/HigorCamposGit">Higor de Campos</a>
</p>

---