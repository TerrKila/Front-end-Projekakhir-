@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,600;1,9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

:root {
  --font-display: 'Fraunces', serif;
  --font-body: 'Plus Jakarta Sans', sans-serif;
  --green: #102619;
  --green-light: #1d3825;
  --cream: #f8e8d9;
  --peach: #f1d4c2;
  --brown: #563124;
  --muted: #8c7c70;
  --line: #eadfd6;
  --shadow: 0 14px 35px #3c21151c;
  --tn-green: var(--green);
  --tn-brown: var(--brown);
  --tn-cream: var(--cream);
  --tn-peach: var(--peach);
  font-family: var(--font-body);
  color: #28231f;
  background: var(--cream);
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: var(--font-body);
}

button,
input,
textarea,
select {
  font: inherit;
}

button,
a {
  -webkit-tap-highlight-color: transparent;
}

button {
  cursor: pointer;
}

a {
  color: inherit;
  text-decoration: none;
}

h1,h2,h3,h4,.tn-site h1,.tn-site h2,.tn-site h3 {
  font-family: var(--font-display);
}

h1 i,h2 i,h3 i,.tn-site h1 i,.tn-site h2 i,.tn-site h3 i {
  font-family: var(--font-display);
  font-style: italic;
  font-weight: 600;
}

p,span,a,button,input,textarea,select,label {
  font-family: var(--font-body);
}

.customer-site,.tn-site {
  background: var(--cream);
  color: var(--brown);
  font-family: var(--font-body);
  overflow: hidden;
}


.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 12px 17px;
  border: 0;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 700;
  transition: .2s;
}

.btn:hover {
  transform: translateY(-2px);
}

.btn-small {
  padding: 10px 15px;
  font-size: 10px;
}

.btn-brown {
  background: var(--brown);
  color: white;
}

.btn-dark {
  background: var(--green);
  color: var(--cream);
}

.btn-cream {
  background: var(--cream);
  color: var(--brown);
}

.btn-outline-cream {
  background: transparent;
  border: 1px solid var(--cream);
  color: var(--cream);
}

.full {
  width: 100%;
}


.tn-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 40px;
  padding: 11px 20px;
  border: 0;
  border-radius: 30px;
  font-size: 11px;
  font-weight: 700;
  transition: .2s;
}

.tn-pill:hover {
  transform: translateY(-2px);
}

.tn-pill--brown {
  background: var(--brown);
  color: var(--cream);
}

.tn-pill--cream {
  background: var(--cream);
  color: var(--green);
}

.tn-pill--outline {
  background: transparent;
  border: 1px solid var(--cream);
  color: var(--cream);
}


.tn-nav {
  position: absolute;
  z-index: 10;
  inset: 0 0 auto;
  height: 86px;
  padding: 0 max(calc((100vw - 1180px) / 2), 5%);
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(
    180deg,
    rgba(14, 37, 21, 0.90) 0%,
    rgba(14, 37, 21, 0.76) 70%,
    rgba(14, 37, 21, 0.58) 100%
  )!important;
  gap: 28px;
  box-shadow: 0 3px 18px rgba(20, 24, 15, 0.25);
  backdrop-filter: blur(8px);
}

.tn-nav__brand img {
  display: block;
  height: 36px;
  width: auto;
  object-fit: contain;
}

.tn-nav nav {
  display: flex;
  align-items: center;
  gap: clamp(16px, 2.5vw, 35px);
  margin-left: auto;
  margin-right: auto;
  padding: 0 20px;
}

.tn-nav nav a {
  color: var(--cream);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .06em;
  transition: .2s;
}

.tn-nav nav a:hover {
  color: #a47758;
}

.tn-nav__actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.tn-nav__logo {
  height: auto;
  width: 78px;
  object-fit: contain;
  margin-right: 4px;
}

 .tn-pill--brown {
  background: #f1e6d2;
  color: #31523b;
  border: 1px solid rgba(241, 230, 210, 0.35);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
  transition: 
    background 0.25s ease,
    color 0.25s ease,
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.tn-nav__cart:hover,.tn-pill--brown:hover {
  background: #31523b;
  color: #f1e6d2;
  border-color: #a8b98a;
  transform: translateY(-3px);
  box-shadow: 0 7px 18px rgba(0, 0, 0, 0.25);
}

 .tn-pill--brown:active {
  transform: translateY(-1px);
}


.tn-nav__cart{
  position: relative;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #f1e6d2;
  color: #31523b;
  border: 1px solid rgba(241, 230, 210, 0.35);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
  transition: 
    background 0.25s ease,
    color 0.25s ease,
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.tn-nav__cart em {
  position: absolute;
  top: -5px;
  right: -5px;
  min-width: 17px;
  height: 17px;
  padding: 0 4px;
  border-radius: 20px;
  background: #e8b04a;
  color: #2b170d;
  font: 700 10px/17px var(--font-body);
  text-align: center;
}


.tn-hero {
  position: relative;
  display: flex;
  align-items: flex-start;
  min-height: 680px;
  height: min(780px, 100vh);
  max-height: 850px;
  overflow: hidden;
  background: url('/assets/Heros-bg.jpg') center/cover no-repeat;
}

.tn-hero__green { display: none; }
.tn-hero__overlay {
  position: absolute;
  inset: 0;
  
}
.tn-hero__copy {
  position: relative;
  z-index: 2;
  top: auto;
  left: auto;
  max-width: 540px;
  margin-left: max(calc((100vw - 1180px) / 2), 7%);
  padding: 105px 20px 0 0;
  color: var(--cream);
}
.tn-hero__eyebrow, .tn-section-eyebrow {
  display: block;
  margin-bottom: 15px;
  color: #d3b18e;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: .2em;
}

.tn-hero h1 {
  margin: 0;
  color: var(--cream);
  font-size: clamp(38px, 4.2vw, 54px);
  font-weight: 600;
  line-height: 1.06;
  letter-spacing: -.045em;
}

.tn-hero h1 i {
  display: block;
  margin-top: 6px;
  color: #e9c9a9;
}

.tn-hero__copy p {
  max-width: 410px;
  margin: 14px 0 22px;
  color: #f8e8d9;
  font-size: 13px;
  line-height: 1.75;
}
.tn-hero__ctas { display: flex; flex-wrap: wrap; gap: 12px; }
.tn-hero__splash, .tn-hero__drink { position: absolute; pointer-events: none; }
.tn-hero__splash--green { z-index: 2; left: -4%; bottom: 2%; width: 46%; }
.tn-hero__splash--coffee { z-index: 2; right: -3%; bottom: -2%; width: 42%; }
.tn-hero__drink--coffee {
  z-index: 3;
  left: 22%;
  bottom: 4%;
  width: min(24%, 300px);
  transform: rotate(14deg);
  filter: drop-shadow(0 24px 30px #0006);
}
.tn-hero__drink--matcha {
  z-index: 3;
  left: 54%;
  top: 22%;
  width: min(26%, 330px);
  transform: rotate(-6deg);
  filter: drop-shadow(0 24px 30px #0004);
}
.tn-hero__bottom {
  position: absolute;
  z-index: 2;
  right: 7%;
  bottom: 25px;
  left: 7%;
  display: flex;
  justify-content: space-between;
  gap: 15px;
  color: #f8e8d9c9;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: .15em;
}

.tn-section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 25px;
  margin-bottom: 38px;
}
.tn-section-heading h2 {
  margin: 0;
  color: var(--green);
  font-size: clamp(32px, 4vw, 49px);
  line-height: 1.2;
}
.tn-section-heading h2 i, .tn-contact h2 i { color: #916448; }
.tn-section-heading p {
  margin: 10px 0 0;
  color: #897568;
  font-size: 13px;
  line-height: 1.9;
}
.tn-text-link {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  gap: 8px;
  color: var(--brown);
  font-size: 11px;
  font-weight: 700;
}
.tn-text-link:hover { color: #9a6b4e; }

.tn-popular, .tn-menu, .tn-contact {
  padding: clamp(60px, 8vw, 95px) max(calc((100vw - 1180px) / 2), 5%);
}

.tn-popular,.tn-menu {
  background: #F8E8D9;
  position: relative;
  isolation: isolate;
  background-image:
    radial-gradient(circle at 8% 20%, #c49a7130 2px, transparent 3px),
    radial-gradient(circle at 92% 75%, #c49a7130 2px, transparent 3px);
  background-size: 34px 34px, 42px 42px;
}


.tn-popular::before,
.tn-menu::before {
  content: "";
  position: absolute;
  z-index: -1;
  width: 180px;
  height: 180px;
  border: 1px solid #b68b6533;
  border-radius: 50%;
  pointer-events: none;
}

.tn-popular::before {
  top: 15%;
  right: -90px;
  box-shadow: 0 0 0 18px #b68b6510, 0 0 0 36px #b68b6508;
}

.tn-menu::before {
  bottom: 10%;
  left: -90px;
  box-shadow: 0 0 0 18px #b68b6510, 0 0 0 36px #b68b6508;
}

.tn-section-divider {
  height: 150px;
  background: var(--green);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 22px;
  color: #D7DFBD;
  position: relative;
}

.tn-section-divider span {
  font-size: 18px;
  color:  #D7DFBD;
}

.section-divider_name {
  height: 150px; 
  width: 150px; 
  object-fit: contain; 
}

.tn-section-divider i {
  display: block;
  width: 65px;
  height: 1px;
  background: #b68b6570;
}

.tn-section-heading--menu { 
  margin-bottom: 25px; }

.tn-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 22px;
}
.tn-popular__item { 
  position: relative; min-width: 0; }
.tn-popular__label {
  position: absolute;
  z-index: 3;
  top: 17px;
  left: 17px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 7px 10px;
  border-radius: 30px;
  background: #f5e6d5;
  color: #76502f;
  font-size: 9px;
  font-weight: 700;
  box-shadow: 0 3px 10px #0002;
}
.tn-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  height: 100%;
  padding: 12px;
  overflow: hidden;
  border-radius: 15px;
  background: #513326;
  color: var(--cream);
  box-shadow: 0 10px 25px #3e251b20;
  transition: transform .25s, box-shadow .25s;
}
.tn-card--brown { background: var(--brown); }
.tn-card--green { background: var(--green); }
.tn-card:hover { transform: translateY(-5px); box-shadow: 0 16px 30px #3e251b2b; }
.tn-card__photo {
  overflow: hidden;
  aspect-ratio: 1;
  border-radius: 9px;
}
.tn-card__photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .4s ease;
}
.tn-card:hover .tn-card__photo img { transform: scale(1.06); }
.tn-card h3 {
  min-height: 42px;
  margin: 14px 0 0;
  color: var(--cream);
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 600;
  line-height: 1.25;
}
.tn-card__rating {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 5px;
  color: #e8b04a;
  font-size: 10px;
}
.tn-card__rating span { color: #f8e8d9aa; }
.tn-card p {
  flex: 1;
  min-height: 48px;
  margin: 8px 0 12px;
  color: #f8e8d9cc;
  font-size: 11px;
  line-height: 1.65;
}
.tn-card__price { font-size: 13px; font-weight: 800; }
.tn-card__actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #ffffff25;
}
.tn-stepper { display: flex; align-items: center; gap: 8px; font-size: 12px; }
.tn-stepper button, .tn-card__add {
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: var(--cream);
  color: var(--brown);
}
.tn-stepper button { width: 22px; height: 22px; padding: 0; }
.tn-card__add { width: 33px; height: 33px; cursor: pointer; }
.tn-card__add:hover { background: white; }


.tn-popular .tn-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px;
}

.tn-popular .tn-card,
.tn-popular .tn-card--brown,
.tn-popular .tn-card--green {
  background: #fffaf5;
  color: var(--brown);
}

.tn-popular .tn-card {
  border: 1px solid #eadfd6;
  border-radius: 18px;
  box-shadow: 0 10px 25px #3e251b12;
}

.tn-popular .tn-card__photo {
  aspect-ratio: 4 / 3;
  border-radius: 13px;
}

.tn-popular .tn-card h3 {
  min-height: auto;
  color: var(--green);
  font-size: 22px;
}

.tn-popular .tn-card p { min-height: auto; color: #897568; }
.tn-popular .tn-card__price { color: var(--brown); }
.tn-popular .tn-card__actions { border-color: var(--line); }

.tn-popular .tn-stepper { color: var(--brown); }

.tn-popular .tn-stepper button,
.tn-popular .tn-card__add {
  background: var(--green);
  color: white;
}

.tn-popular .tn-card__add:hover { background: var(--green-light); }

@media (max-width: 720px) {
  .tn-popular .tn-grid { gap: 13px; }
  .tn-popular .tn-card { padding: 9px; }
  .tn-popular .tn-card h3 { font-size: 14px; }
}

.tn-filters {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 9px;
  margin: 0 0 30px;
}
.tn-filters button {
  padding: 10px 19px;
  border: 1px solid #d9c4b3;
  border-radius: 30px;
  background: transparent;
  color: #725543;
  font-size: 11px;
  font-weight: 700;
  transition: .2s;
}
.tn-filters button:hover { border-color: var(--green); }
.tn-filters button.active { border-color: var(--green); background: var(--green); color: var(--cream); }
.tn-menu__note {
  margin: 28px 0 0;
  color: #9a8777;
  font-size: 10px;
  text-align: center;
}
.tn-empty-menu { 
  padding: 40px 0; color: #897568; font-size: 13px; text-align: center; }

.tn-about {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 50px;
  min-height: 390px;
  padding: 80px max(calc((100vw - 1180px) / 2), 7%);
  background: var(--green);
  color: var(--cream);
}
.tn-about::before { display: none; }
.tn-about__copy { max-width: 650px; margin: 0; }
.tn-about__copy .tn-section-eyebrow { color: #d3b18e; }
.tn-about h2 {
  max-width: 600px;
  margin: 0;
  color: var(--cream);
  font-size: clamp(32px, 4vw, 48px);
  line-height: 1.2;
}
.tn-about h2 i { color: #e9c9a9; }
.tn-about p {
  max-width: 560px;
  margin: 20px 0 27px;
  color: #e0d4c4;
  font-size: 13px;
  line-height: 1.9;
}
.tn-about__decoration {
  position: relative;
  isolation: isolate;
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;

  width: 340px;
  height: 340px;
  padding: 42px;

  
  border: 1px solid rgba(49, 82, 59, 0.18);
  border-radius: 28px;

  background: linear-gradient(
    145deg,
    #e0e8d1 0%,
    #cbd9b7 55%,
    #b5c99d 100%
  );

  box-shadow:
    0 18px 40px rgba(32, 60, 43, 0.16),
    inset 0 1px 0 rgba(255, 255, 255, 0.5);

  text-align: center;
}

.tn-about__decoration::before {
  content: "";
  position: absolute;
  z-index: -1;

  width: 285px;
  height: 285px;

  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  border: 1.5px solid rgba(49, 82, 59, 0.35);
  border-radius: 50%;

  pointer-events: none;
}

.tn-about__decoration img {
  position: relative;
  z-index: 2;
  display: block;

  width: 260px !important;
  max-width: none !important;
  height: auto !important;
  max-height: none !important;

  object-fit: contain;
  transform: scale(1.5);
  filter: drop-shadow(0 5px 8px rgba(32, 45, 28, 0.2));
}
.tn-about__decoration span {
  position: relative;
  z-index: 2;
  max-width: 250px;
  color: #294832;
  font-family: var(--font-display);
  font-size: 19px;
  font-style: italic;
  font-weight: 700;
  line-height: 1.5;
}

.tn-contact {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  align-items: center;
  gap: 40px;
  background: #f1dfd0;
}
.tn-contact h2 {
  margin: 0;
  color: var(--green);
  font-size: clamp(32px, 4vw, 49px);
  line-height: 1.2;
}
.tn-contact p {
  max-width: 420px;
  margin: 14px 0 24px;
  color: #806d5e;
  font-size: 13px;
  line-height: 1.9;
}
.tn-contact__card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 30px;
  border-radius: 16px;
  background: var(--green);
  color: var(--cream);
  box-shadow: 0 15px 30px #10261925;
}
.tn-contact__card h3 { margin: 0; color: var(--cream); font-size: 19px; font-weight: 800; }
.tn-contact__card p { margin: 0 0 6px; color: #d8cfc2; font-size: 13px; }
.tn-contact__card span { display: flex; align-items: center; gap: 8px; color: #f4e7d9; font-size: 11px; }

.tn-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  padding: 25px max(calc((100vw - 1180px) / 2), 5%);
  background: #0b1c11;
  color: var(--cream);
  font-size: 12px;
}
.tn-footer img { height: 28px; }
.tn-footer span, .tn-footer small, .tn-footer button { font-family: var(--font-body); }
.tn-footer button { border: 0; background: none; color: inherit; cursor: pointer; }

.tn-chat-fab, .chat-fab {
  position: fixed;
  right: 22px;
  bottom: 22px;
  z-index: 30;
  display: grid;
  place-items: center;
  width: 54px;
  height: 54px;
  border: 0;
  border-radius: 50%;
  background: var(--brown);
  color: var(--cream);
  box-shadow: 0 8px 22px #2b170d55;
}
.tn-chat, .chat-panel {
  position: fixed;
  right: 22px;
  bottom: 90px;
  z-index: 31;
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 340px;
  height: 460px;
  max-width: calc(100vw - 32px);
  padding: 12px;
  overflow: hidden;
  border-radius: 14px;
  background: #fffaf5;
  box-shadow: 0 20px 50px #27170e35;
}
.tn-chat__close, .icon-btn {
  display: grid;
  place-items: center;
  align-self: flex-end;
  border: 0;
  background: transparent;
  color: inherit;
  padding: 6px;
}
.tn-chat__close {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--cream);
  color: var(--brown);
}
.tn-chat__messages, .chat-messages {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
  padding: 4px 2px;
}
.tn-bubble, .bubble {
  max-width: 88%;
  padding: 10px 13px;
  border-radius: 12px;
  background: #efe6dc;
  color: #4c3d32;
  font-size: 11px;
  line-height: 1.6;
}
.tn-bubble small { display: block; margin-bottom: 3px; color: #8a6b55; font-size: 9px; }
.tn-bubble--bot, .bubble.bot { align-self: flex-start; border-bottom-left-radius: 3px; }
.tn-bubble--user, .bubble.user { align-self: flex-end; border-bottom-right-radius: 3px; background: #294832; color: white; }
.tn-chat__compose, .chat-compose {
  display: flex;
  align-items: center;
  gap: 8px;
}
.tn-chat__compose div {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 8px;
  height: 42px;
  padding: 0 12px;
  border-radius: 12px;
  background: var(--cream);
  color: var(--brown);
}
.tn-chat__compose input, .chat-compose input {
  flex: 1;
  min-width: 0;
  padding: 10px 13px;
  border: 1px solid #e4d8cd;
  border-radius: 30px;
  outline: 0;
  background: white;
  font-size: 11px;
}
.tn-chat__compose input { border: 0; background: transparent; }
.tn-chat__compose button, .chat-compose button {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 50%;
  background: var(--green);
  color: white;
}
.chat-panel header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px;
  background: var(--green);
  color: white;
}
.chat-avatar {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #d9c2a5;
  color: #3a2a20;
}
.chat-panel header b { font-size: 12px; }
.chat-panel header small { display: block; margin-top: 4px; color: #d8d0bd; font-size: 9px; }
.chat-panel header .icon-btn { margin-left: auto; color: white; }
.chat-panel header small i, .live-pill i {
  display: inline-block;
  width: 6px;
  height: 6px;
  margin-right: 5px;
  border-radius: 50%;
  background: #80c58c;
}
.chat-disclaimer { padding-bottom: 9px; color: #a29385; font-size: 8px; text-align: center; }

.drawer-backdrop, .modal-backdrop, .detail-backdrop {
  position: fixed;
  z-index: 40;
  inset: 0;
  background: #170f0fc2;
  opacity: 0;
  visibility: hidden;
  transition: .25s;
}
.drawer-backdrop.show { opacity: 1; visibility: visible; }
.cart-drawer {
  position: fixed;
  z-index: 41;
  top: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  width: min(440px, 100%);
  height: 100dvh;
  padding: 27px;
  background: #fff9f3;
  transform: translateX(105%);
  transition: .3s;
}
.cart-drawer.open { transform: translateX(0); }
.drawer-head, .detail-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--line);
}
.drawer-head small, .detail-head small {
  color: #9a7c67;
  font-size: 9px;
  letter-spacing: .18em;
}
.drawer-head h2 {
  margin: 5px 0 0;
  color: var(--green);
  font: 600 25px var(--font-display);
}
.drawer-head h2 span { color: #a28d7e; font: 12px var(--font-body); }
.empty-cart {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #b29d8c;
}
.empty-cart h3 { margin: 17px 0 5px; color: #49382d; font: 600 20px var(--font-display); }
.empty-cart p { font-size: 11px; }
.cart-items { flex: 1; overflow: auto; padding: 10px 0; }
.cart-line {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 0;
  border-bottom: 1px solid var(--line);
}
.cart-line img { width: 62px; height: 70px; border-radius: 8px; object-fit: cover; }
.cart-line-info { flex: 1; min-width: 0; }
.cart-line-info b { display: block; color: #433229; font: 600 13px var(--font-display); }
.cart-line-info small { display: block; margin-top: 4px; color: #9c7b64; font-size: 10px; }
.cart-line > strong { font-size: 11px; }
.qty-control { display: flex; align-items: center; gap: 10px; margin-top: 8px; }
.qty-control button {
  display: grid;
  place-items: center;
  width: 23px;
  height: 23px;
  border: 1px solid #d9c8ba;
  border-radius: 50%;
  background: transparent;
  color: #604432;
}
.qty-control span { font-size: 11px; }
.cart-summary { padding-top: 18px; border-top: 1px solid var(--line); }
.cart-summary > div, .checkout-total { display: flex; align-items: center; justify-content: space-between; }
.cart-summary > div { font-size: 12px; }
.cart-summary > small { display: block; margin: 7px 0 16px; color: #a08e80; font-size: 9px; }
.bulk-note { color: #966039; font-size: 10px; line-height: 1.5; }

.modal-backdrop {
  display: grid;
  place-items: center;
  padding: 20px;
}
.modal-backdrop.show { opacity: 1; visibility: visible; }
.checkout-modal {
  position: relative;
  width: min(450px, 100%);
  padding: 32px;
  border-radius: 15px;
  background: #fff9f3;
  box-shadow: var(--shadow);
}
.modal-close {
  position: absolute;
  top: 13px;
  right: 17px;
  border: 0;
  background: transparent;
  color: #8e7766;
  font-size: 25px;
}
.checkout-modal h2 { margin: 0 0 5px; color: var(--green); font: 600 28px var(--font-display); }
.muted { margin: 0 0 20px; color: #9a897b; font-size: 11px; }
.checkout-modal label {
  display: block;
  margin: 13px 0;
  color: #6f5a4b;
  font-size: 10px;
  font-weight: 700;
}
.checkout-modal label small { color: #9c8b7d; font-weight: 400; }
.checkout-modal input, .checkout-modal textarea {
  display: block;
  width: 100%;
  margin-top: 7px;
  padding: 11px;
  border: 1px solid #e3d5c9;
  border-radius: 7px;
  outline-color: #8b694e;
  background: white;
  font-size: 11px;
}
.checkout-modal textarea { min-height: 70px; resize: vertical; }
.checkout-total {
  margin: 8px 0 13px;
  padding: 15px 0;
  border-top: 1px solid var(--line);
  font-size: 12px;
}
.checkout-total b { color: var(--green); font-size: 17px; }
.toast-success {
  position: fixed;
  z-index: 60;
  bottom: 24px;
  left: 50%;
  display: flex;
  align-items: center;
  gap: 9px;
  max-width: calc(100% - 24px);
  padding: 13px 18px;
  transform: translateX(-50%);
  border-radius: 9px;
  background: #183d28;
  color: white;
  box-shadow: var(--shadow);
  font-size: 11px;
}
.toast-success button { margin-left: 8px; border: 0; background: transparent; color: white; font-size: 18px; }
.payment-modal { text-align: center; }
.payment-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 68px;
  height: 68px;
  margin: 22px auto;
  border-radius: 50%;
  background: var(--peach);
  color: var(--brown);
}
.payment-modal .checkout-total { text-align: left; }
.payment-notice {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin: 20px 0;
  padding: 14px;
  border-radius: 12px;
  background: #fff1dc;
  color: #765020;
  font-size: 13px;
  line-height: 1.6;
  text-align: left;
}
.payment-notice svg { flex-shrink: 0; }
.payment-error { margin: 10px 0; color: #b42318; font-size: 13px; }
.payment-modal .btn:disabled, .checkout-modal .btn:disabled { opacity: .6; cursor: not-allowed; }
.owner-shortcut {
  position: fixed;
  z-index: 8;
  bottom: 18px;
  left: 18px;
  padding: 8px 13px;
  border: 0;
  border-radius: 30px;
  background: #14291b;
  color: white;
  font-size: 10px;
  opacity: .82;
}

.owner-login-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 24px;
  background: var(--cream);
}
.owner-login-card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;
  max-width: 420px;
  padding: 36px;
  border-radius: 18px;
  background: #fffaf5;
  box-shadow: var(--shadow);
}
.owner-login-card h1 {
  margin: 0;
  color: var(--green);
  font: 600 30px var(--font-display);
  text-align: center;
}
.owner-login-card > p { margin: 0 0 12px; color: var(--muted); text-align: center; }
.owner-login-card label { font-weight: 600; }
.owner-login-card input {
  width: 100%;
  padding: 13px;
  border: 1px solid var(--line);
  border-radius: 9px;
}
.owner-login-card button {
  padding: 13px;
  border: 0;
  border-radius: 9px;
  background: var(--green);
  color: white;
  font: 700 13px var(--font-body);
}
.owner-login-card button:last-child { background: transparent; color: var(--green); }
.owner-login-error { color: #b42318; font-size: 14px; }

.owner-app {
  display: flex;
  min-height: 100vh;
  background: #f6f5f1;
  color: #282d27;
}
.owner-sidebar {
  position: fixed;
  z-index: 10;
  inset: 0 auto 0 0;
  display: flex;
  flex-direction: column;
  width: 245px;
  padding: 27px 17px;
  background: #11271a;
  color: #e8e2d5;
}
.owner-brand {
  display: grid;
  grid-template-columns: 42px 1fr;
  align-items: center;
  margin: 2px 7px 46px;
}
.owner-brand span {
  display: grid;
  grid-row: span 2;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: #e8d6c2;
  color: #583a29;
  font-size: 19px;
}
.owner-brand b { font: 600 17px var(--font-display); }
.owner-brand small { margin-top: 3px; color: #b8bcae; font-size: 8px; letter-spacing: .18em; }
.owner-menu-label { margin: 0 10px 12px; color: #879787; font-size: 8px; letter-spacing: .2em; }
.owner-sidebar > button, .owner-sidebar-bottom > button {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 2px 0;
  padding: 12px 13px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #b8c0b6;
  font-size: 11px;
  text-align: left;
}
.owner-sidebar > button svg, .owner-sidebar-bottom > button svg { width: 17px; height: 17px; }
.owner-sidebar > button.selected { background: #294331; color: white; }
.owner-sidebar > button em {
  margin-left: auto;
  padding: 3px 7px;
  border-radius: 20px;
  background: #d9b78d;
  color: #3b2c20;
  font-size: 9px;
  font-style: normal;
}
.owner-sidebar-bottom { margin-top: auto; }
.owner-help { margin: 0 3px 15px; padding: 15px; border-radius: 10px; background: #203b2a; }
.owner-help span { font-size: 10px; font-weight: 700; }
.owner-help p { color: #c1c7bd; font-size: 9px; line-height: 1.5; }
.owner-help a { color: #e3c49e; font-size: 9px; }

.owner-main {
  display: flex;
  flex-direction: column;
  width: calc(100% - 245px);
  min-height: 100vh;
  margin-left: 245px;
  padding: 0 42px;
}
.owner-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 91px;
  border-bottom: 1px solid #e9e7e1;
}
.owner-topbar > div:first-child small { color: #9a9d92; font-size: 8px; letter-spacing: .16em; }
.owner-topbar h1 { margin: 5px 0; color: #26382b; font: 600 21px var(--font-display); }
.owner-top-actions { display: flex; align-items: center; gap: 18px; }
.owner-top-actions .icon-btn { color: #6e786d; }
.notification-btn { position: relative; border: 0; background: transparent; color: #657164; }
.notification-btn i {
  position: absolute;
  top: 1px;
  right: 1px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #c1784f;
}
.owner-profile { display: flex; align-items: center; gap: 9px; padding-left: 18px; border-left: 1px solid #e5e2db; }
.owner-profile > div {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #d8e0d3;
  color: #38523c;
  font-size: 10px;
  font-weight: 700;
}
.owner-profile b, .owner-profile small { display: block; }
.owner-profile b { font-size: 10px; }
.owner-profile small { margin-top: 3px; color: #999b91; font-size: 9px; }

.owner-welcome, .owner-page-intro {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  margin: 34px 0 23px;
}
.owner-welcome span { color: #9d876f; font-size: 8px; letter-spacing: .2em; }
.owner-welcome h2, .owner-page-intro h2 { margin: 7px 0; color: #203a28; font: 600 26px var(--font-display); }
.owner-welcome p, .owner-page-intro p { margin: 0; color: #888d82; font-size: 11px; }
.owner-welcome .btn { font-size: 10px; }
.owner-page-intro { margin-top: 35px; }
.live-pill { padding: 8px 12px; border-radius: 20px; background: #eaf1e8; color: #58745a; font-size: 9px; }

.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; margin-bottom: 24px; }
.stat-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 18px;
  border: 1px solid #eeece5;
  border-radius: 10px;
  background: white;
  box-shadow: 0 4px 12px #252c1a06;
}
.stat-icon {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  margin-bottom: 15px;
  border-radius: 8px;
  background: #edf1e9;
  color: #4e6a50;
}
.stat-icon svg { width: 16px; }
.stat-card > span { color: #888f83; font-size: 9px; }
.stat-card > b { margin: 6px 0; color: #243a2a; font: 600 21px var(--font-display); }
.stat-card > small { color: #a4a69e; font-size: 8px; }

.owner-content-card {
  padding: 22px;
  border: 1px solid #eceae3;
  border-radius: 11px;
  background: white;
  box-shadow: 0 4px 15px #252c1a06;
}
.card-title-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 15px; }
.card-title-row h3 { margin: 0; color: #293a2d; font: 600 17px var(--font-display); }
.card-title-row p { margin: 5px 0 0; color: #92958a; font-size: 9px; }
.text-link {
  display: flex;
  align-items: center;
  gap: 7px;
  border: 0;
  background: transparent;
  color: #60745f;
  font-size: 10px;
}
.text-link svg { transform: rotate(180deg); }
.owner-footer {
  display: flex;
  justify-content: space-between;
  margin-top: auto;
  padding: 25px 0 18px;
  color: #9b9e93;
  font-size: 9px;
}
.stats-inline {
  display: flex;
  gap: 0;
  margin-bottom: 18px;
  padding: 15px 0;
  border: 1px solid #eeece5;
  border-radius: 10px;
  background: white;
}
.stats-inline > div {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;
  padding: 0 20px;
  border-right: 1px solid #eeece5;
}
.stats-inline > div:last-child { border: 0; }
.stats-inline b { color: #293e2d; font: 600 18px var(--font-display); }
.stats-inline span { color: #8f958a; font-size: 9px; }

.orders-toolbar { display: flex; justify-content: space-between; gap: 12px; margin-bottom: 17px; }
.search-field {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 8px;
  max-width: 310px;
  padding: 0 11px;
  border: 1px solid #e9e8e1;
  border-radius: 7px;
  color: #899187;
}
.search-field input { width: 100%; padding: 10px 0; border: 0; outline: 0; background: transparent; font-size: 10px; }
.filter-select select, .detail-section select {
  padding: 10px 28px 10px 11px;
  border: 1px solid #e5e5dc;
  border-radius: 7px;
  background: white;
  color: #5e6c5c;
  font-size: 10px;
  outline: 0;
}
.table-wrap { overflow: auto; }
.orders-table { width: 100%; min-width: 720px; border-collapse: collapse; text-align: left; }
.orders-table th {
  padding: 12px 10px;
  border-bottom: 1px solid #efeee8;
  color: #a0a397;
  font-size: 8px;
  font-weight: 600;
  letter-spacing: .12em;
}
.orders-table td {
  padding: 14px 10px;
  border-bottom: 1px solid #f1f0eb;
  color: #737b70;
  font-size: 10px;
  white-space: nowrap;
}
.orders-table tbody tr { cursor: pointer; transition: .15s; }
.orders-table tbody tr:hover { background: #fafbf8; }
.orders-table td b { color: #344335; font-size: 10px; }
.orders-table td small { display: block; margin-top: 4px; color: #a0a398; font-size: 8px; }

.source, .status {
  display: inline-flex;
  align-items: center;
  padding: 5px 8px;
  border-radius: 20px;
  font-size: 8px;
  font-weight: 600;
}
.source-website { background: #f0ece4; color: #7c684d; }
.source-grabfood { background: #eaf2e7; color: #54834c; }
.source-shopeefood { background: #faeae4; color: #bd7351; }
.status-baru { background: #fff1d9; color: #a97a2f; }
.status-diproses { background: #e9f0fb; color: #5b7ca8; }
.status-siap-diambil { background: #f1eafa; color: #8767a7; }
.status-selesai { background: #e7f2e8; color: #4e8655; }
.status-dibatalkan { background: #f9e8e6; color: #b66a62; }
.empty-orders { display: flex; flex-direction: column; align-items: center; gap: 9px; padding: 45px; color: #9ca394; }
.empty-orders b { color: #4b5b4a; font: 600 16px var(--font-display); }
.empty-orders span { font-size: 10px; }

.detail-backdrop { display: flex; justify-content: flex-end; opacity: 1; visibility: visible; }
.order-detail {
  width: min(430px, 100%);
  height: 100%;
  padding: 27px;
  overflow: auto;
  background: #fffefa;
  box-shadow: -15px 0 40px #0002;
}
.detail-head { padding-bottom: 18px; border-bottom: 1px solid #eeece5; }
.detail-head h2 { margin: 6px 0 0; color: #203a28; font: 600 24px var(--font-display); }
.detail-status { display: flex; align-items: center; justify-content: space-between; padding: 16px 0; color: #92968b; font-size: 9px; }
.detail-section { padding: 15px 0; border-bottom: 1px solid #eeece5; }
.detail-section > small { color: #a09e91; font-size: 8px; letter-spacing: .15em; }
.detail-section h3 { margin: 8px 0 4px; color: #334433; font-size: 13px; }
.detail-section p { margin: 4px 0; color: #81877b; font-size: 10px; }
.detail-item { display: flex; justify-content: space-between; gap: 12px; margin-top: 12px; color: #626c5f; font-size: 10px; }
.detail-item b { color: #354535; }
.detail-item strong { white-space: nowrap; }
.detail-total { display: flex; justify-content: space-between; padding: 18px 0; color: #53604f; font-size: 12px; }
.detail-total b { color: #203a28; font: 600 18px var(--font-display); }
.whatsapp-link {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 18px;
  padding: 12px;
  border-radius: 7px;
  background: #1e482d;
  color: white;
  font-size: 10px;
}

.tn-popular {
  position: relative;
  isolation: isolate;
  overflow: hidden;
}

.tn-popular::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  width: auto;
  height: auto;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  pointer-events: none;

  background-image:
    url('/assets/Vector 4 (1).png'),
    url('/assets/Vector 5.png');
  background-repeat: no-repeat;
  background-position: -45% 0, 100% 100%;
  background-size: 78.6% auto, 93.8% auto;
}

.tn-popular .tn-section-heading h2 { color: var(--cream); }
.tn-popular .tn-section-heading h2 i { color: #e9c9a9; }
.tn-popular .tn-section-heading p { color: #e8d8c6; }
.tn-popular .tn-section-eyebrow { color: #c5d3b3; }

.tn-popular-ribbon {
  position: relative; 
  z-index: 5;         
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  padding: 15px 7%;
  background: var(--green);
  color: var(--cream);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: .18em;
  border: 1px solid var(--cream);
  border-left:0;
  border-right: 0;
  box-shadow: 0 3px 18px #382f1d48;
}


@media (max-width: 720px) {
  .tn-hero-wave { height: 70px; margin-top: -70px; }
}

@media (max-width: 720px) {
  .tn-popular::before {
    background-position: 0 3%, -40% 0, 100% 100%;
    background-size: 100% 94%, 190% auto, 120% auto;
  }
  .tn-popular .tn-text-link { color: var(--cream); }
}

@media (max-width: 1050px) {
  .tn-nav nav { gap: 13px; }
  .tn-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .owner-main { padding: 0 25px; }
}

@media (max-width: 720px) {
  .tn-nav { height: 70px; padding: 0 5%; }
  .tn-nav nav, .tn-nav__logo, .tn-nav__actions > .tn-pill { display: none; }

  .tn-hero {
    height: 690px;
    min-height: 690px;
    background-position: 58% center;
  }
  .tn-hero__overlay {
    background: linear-gradient(90deg, rgba(9,27,16,.88), rgba(9,27,16,.52));
  }
  .tn-hero__copy { margin: 0; padding: 110px 7% 70px; }
  .tn-hero h1 { font-size: clamp(39px, 10vw, 55px); }
  .tn-hero__copy p { max-width: 330px; font-size: 12px; }
  .tn-hero__bottom {
    right: 7%;
    bottom: 20px;
    left: 7%;
    flex-wrap: wrap;
    gap: 10px;
    font-size: 7px;
  }

  .tn-popular, .tn-menu, .tn-contact { 
    padding: 60px 6%; }
  .tn-section-heading { align-items: flex-start; flex-direction: column; gap: 15px; }
  .tn-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 13px; }
  .tn-card { padding: 9px; }
  .tn-card h3 { font-size: 14px; }
  .tn-card p { font-size: 10px; }
  .tn-popular__label { top: 17px; left: 17px; font-size: 8px; }

  .tn-about {
    flex-direction: column;
    align-items: flex-start;
    gap: 35px;
    padding: 60px 7%;
  }
  .tn-about__decoration { 
    align-self: center; min-width: 220px; min-height: 190px; }
  .tn-contact { 
    grid-template-columns: 1fr; padding: 60px 7%; }
  .tn-footer { padding: 24px 7%; }

  .owner-sidebar { width: 60px; padding: 20px 8px; }
  .owner-brand { display: block; margin: 0 auto 35px; }
  .owner-brand span { width: 38px; height: 38px; }
  .owner-brand b, .owner-brand small, .owner-menu-label,
  .owner-sidebar > button:not(.selected), .owner-help { display: none; }
  .owner-sidebar > button, .owner-sidebar-bottom > button {
    justify-content: center;
    padding: 12px 8px;
    font-size: 0;
  }
  .owner-sidebar > button svg, .owner-sidebar-bottom > button svg { width: 19px; height: 19px; }
  .owner-sidebar > button em {
    position: absolute;
    margin: 0 0 26px 30px;
    padding: 2px 5px;
    font-size: 8px;
  }
  .owner-main { width: calc(100% - 60px); margin-left: 60px; padding: 0 14px; }
  .owner-topbar { height: 78px; }
  .owner-topbar h1 { font-size: 17px; }
  .owner-topbar > div:first-child small { font-size: 7px; }
  .owner-top-actions { gap: 8px; }
  .owner-profile { padding-left: 8px; }
  .owner-profile span { display: none; }
  .owner-profile > div { width: 30px; height: 30px; }
  .owner-welcome, .owner-page-intro {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
    margin: 25px 0 18px;
  }
  .owner-welcome h2, .owner-page-intro h2 { font-size: 22px; }
  .stats-grid { gap: 9px; }
  .stat-card { padding: 13px; }
  .stat-card > b { font-size: 17px; }
  .stat-card > span { font-size: 8px; }
  .stat-card > small { font-size: 7px; }
  .owner-content-card { padding: 14px; }
  .card-title-row h3 { font-size: 15px; }
  .stats-inline { overflow: auto; }
  .stats-inline > div { min-width: 85px; padding: 0 12px; }
  .stats-inline span { font-size: 8px; }
  .orders-toolbar { flex-direction: column; }
  .search-field { max-width: none; }
  .filter-select select { width: 100%; }
  .owner-footer { font-size: 8px; }
  .owner-footer span { display: none; }

  .tn-chat-fab, .chat-fab { right: 14px; bottom: 14px; width: 51px; height: 51px; }
  .tn-chat, .chat-panel {
    right: 10px;
    bottom: 75px;
    width: calc(100% - 20px);
    height: min(440px, 70vh);
  }
  .cart-drawer { padding: 22px; }
  .checkout-modal { padding: 27px 22px; }
  .toast-success { font-size: 10px; white-space: normal; }
}

@media (max-width: 480px) {
  .tn-grid { gap: 10px; }
  .tn-card { padding: 9px; }
  .tn-card h3 { font-size: 13px; }
  .tn-card p { min-height: 55px; }
  .tn-filters { gap: 6px; }
  .tn-filters button { padding: 8px 12px; font-size: 10px; }
  .tn-about__decoration { min-width: 200px; }
}

@media (max-width: 380px) {
  .tn-grid { grid-template-columns: 1fr; }
}

@media (max-width: 1050px) {
  .tn-nav nav { gap: 13px; }
  .tn-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .owner-main { padding: 0 25px; }
}

@media (max-width: 720px) {
  .tn-nav { height: 70px; padding: 0 5%; }
  .tn-nav nav, .tn-nav__logo, .tn-nav__actions > .tn-pill { display: none; }

  .tn-hero {
    height: 690px;
    min-height: 690px;
    background-position: 58% center;
  }
  .tn-hero__overlay {
    background: linear-gradient(90deg, rgba(9,27,16,.88), rgba(9,27,16,.52));
  }
  .tn-hero__copy { margin: 0; padding: 110px 7% 70px; }
  .tn-hero h1 { font-size: clamp(39px, 10vw, 55px); }
  .tn-hero__copy p { max-width: 330px; font-size: 12px; }
  .tn-hero__bottom {
    right: 7%;
    bottom: 20px;
    left: 7%;
    flex-wrap: wrap;
    gap: 10px;
    font-size: 7px;
  }

  .tn-popular, .tn-menu, .tn-contact { 
    padding: 60px 6%; }
  .tn-section-heading { 
    align-items: flex-start; flex-direction: column; gap: 15px; }
  .tn-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 13px; }
  .tn-card { padding: 9px; }
  .tn-card h3 { font-size: 14px; }
  .tn-card p { font-size: 10px; }
  .tn-popular__label { top: 17px; left: 17px; font-size: 8px; }

  .tn-about {
    flex-direction: column;
    align-items: flex-start;
    gap: 35px;
    padding: 60px 7%;
  }
  .tn-about__decoration { align-self: center; min-width: 220px; min-height: 190px; }
  .tn-contact { grid-template-columns: 1fr; padding: 60px 7%; }
  .tn-footer { padding: 24px 7%; }

  .owner-sidebar { width: 60px; padding: 20px 8px; }
  .owner-brand { display: block; margin: 0 auto 35px; }
  .owner-brand span { width: 38px; height: 38px; }
  .owner-brand b, .owner-brand small, .owner-menu-label,
  .owner-sidebar > button:not(.selected), .owner-help { display: none; }
  .owner-sidebar > button, .owner-sidebar-bottom > button {
    justify-content: center;
    padding: 12px 8px;
    font-size: 0;
  }
  .owner-sidebar > button svg, .owner-sidebar-bottom > button svg { width: 19px; height: 19px; }
  .owner-sidebar > button em {
    position: absolute;
    margin: 0 0 26px 30px;
    padding: 2px 5px;
    font-size: 8px;
  }
  .owner-main { width: calc(100% - 60px); margin-left: 60px; padding: 0 14px; }
  .owner-topbar { height: 78px; }
  .owner-topbar h1 { font-size: 17px; }
  .owner-topbar > div:first-child small { font-size: 7px; }
  .owner-top-actions { gap: 8px; }
  .owner-profile { padding-left: 8px; }
  .owner-profile span { display: none; }
  .owner-profile > div { width: 30px; height: 30px; }
  .owner-welcome, .owner-page-intro {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
    margin: 25px 0 18px;
  }
  .owner-welcome h2, .owner-page-intro h2 { font-size: 22px; }
  .stats-grid { gap: 9px; }
  .stat-card { padding: 13px; }
  .stat-card > b { font-size: 17px; }
  .stat-card > span { font-size: 8px; }
  .stat-card > small { font-size: 7px; }
  .owner-content-card { padding: 14px; }
  .card-title-row h3 { font-size: 15px; }
  .stats-inline { overflow: auto; }
  .stats-inline > div { min-width: 85px; padding: 0 12px; }
  .stats-inline span { font-size: 8px; }
  .orders-toolbar { flex-direction: column; }
  .search-field { max-width: none; }
  .filter-select select { width: 100%; }
  .owner-footer { font-size: 8px; }
  .owner-footer span { display: none; }

  .tn-chat-fab, .chat-fab { right: 14px; bottom: 14px; width: 51px; height: 51px; }
  .tn-chat, .chat-panel {
    right: 10px;
    bottom: 75px;
    width: calc(100% - 20px);
    height: min(440px, 70vh);
  }
  .cart-drawer { padding: 22px; }
  .checkout-modal { padding: 27px 22px; }
  .toast-success { font-size: 10px; white-space: normal; }
}
@media (max-width: 650px) {
  .tn-about__decoration {
    align-self: center;
    width: 240px;
    height: 240px;
    padding: 24px;
  }
}
@media (max-width: 480px) {
  .tn-grid { gap: 10px; }
  .tn-card { padding: 9px; }
  .tn-card h3 { font-size: 13px; }
  .tn-card p { min-height: 55px; }
  .tn-filters { gap: 6px; }
  .tn-filters button { padding: 8px 12px; font-size: 10px; }
  .tn-about__decoration {
    width: 290px;
    height: 290px;
    padding: 32px;
  }

  .tn-about__decoration::before {
    width: 245px;
    height: 245px;
  }

  .tn-about__decoration img {
    width: 190px;
    max-height: 110px;
  }

  .tn-about__decoration span {
    font-size: 17px;
  }
}


@media (max-width: 380px) {
  .tn-grid { grid-template-columns: 1fr; }
}



.tn-nav {
  background: linear-gradient(
    180deg,
    rgba(14, 37, 21, 0.96) 0%,
    rgba(14, 37, 21, 0.88) 70%,
    rgba(14, 37, 21, 0.78) 100%
  );
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(248, 232, 217, 0.2);
  box-shadow: 0 8px 28px rgba(16, 24, 15, 0.25);
}
.tn-nav nav a {
  position: relative;
  padding: 9px 0;
  transition: color .22s ease, opacity .22s ease;
}

.tn-nav nav a::after {
  content: "";
  position: absolute;
  right: 0;
  bottom: 2px;
  left: 0;
  height: 1px;
  background: #c5d3b3;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform .22s ease;
}

.tn-nav nav a:hover {
  color: #c5d3b3;
}

.tn-nav nav a:hover::after {
  transform: scaleX(1);
}

.tn-nav__cart {
  transition: transform .22s ease, background .22s ease, box-shadow .22s ease;
}

.tn-nav__cart .tn-pill--brown:hover {
  transform: translateY(-2px);
  background: var(--green-light);
  box-shadow: 0 7px 16px rgba(0, 0, 0, .2);
}

.tn-nav__mobile-toggle {
  display: none;
  width: 40px;
  height: 40px;
  place-items: center;
  border: 1px solid rgba(248, 232, 217, .28);
  border-radius: 50%;
  background: rgba(248, 232, 217, .1);
  color: var(--cream);
  transition: background .2s ease, transform .2s ease;
}

.tn-nav__mobile-toggle:hover {
  background: rgba(248, 232, 217, .2);
  transform: translateY(-1px);
}

/* Soft color bridges connect the cream, matcha and coffee sections. */
.tn-popular {
  background-color: var(--green);
  background-image:
    radial-gradient(ellipse at 8% 8%, rgba(197, 211, 179, .12), transparent 34%),
    radial-gradient(ellipse at 94% 88%, rgba(197, 211, 179, .1), transparent 30%),
    linear-gradient(180deg, #102619 0%, #183322 100%);
}

.tn-popular::after,
.tn-menu::after,
.tn-about::after,
.tn-contact::after {
  content: "";
  position: absolute;
  z-index: 0;
  right: 0;
  bottom: 0;
  left: 0;
  height: 54px;
  pointer-events: none;
}

.tn-popular::after {
  background: linear-gradient(180deg, transparent, rgba(248, 232, 217, .16));
}

.tn-menu {
  background-color: var(--cream);
  background-image:
    radial-gradient(ellipse at 90% 12%, rgba(168, 185, 138, .2), transparent 32%),
    radial-gradient(ellipse at 8% 88%, rgba(196, 154, 113, .15), transparent 30%),
    linear-gradient(180deg, #f8e8d9 0%, #f5e5d5 100%);
}

.tn-menu::after {
  background: linear-gradient(180deg, transparent, rgba(16, 38, 25, .12));
}

.tn-about {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 90% 15%, rgba(168, 185, 138, .16), transparent 30%),
    linear-gradient(145deg, #102619 0%, #193b28 58%, #102619 100%);
}

.tn-about::before {
  display: block;
  content: "";
  position: absolute;
  z-index: -1;
  top: -150px;
  right: -110px;
  width: 420px;
  height: 420px;
  border: 1px solid rgba(215, 223, 189, .15);
  border-radius: 48% 52% 62% 38%;
  box-shadow:
    0 0 0 24px rgba(215, 223, 189, .035),
    0 0 0 50px rgba(215, 223, 189, .025);
  transform: rotate(28deg);
}

.tn-about::after {
  background: linear-gradient(180deg, transparent, rgba(241, 223, 208, .13));
}

.tn-about__decoration {
  border-color: rgba(215, 223, 189, .34);
  background:
    radial-gradient(circle at 50% 45%, rgba(168, 185, 138, .2), transparent 68%),
    rgba(248, 232, 217, .035);
  transition: transform .35s ease, box-shadow .35s ease;
}

.tn-about__decoration:hover {
  transform: translateY(-5px) rotate(2deg);
  box-shadow: 0 24px 48px rgba(0, 0, 0, .28);
}

.tn-contact {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 12% 85%, rgba(168, 185, 138, .2), transparent 34%),
    linear-gradient(180deg, #f1dfd0 0%, #f8e8d9 100%);
}

.tn-contact::before {
  content: "";
  position: absolute;
  z-index: -1;
  top: -115px;
  right: -70px;
  width: 300px;
  height: 300px;
  border: 1px solid rgba(86, 49, 36, .12);
  border-radius: 50%;
  box-shadow: 0 0 0 20px rgba(86, 49, 36, .035), 0 0 0 42px rgba(86, 49, 36, .025);
}

.tn-contact::after {
  background: linear-gradient(180deg, transparent, rgba(16, 38, 25, .12));
}

.tn-contact__card {
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(248, 232, 217, .13);
  background:
    radial-gradient(circle at 100% 0%, rgba(168, 185, 138, .2), transparent 42%),
    linear-gradient(145deg, #193b28, #102619);
  box-shadow: 0 20px 42px rgba(16, 38, 25, .2);
  transition: transform .28s ease, box-shadow .28s ease;
}

.tn-contact__card:hover {
  transform: translateY(-4px);
  box-shadow: 0 25px 48px rgba(16, 38, 25, .25);
}

.tn-footer {
  position: relative;
  overflow: hidden;
  border-top: 1px solid rgba(248, 232, 217, .12);
  background:
    radial-gradient(ellipse at 12% 0%, rgba(168, 185, 138, .14), transparent 32%),
    linear-gradient(115deg, #0b1c11, #25170f);
}

.tn-footer button {
  padding: 9px 13px;
  border: 1px solid rgba(248, 232, 217, .28);
  border-radius: 30px;
  transition: color .2s ease, background .2s ease, border-color .2s ease, transform .2s ease;
}

.tn-footer button:hover {
  color: var(--green);
  background: var(--cream);
  border-color: var(--cream);
  transform: translateY(-2px);
}

/* Consistent interaction feedback for customer controls, excluding the untouched hero. */
.tn-site button:not(.tn-nav__mobile-toggle),
.tn-site a:not(.tn-hero a) {
  transition-property: color, background-color, border-color, box-shadow, transform, opacity;
  transition-duration: .22s;
  transition-timing-function: ease;
}

.tn-site button:not(:disabled):not(.tn-nav__mobile-toggle):hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 18px rgba(48, 31, 20, .14);
}

.tn-site button:disabled {
  cursor: not-allowed;
  opacity: .58;
}

.tn-site :focus-visible {
  outline: 2px solid #a8b98a;
  outline-offset: 3px;
}

.tn-filters button:hover {
  background: rgba(16, 38, 25, .08);
  box-shadow: 0 5px 14px rgba(16, 38, 25, .1);
}

.tn-filters button.active:hover {
  background: var(--green-light);
  color: var(--cream);
}

.tn-card__add:hover,
.tn-stepper button:hover {
  transform: translateY(-2px) scale(1.06);
  box-shadow: 0 5px 12px rgba(16, 38, 25, .2);
}

.tn-text-link {
  transition: color .2s ease, gap .2s ease;
}

.tn-text-link:hover {
  gap: 12px;
}

@media (max-width: 720px) {
  .tn-nav {
    position: absolute;
    height: 70px;
    gap: 12px;
  }

  .tn-nav__brand img {
    height: 31px;
  }

  .tn-nav__mobile-toggle {
    display: grid;
    margin-left: auto;
  }

  .tn-nav nav,
  .tn-nav nav.is-open {
    position: absolute;
    top: calc(100% + 8px);
    right: 5%;
    left: 5%;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    margin: 0;
    padding: 8px;
    border: 1px solid rgba(248, 232, 217, .16);
    border-radius: 16px;
    background: rgba(16, 38, 25, .97);
    box-shadow: 0 16px 34px rgba(0, 0, 0, .24);
    opacity: 0;
    visibility: hidden;
    transform: translateY(-7px);
    transition: opacity .2s ease, transform .2s ease, visibility .2s ease;
  }

  .tn-nav nav.is-open {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }

  .tn-nav nav a {
    padding: 13px 14px;
    border-radius: 9px;
    font-size: 10px;
  }

  .tn-nav nav a:hover {
    background: rgba(248, 232, 217, .1);
  }

  .tn-nav nav a::after {
    display: none;
  }

  .tn-nav__logo,
  .tn-nav__actions > .tn-pill {
    display: none;
  }

  .tn-nav__actions {
    gap: 0;
  }

  .tn-nav__cart {
    width: 38px;
    height: 38px;
  }

  .tn-popular,
  .tn-menu,
  .tn-contact {
    padding-top: 68px;
    padding-bottom: 68px;
  }

  .tn-about {
    padding-top: 68px;
    padding-bottom: 68px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .tn-site *,
  .tn-site *::before,
  .tn-site *::after {
    scroll-behavior: auto !important;
    transition-duration: .01ms !important;
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
  }
}


/* NAV MOBILE HOTFIX: overrides earlier legacy mobile rules. */
@media (max-width: 720px) {
  .tn-nav {
    position: absolute !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    overflow: visible !important;
  }

  .tn-nav .tn-nav__mobile-toggle {
    display: grid !important;
    position: relative !important;
    z-index: 42 !important;
    flex: 0 0 40px !important;
    cursor: pointer !important;
  }

  .tn-nav .tn-nav__links,
  .tn-nav .tn-nav__links.is-open {
    position: absolute !important;
    top: calc(100% + 9px) !important;
    right: 5% !important;
    left: 5% !important;
    z-index: 41 !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: stretch !important;
    gap: 2px !important;
    margin: 0 !important;
    padding: 9px !important;
    border: 1px solid rgba(248, 232, 217, .2) !important;
    border-radius: 15px !important;
    background: #102619 !important;
    box-shadow: 0 18px 36px rgba(0, 0, 0, .3) !important;
    opacity: 0 !important;
    visibility: hidden !important;
    pointer-events: none !important;
    transform: translateY(-8px) !important;
    transition: opacity .2s ease, transform .2s ease, visibility .2s ease !important;
  }

  .tn-nav .tn-nav__links.is-open {
    opacity: 1 !important;
    visibility: visible !important;
    pointer-events: auto !important;
    transform: translateY(0) !important;
  }

  .tn-nav .tn-nav__links a {
    display: block !important;
    padding: 13px 14px !important;
    border-radius: 9px !important;
    color: #f8e8d9 !important;
    font-size: 11px !important;
    line-height: 1.4 !important;
  }

  .tn-nav .tn-nav__links a:hover {
    color: #c5d3b3 !important;
    background: rgba(248, 232, 217, .1) !important;
  }

  .tn-nav .tn-nav__logo,
  .tn-nav .tn-nav__actions > .tn-pill {
    display: none !important;
  }

  .tn-nav .tn-nav__actions {
    display: flex !important;
    flex: 0 0 auto !important;
  }
}

/* Cohesive matcha-and-coffee styling for sections after the untouched hero. */
.tn-popular {
  background-color: #102619 !important;
  background-image:
    radial-gradient(ellipse at 12% 12%, rgba(197, 211, 179, .16), transparent 32%),
    radial-gradient(ellipse at 88% 82%, rgba(168, 185, 138, .12), transparent 30%),
    linear-gradient(145deg, #102619 0%, #1b3a28 55%, #102619 100%) !important;
}

.tn-popular::before {
  background-image:
    radial-gradient(ellipse at 10% 20%, rgba(197, 211, 179, .18), transparent 34%),
    radial-gradient(ellipse at 100% 100%, rgba(196, 154, 113, .12), transparent 36%) !important;
  background-size: auto !important;
}

.tn-popular .tn-card {
  border: 1px solid rgba(215, 223, 189, .28) !important;
  border-radius: 20px !important;
  box-shadow: 0 16px 38px rgba(0, 0, 0, .2) !important;
  transition: transform .3s ease, box-shadow .3s ease !important;
}

.tn-popular .tn-card:hover {
  transform: translateY(-8px) !important;
  box-shadow: 0 24px 46px rgba(0, 0, 0, .28) !important;
}

.tn-menu {
  background-color: #f8e8d9 !important;
  background-image:
    radial-gradient(ellipse at 94% 8%, rgba(168, 185, 138, .25), transparent 30%),
    radial-gradient(ellipse at 5% 92%, rgba(145, 100, 72, .14), transparent 28%),
    linear-gradient(180deg, #f8e8d9 0%, #f2e1d1 100%) !important;
}

.tn-menu .tn-card {
  border: 1px solid rgba(77, 48, 34, .12);
  border-radius: 18px;
  box-shadow: 0 12px 28px rgba(55, 35, 23, .14);
  transition: transform .28s ease, box-shadow .28s ease;
}

.tn-menu .tn-card:hover {
  transform: translateY(-7px);
  box-shadow: 0 20px 38px rgba(55, 35, 23, .2);
}

.tn-about {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 88% 20%, rgba(168, 185, 138, .2), transparent 32%),
    radial-gradient(ellipse at 10% 100%, rgba(196, 154, 113, .1), transparent 28%),
    linear-gradient(135deg, #102619, #1d402c 55%, #102619) !important;
}

.tn-about::before {
  display: block !important;
  content: "";
  position: absolute;
  z-index: -1;
  top: -125px;
  right: -90px;
  width: 380px;
  height: 380px;
  border: 1px solid rgba(215, 223, 189, .22);
  border-radius: 46% 54% 60% 40%;
  box-shadow: 0 0 0 22px rgba(215, 223, 189, .045), 0 0 0 48px rgba(215, 223, 189, .025);
  transform: rotate(24deg);
}

.tn-about__decoration {
  transition: transform .3s ease, box-shadow .3s ease;
}

.tn-about__decoration:hover {
  transform: translateY(-6px) rotate(2deg);
  box-shadow: 0 24px 48px rgba(0, 0, 0, .28);
}

.tn-contact {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 10% 90%, rgba(168, 185, 138, .24), transparent 34%),
    linear-gradient(180deg, #f1dfd0 0%, #f8e8d9 100%) !important;
}

.tn-contact::before {
  content: "";
  position: absolute;
  z-index: -1;
  top: -100px;
  right: -65px;
  width: 290px;
  height: 290px;
  border: 1px solid rgba(66, 41, 31, .15);
  border-radius: 50%;
  box-shadow: 0 0 0 20px rgba(66, 41, 31, .035), 0 0 0 42px rgba(66, 41, 31, .025);
}

.tn-contact__card {
  border: 1px solid rgba(248, 232, 217, .18);
  background:
    radial-gradient(circle at 100% 0%, rgba(168, 185, 138, .22), transparent 42%),
    linear-gradient(145deg, #1c3c29, #102619) !important;
  box-shadow: 0 18px 38px rgba(16, 38, 25, .2);
  transition: transform .28s ease, box-shadow .28s ease;
}

.tn-contact__card:hover {
  transform: translateY(-6px);
  box-shadow: 0 25px 48px rgba(16, 38, 25, .27);
}

.tn-footer {
  background:
    radial-gradient(ellipse at 12% 0%, rgba(168, 185, 138, .15), transparent 34%),
    linear-gradient(110deg, #0b1c11, #2b1a12) !important;
  border-top: 1px solid rgba(248, 232, 217, .16);
}

.tn-site .tn-pill,
.tn-site .btn,
.tn-site .tn-card__add,
.tn-site .tn-stepper button,
.tn-site .tn-filters button,
.tn-site .tn-nav__cart,
.tn-site .tn-footer button {
  transition: transform .22s ease, box-shadow .22s ease, color .22s ease, background-color .22s ease, border-color .22s ease !important;
}

.tn-site .tn-pill:hover,
.tn-site .btn:hover,
.tn-site .tn-card__add:hover,
.tn-site .tn-stepper button:hover,
.tn-site .tn-nav__cart:hover,
.tn-site .tn-footer button:hover {
  transform: translateY(-3px);
  box-shadow: 0 9px 20px rgba(35, 27, 19, .18);
}

.tn-site .tn-filters button:hover {
  border-color: #254c38;
  background: rgba(37, 76, 56, .1);
}

.tn-site .tn-filters button.active:hover {
  background: #456b4e;
  color: #fffaf2;
}

.tn-site a:focus-visible,
.tn-site button:focus-visible {
  outline: 2px solid #a8b98a;
  outline-offset: 3px;
}


/* ===== CUSTOMER PAGE REDESIGN: from Popular Ribbon to Footer ===== */
.tn-popular-ribbon {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-around;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px 24px;
  min-height: 62px;
  padding: 14px 6%;
  border: 0;
  background: #294b35;
  color: #f8e8d9;
  box-shadow: 0 8px 22px rgba(26, 49, 34, .12);
  letter-spacing: .13em;
}
.tn-popular-ribbon span { font-size: 9px; }
.tn-popular-ribbon i { margin-right: 8px; color: #c6d5b5; font-style: normal; }

.tn-benefits {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0;
  padding: 58px max(calc((100vw - 1180px) / 2), 5%);
  background: #f3f4e8;
  color: #263b2b;
}
.tn-benefits article {
  position: relative;
  padding: 8px 25px;
  text-align: center;
}
.tn-benefits article + article { border-left: 1px solid rgba(38, 59, 43, .2); }
.tn-benefits__icon {
  display: grid;
  place-items: center;
  width: 62px;
  height: 62px;
  margin: 0 auto 14px;
  border-radius: 50%;
  background: #dce5d1;
  color: #31553b;
}
.tn-benefits h3 {
  margin: 0 0 8px;
  color: #233b2a;
  font: 600 19px var(--font-display);
}
.tn-benefits p {
  max-width: 230px;
  margin: 0 auto;
  color: #687565;
  font-size: 11px;
  line-height: 1.7;
}

.tn-popular {
  display: grid;
  grid-template-columns: minmax(190px, .72fr) minmax(0, 2fr);
  align-items: center;
  gap: clamp(24px, 4vw, 58px);
  padding: clamp(48px, 6vw, 78px) max(calc((100vw - 1180px) / 2), 5%);
  border-radius: 34px;
  background:
    radial-gradient(circle at 95% 5%, rgba(220, 231, 210, .18), transparent 25%),
    linear-gradient(125deg, #6f8873 0%, #7d947e 55%, #6d846f 100%) !important;
  color: #f9f5eb;
}
.tn-popular::before { display: none; }
.tn-popular__intro { min-width: 0; }
.tn-popular__intro .tn-section-eyebrow {
  margin-bottom: 13px;
  color: #e3e9d9;
  font-size: 9px;
  letter-spacing: .18em;
}
.tn-popular__intro h2 {
  margin: 0;
  color: #fffaf0;
  font: 700 clamp(34px, 4vw, 48px)/1.04 var(--font-body);
  letter-spacing: -.045em;
}
.tn-popular__intro h2 i { color: #e9d9bd; }
.tn-popular__intro p {
  max-width: 270px;
  margin: 17px 0 22px;
  color: #f0f1e8;
  font-size: 12px;
  line-height: 1.75;
}
.tn-popular__cta {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 42px;
  padding: 0 18px;
  border-radius: 30px;
  background: #fffaf0;
  color: #294b35;
  font-size: 11px;
  font-weight: 800;
  transition: transform .22s ease, box-shadow .22s ease;
}
.tn-popular__cta:hover { transform: translateY(-3px); box-shadow: 0 9px 20px #20362630; }
.tn-popular__note {
  display: block;
  margin-top: 32px;
  color: #e4e9dc;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: .16em;
}
.tn-popular__products {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  min-width: 0;
}
.tn-popular__item { min-width: 0; }
.tn-popular__label {
  top: 13px;
  left: 13px;
  z-index: 4;
  padding: 7px 10px;
  background: #f7f4e9;
  color: #38543d;
}
.tn-popular .tn-card {
  height: 100%;
  padding: 14px;
  border: 1px solid rgba(255,255,255,.52) !important;
  border-radius: 22px !important;
  background: rgba(244, 246, 235, .94) !important;
  color: #2b3d2d !important;
  box-shadow: 0 13px 28px rgba(29, 54, 37, .16) !important;
}
.tn-popular .tn-card__photo {
  aspect-ratio: 1.15;
  border-radius: 16px;
  background: #e4eadc;
}
.tn-popular .tn-card h3 {
  margin-top: 14px;
  color: #263b2b !important;
  font-size: 18px;
}
.tn-popular .tn-card p { color: #758071 !important; font-size: 10px; }
.tn-popular .tn-card__rating { color: #b58b4e; }
.tn-popular .tn-card__rating span { color: #9a9d8f; }
.tn-popular .tn-card__price { color: #354d37 !important; }
.tn-popular .tn-card__actions { border-color: #dce2d5; }
.tn-popular .tn-stepper { color: #354d37; }
.tn-popular .tn-stepper button,
.tn-popular .tn-card__add { background: #34543b; color: #fffaf0; }
.tn-popular .tn-card__add:hover { background: #203d29; }

.tn-menu {
  position: relative;
  padding: clamp(60px, 7vw, 90px) max(calc((100vw - 1180px) / 2), 5%);
  background:
    radial-gradient(ellipse at 0% 60%, rgba(175, 193, 153, .24), transparent 28%),
    radial-gradient(ellipse at 100% 10%, rgba(197, 160, 125, .13), transparent 30%),
    #f5f3e9 !important;
}
.tn-menu::before {
  border-color: rgba(71, 101, 71, .14);
  box-shadow: 0 0 0 18px rgba(71, 101, 71, .035), 0 0 0 36px rgba(71, 101, 71, .02);
}
.tn-section-heading--menu { margin-bottom: 28px; }
.tn-menu .tn-section-heading h2 { color: #263d2b; }
.tn-menu .tn-section-heading p { color: #747d6c; }
.tn-menu .tn-section-eyebrow { color: #71896e; }
.tn-filters { gap: 10px; margin-bottom: 32px; }
.tn-filters button {
  padding: 10px 19px;
  border-color: #d5ddce;
  background: rgba(255,255,255,.42);
  color: #52664f;
}
.tn-filters button.active { border-color: #34543b; background: #34543b; color: #fffaf0; }
.tn-menu .tn-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 19px; }
.tn-menu .tn-card {
  padding: 13px;
  border: 1px solid #e5e7dc;
  border-radius: 19px;
  background: #fffefa;
  color: #344535;
  box-shadow: 0 9px 24px rgba(54, 67, 47, .08);
  transition: transform .28s ease, box-shadow .28s ease;
}
.tn-menu .tn-card:hover { transform: translateY(-7px); box-shadow: 0 17px 34px rgba(54, 67, 47, .15); }
.tn-menu .tn-card__photo { border-radius: 14px; background: #edf0e6; }
.tn-menu .tn-card h3 { color: #293f2e; font-size: 17px; }
.tn-menu .tn-card p { color: #7b8275; font-size: 10px; }
.tn-menu .tn-card__price { color: #3e5b41; }
.tn-menu .tn-card__actions { border-color: #e7e9df; }
.tn-menu .tn-stepper { color: #3e5b41; }
.tn-menu .tn-stepper button,
.tn-menu .tn-card__add { background: #e3eadb; color: #34543b; }
.tn-menu .tn-card__add:hover { background: #cbd9c2; }
.tn-menu__note { color: #899181; }

.tn-about {
  position: relative;
  display: grid;
  grid-template-columns: 1.05fr .95fr;
  align-items: stretch;
  gap: 0;
  min-height: 360px;
  margin: 0 max(calc((100vw - 1180px) / 2), 5%) 54px;
  padding: 0;
  overflow: hidden;
  border-radius: 26px;
  background: #e9dfcb !important;
  color: #2b3e2d;
  box-shadow: 0 14px 35px rgba(59, 55, 40, .1);
}
.tn-about::before { display: none !important; }
.tn-about__copy {
  align-self: center;
  max-width: none;
  padding: clamp(30px, 5vw, 62px);
}
.tn-about__copy .tn-section-eyebrow { color: #71866b; }
.tn-about h2 {
  max-width: 540px;
  color: #263d2b;
  font-size: clamp(30px, 3.4vw, 43px);
}
.tn-about h2 i { color: #a16f48; }
.tn-about p { color: #6f7567; }
.tn-about__copy .tn-pill--cream {
  background: #34543b;
  color: #fffaf0;
}
.tn-about__decoration {
  align-self: stretch;
  justify-self: stretch;
  width: auto;
  height: auto;
  min-height: 300px;
  padding: 34px;
  border: 0;
  border-radius: 0;
  background:
    radial-gradient(ellipse at 80% 10%, rgba(255,255,255,.24), transparent 34%),
    linear-gradient(140deg, #b9c5a8, #e5d5bc);
  box-shadow: none;
}
.tn-about__decoration::before { inset: 22px; border: 1px solid rgba(51, 77, 51, .18); border-radius: 45% 55% 48% 52%; }
.tn-about__decoration img { width: min(210px, 70%); max-height: 120px; }
.tn-about__decoration span { color: #496149; }

.tn-contact {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  padding: clamp(50px, 6vw, 76px) max(calc((100vw - 1180px) / 2), 5%);
  background: #edf0e5 !important;
}
.tn-contact > div:first-child {
  align-self: center;
  padding: 12px 0;
}
.tn-contact .tn-section-eyebrow { color: #72876b; }
.tn-contact h2 { color: #263d2b; }
.tn-contact h2 i { color: #a16f48; }
.tn-contact p { color: #737b6d; }
.tn-contact .tn-pill--brown { background: #34543b; color: #fffaf0; }
.tn-contact__card {
  position: relative;
  overflow: hidden;
  padding: clamp(26px, 4vw, 42px);
  border: 1px solid rgba(255,255,255,.65);
  border-radius: 23px;
  background:
    radial-gradient(circle at 100% 0%, rgba(206, 218, 190, .22), transparent 38%),
    linear-gradient(145deg, #34543b, #213d2a) !important;
  box-shadow: 0 18px 38px rgba(34, 58, 39, .17);
}
.tn-contact__card::after {
  content: "";
  position: absolute;
  right: -55px;
  bottom: -90px;
  width: 220px;
  height: 220px;
  border: 1px solid rgba(241, 239, 220, .2);
  border-radius: 50%;
  box-shadow: 0 0 0 20px rgba(241,239,220,.035), 0 0 0 42px rgba(241,239,220,.025);
  pointer-events: none;
}
.tn-contact__card h3 { font-size: 24px; }
.tn-contact__card p { color: #dce4d6; }
.tn-contact__card span { color: #f4f1e5; }

.tn-footer {
  position: relative;
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: center;
  gap: 18px 34px;
  padding: 30px max(calc((100vw - 1180px) / 2), 5%);
  border-top: 1px solid rgba(255,255,255,.12);
  background: #1d3525 !important;
  color: #f7f0e3;
}
.tn-footer img { height: 34px; width: auto; justify-self: start; }
.tn-footer span { color: #d6dfce; font-size: 11px; }
.tn-footer small { color: #b8c5b2; font-size: 10px; }
.tn-footer button {
  grid-column: 1 / -1;
  justify-self: end;
  padding: 9px 16px;
  border: 1px solid rgba(247,240,227,.35);
  border-radius: 30px;
  color: #f7f0e3;
}
.tn-footer button:hover { background: #f7f0e3; color: #1d3525; }

@media (max-width: 900px) {
  .tn-benefits { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 28px; }
  .tn-benefits article:nth-child(3) { border-left: 0; }
  .tn-menu .tn-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 650px) {
  .tn-popular-ribbon { justify-content: center; gap: 10px 18px; padding: 13px 5%; }
  .tn-popular-ribbon span { font-size: 8px; }
  .tn-benefits { padding: 38px 5%; }
  .tn-benefits article { padding: 4px 12px; }
  .tn-benefits h3 { font-size: 16px; }
  .tn-benefits p { font-size: 10px; }
  .tn-popular {
    grid-template-columns: 1fr;
    gap: 26px;
    margin: 0;
    padding: 42px 5%;
    border-radius: 0 0 25px 25px;
  }
  .tn-popular__intro h2 { font-size: 36px; }
  .tn-popular__note { margin-top: 18px; }
  .tn-popular__products { gap: 11px; }
  .tn-popular .tn-card { padding: 9px; border-radius: 15px !important; }
  .tn-popular .tn-card h3 { font-size: 14px; }
  .tn-popular .tn-card p { font-size: 9px; }
  .tn-popular .tn-card__rating { font-size: 9px; }
  .tn-popular .tn-card__actions { flex-wrap: wrap; gap: 8px; }
  .tn-menu { padding: 48px 5%; }
  .tn-menu .tn-grid { gap: 12px; }
  .tn-menu .tn-card { padding: 9px; }
  .tn-menu .tn-card h3 { font-size: 14px; }
  .tn-about {
    grid-template-columns: 1fr;
    margin: 0 5% 35px;
    border-radius: 20px;
  }
  .tn-about__copy { padding: 30px 25px; }
  .tn-about__decoration { min-height: 220px; }
  .tn-contact { grid-template-columns: 1fr; padding: 44px 5%; }
  .tn-footer { grid-template-columns: 1fr 1fr; padding: 25px 5%; }
  .tn-footer img { grid-column: 1 / -1; }
  .tn-footer span { grid-column: 1 / -1; }
  .tn-footer button { grid-column: 1 / -1; justify-self: start; }
}
@media (max-width: 390px) {
  .tn-popular__products { grid-template-columns: 1fr; }
  .tn-menu .tn-grid { grid-template-columns: 1fr; }
  .tn-benefits { grid-template-columns: 1fr 1fr; }
  .tn-benefits article:nth-child(odd) { border-left: 0; }
}
