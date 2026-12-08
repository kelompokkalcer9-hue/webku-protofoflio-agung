* {
    box-sizing: border-box;
    margin: 0;
    padding: 0
}

html {
    scroll-behavior: smooth;
    scroll-padding-top: 85px
}

body {
    background: #090d18;
    color: #f3f5fa;
    font-family: 'DM Sans', sans-serif;
    line-height: 1.7;
    overflow-x: hidden
}

a {
    color: inherit;
    text-decoration: none
}

:root {
    --gold: #d9bd87;
    --muted: #9aa6ba;
    --line: #ffffff16;
    --display: 'Manrope', sans-serif
}

.ambient {
    position: absolute;
    z-index: -1;
    pointer-events: none;
    border-radius: 50%;
    filter: blur(100px);
    opacity: .17
}

.ambient-a {
    width: 400px;
    height: 400px;
    top: 150px;
    left: -200px;
    background: #6252c8
}

.ambient-b {
    width: 400px;
    height: 400px;
    top: 900px;
    right: -250px;
    background: #177c8a
}

.header {
    height: 82px;
    max-width: 1160px;
    padding: 0 28px;
    margin: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid var(--line);
    position: relative;
    z-index: 10
}

.logo {
    display: flex;
    align-items: center;
    gap: 11px;
    font: 800 12px var(--display);
    letter-spacing: 2px
}

.logo-icon {
    width: 34px;
    height: 34px;
    border: 1px solid var(--gold);
    color: var(--gold);
    border-radius: 10px;
    display: grid;
    place-items: center;
    font-size: 18px
}

.logo-light {
    color: #9aa6ba;
    font-weight: 500
}

.header nav {
    display: flex;
    align-items: center;
    gap: 32px
}

.header nav a {
    font-size: 11px;
    color: #aab3c4;
    transition: .25s
}

.header nav a:hover {
    color: #fff
}

.header nav .nav-contact {
    border: 1px solid #d9bd8766;
    border-radius: 30px;
    padding: 9px 15px;
    color: var(--gold)
}

.nav-contact span {
    margin-left: 8px
}

.menu-btn {
    display: none
}

.section {
    max-width: 1120px;
    margin: auto;
    padding: 110px 28px
}

.hero {
    min-height: 690px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 30px;
    position: relative;
    padding-top: 85px;
    padding-bottom: 120px
}

.availability {
    font-size: 9px;
    letter-spacing: 1.8px;
    color: #c5cddd
}

.availability i {
    display: inline-block;
    width: 7px;
    height: 7px;
    background: #73d9b3;
    border-radius: 50%;
    margin-right: 8px;
    box-shadow: 0 0 12px #73d9b3
}

.overline,
.eyebrow {
    font: 700 9px var(--display);
    letter-spacing: 2.2px;
    color: var(--gold)
}

.overline {
    margin: 31px 0 13px;
    color: #8f9bb0
}

.hero h1 {
    font: 800 clamp(48px, 6vw, 76px)/1.08 var(--display);
    letter-spacing: -4px
}

.name-gradient {
    background: linear-gradient(100deg, #f0d9a7, #8cdee1 60%, #b4a0ff);
    background-clip: text;
    color: transparent
}

.hero-desc {
    max-width: 480px;
    font-size: 13px;
    color: var(--muted);
    margin-top: 23px
}

.actions {
    display: flex;
    gap: 12px;
    margin-top: 30px
}

.btn {
    font-size: 11px;
    font-weight: 700;
    padding: 12px 18px;
    border-radius: 6px;
    transition: .25s
}

.btn:hover {
    transform: translateY(-3px)
}

.btn-main {
    background: linear-gradient(110deg, #e8ce9a, #9bdfdf);
    color: #101522
}

.btn-main span {
    margin-left: 14px
}

.btn-outline {
    border: 1px solid var(--line)
}

.hero-foot {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 48px
}

.hero-foot span {
    font: 600 10px var(--display);
    color: var(--gold)
}

.hero-foot div {
    width: 38px;
    height: 1px;
    background: var(--gold)
}

.hero-foot small {
    font-size: 8px;
    letter-spacing: 1.5px;
    color: #728098
}

.hero-visual {
    height: 440px;
    position: relative;
    display: grid;
    place-items: center
}

.orbit {
    position: absolute;
    border: 1px solid #d9bd8728;
    border-radius: 50%;
    animation: rotate 35s linear infinite
}

.orbit-one {
    width: 340px;
    height: 340px
}

.orbit-two {
    width: 440px;
    height: 440px;
    border-style: dashed;
    animation-direction: reverse;
    opacity: .55
}

.monogram {
    width: 230px;
    height: 270px;
    border: 1px solid #d9bd8766;
    background: linear-gradient(145deg, #18243a, #111827);
    box-shadow: 0 35px 90px #0008, 0 0 70px #a88c5520;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    transform: rotate(-5deg);
    animation: float 6s ease-in-out infinite;
    position: relative
}

.monogram:before,
.monogram:after {
    content: '';
    position: absolute;
    width: 25px;
    height: 25px;
    border-color: var(--gold);
    border-style: solid
}

.monogram:before {
    top: -7px;
    left: -7px;
    border-width: 1px 0 0 1px
}

.monogram:after {
    bottom: -7px;
    right: -7px;
    border-width: 0 1px 1px 0
}

.monogram>span {
    font: 800 145px/.95 var(--display);
    background: linear-gradient(145deg, #f0d9a7, #8ddadd);
    background-clip: text;
    color: transparent
}

.monogram small {
    font-size: 8px;
    letter-spacing: 3px;
    color: #9da9bb;
    margin-top: 18px
}

.floating-note {
    position: absolute;
    display: flex;
    align-items: center;
    gap: 10px;
    background: #172238;
    border: 1px solid #ffffff20;
    box-shadow: 0 15px 40px #0007;
    padding: 11px 14px;
    border-radius: 8px
}

.floating-note b,
.floating-note small {
    display: block
}

.floating-note b {
    font-size: 10px
}

.floating-note small {
    font-size: 8px;
    color: var(--muted)
}

.note-symbol {
    color: var(--gold);
    font-size: 23px
}

.terminal-symbol {
    color: #8bdbdd;
    font: 700 18px monospace
}

.note-one {
    top: 54px;
    right: 0;
    transform: rotate(5deg)
}

.note-two {
    bottom: 50px;
    left: -5px;
    transform: rotate(-4deg)
}

.visual-caption {
    position: absolute;
    bottom: 0;
    right: 0;
    font-size: 7px;
    letter-spacing: 2px;
    color: #758198
}

.scroll {
    position: absolute;
    bottom: 35px;
    left: 28px;
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 8px;
    letter-spacing: 2px;
    color: #78859b
}

.scroll span {
    width: 36px;
    height: 1px;
    background: var(--gold)
}

.about,
.skills,
.projects {
    border-top: 1px solid var(--line)
}

.section-title {
    margin-bottom: 45px
}

.section-title h2,
.contact-panel h2 {
    font: 800 clamp(38px, 4.5vw, 55px)/1.12 var(--display);
    letter-spacing: -2.5px;
    margin-top: 15px
}

.section-title h2 em,
.contact-panel h2 em {
    font-style: normal;
    color: var(--gold)
}

.section-title>p {
    font-size: 12px;
    color: var(--muted);
    margin-top: 12px
}

.about-layout {
    display: grid;
    grid-template-columns: 1fr .82fr;
    gap: 95px;
    align-items: center
}

.about-copy p {
    font-size: 12px;
    color: var(--muted);
    margin-bottom: 16px
}

.about-copy .intro {
    font: 600 20px/1.5 var(--display);
    color: #e8edf6;
    margin-bottom: 22px
}

.under-link {
    display: inline-block;
    color: var(--gold);
    font-size: 11px;
    margin-top: 10px;
    border-bottom: 1px solid #d9bd8766;
    padding-bottom: 5px
}

.under-link span {
    margin-left: 15px
}

.identity-card {
    padding: 26px;
    background: linear-gradient(145deg, #17243a, #111827);
    border: 1px solid var(--line);
    border-radius: 10px;
    box-shadow: 0 25px 60px #0004
}

.card-top {
    display: flex;
    justify-content: space-between;
    color: #8c9ab0;
    font-size: 8px;
    letter-spacing: 1.7px
}

.spark {
    font-size: 20px;
    color: var(--gold)
}

.initials {
    width: 65px;
    height: 65px;
    display: grid;
    place-items: center;
    margin: 25px 0 13px;
    background: linear-gradient(135deg, #e9d19f, #8cdbdc);
    color: #111827;
    border-radius: 16px;
    font: 800 26px var(--display)
}

.initials span {
    display: none
}

.identity-card h3 {
    font: 700 20px var(--display)
}

.role {
    font-size: 10px;
    color: var(--muted)
}

.line {
    height: 1px;
    background: var(--line);
    margin: 21px 0
}

.detail {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    margin: 12px 0;
    font-size: 9px
}

.detail span {
    color: #8592a8;
    letter-spacing: 1px
}

.detail b {
    font-weight: 600;
    text-align: right
}

.skill-list {
    border-top: 1px solid var(--line)
}

.skill {
    display: grid;
    grid-template-columns: 55px 55px 1fr auto;
    align-items: center;
    gap: 18px;
    padding: 23px 5px;
    border-bottom: 1px solid var(--line);
    transition: .25s
}

.skill:hover {
    padding-left: 15px;
    background: #ffffff05
}

.skill-no,
.skill-tag {
    font-size: 8px;
    letter-spacing: 1.4px;
    color: #7c899f
}

.skill-icon {
    width: 42px;
    height: 42px;
    border-radius: 9px;
    display: grid;
    place-items: center;
    font: 700 15px var(--display)
}

.html {
    background: #ed92521b;
    color: #ffb27c
}

.css {
    background: #6dbdff1b;
    color: #85caff
}

.js {
    background: #ead66c1b;
    color: #f2dd79
}

.ui {
    background: #a78bfa1b;
    color: #c4adff
}

.skill-content h3 {
    font: 700 16px var(--display)
}

.skill-content p {
    font-size: 10px;
    color: var(--muted);
    margin-top: 4px
}

.skill-tag {
    color: var(--gold)
}

.note-small {
    font-size: 9px;
    color: #718098;
    margin-top: 15px
}

.project-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px
}

.project {
    background: #111a2a;
    border: 1px solid var(--line);
    border-radius: 9px;
    overflow: hidden;
    transition: .3s
}

.project:hover {
    transform: translateY(-5px);
    border-color: #d9bd8766
}

.featured {
    grid-column: span 2;
    display: grid;
    grid-template-columns: 1fr 1fr
}

.project-art {
    min-height: 225px;
    position: relative;
    display: grid;
    place-items: center;
    overflow: hidden
}

.featured .project-art {
    min-height: 290px
}

.art-school {
    background: radial-gradient(ellipse at 50% 100%, #287e8b88, transparent 65%), linear-gradient(135deg, #1a2941, #111827)
}

.art-bio {
    background: radial-gradient(ellipse at 50% 100%, #9773ce77, transparent 65%), linear-gradient(135deg, #29213e, #15172b)
}

.art-game {
    background: radial-gradient(ellipse at 50% 100%, #b98a4b66, transparent 65%), linear-gradient(135deg, #342b25, #171927)
}

.school-window {
    width: 68%;
    height: 190px;
    background: #e9edf4;
    border-radius: 7px;
    box-shadow: 0 20px 45px #0007;
    transform: rotate(-4deg);
    padding: 12px 18px;
    color: #17253a
}

.window-dots {
    font-size: 7px;
    color: #e29c85;
    letter-spacing: 2px
}

.school-mini {
    font: 800 21px/1.1 var(--display);
    margin-top: 22px
}

.school-mini strong {
    display: block;
    color: #328b91
}

.school-bars {
    margin-top: 15px
}

.school-bars i {
    display: block;
    width: 70%;
    height: 4px;
    background: #c3cdd7;
    border-radius: 5px;
    margin: 7px 0
}

.school-bars i:nth-child(2) {
    width: 52%
}

.school-blocks {
    display: flex;
    gap: 7px;
    margin-top: 17px
}

.school-blocks b {
    font-size: 8px;
    background: #314f7c;
    color: white;
    padding: 7px 10px;
    border-radius: 3px
}

.school-blocks b:nth-child(2) {
    background: #6d7995
}

.school-blocks b:nth-child(3) {
    background: #b18c57
}

.bio-sheet {
    width: 135px;
    height: 175px;
    background: linear-gradient(145deg, #f0e7ff, #c4b3e7);
    border-radius: 8px;
    box-shadow: 0 20px 45px #0007;
    padding: 24px 15px;
    color: #2c2541;
    transform: rotate(6deg)
}

.bio-sheet>span {
    font-size: 6px;
    letter-spacing: 1px
}

.bio-sheet b {
    display: block;
    font: 800 25px/1 var(--display);
    margin: 15px 0
}

.bio-sheet b span {
    color: #9472c9
}

.bio-sheet i {
    display: block;
    height: 3px;
    background: #a89ac3;
    margin: 8px 0;
    width: 90%
}

.bio-sheet i:nth-last-child(1) {
    width: 60%
}

.game-card {
    width: 220px;
    height: 145px;
    border: 1px solid #e5c78c88;
    border-radius: 9px;
    background: #211e2b;
    box-shadow: 0 20px 45px #0007;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    transform: rotate(-5deg)
}

.game-card>span,
.game-card small {
    font-size: 7px;
    letter-spacing: 2px;
    color: #c7aa76
}

.game-card b {
    font: 800 22px/1.05 var(--display);
    text-align: center;
    margin: 8px
}

.game-icons {
    color: #a7dfe0;
    font-size: 17px
}

.art-index {
    position: absolute;
    bottom: 13px;
    right: 16px;
    font-size: 7px;
    letter-spacing: 1.7px;
    color: #ffffff88
}

.project-info {
    padding: 21px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px
}

.project-category {
    font-size: 8px;
    letter-spacing: 1.5px;
    color: var(--gold)
}

.project-info h3 {
    font: 700 17px var(--display);
    margin: 6px 0
}

.project-info p {
    font-size: 10px;
    color: var(--muted);
    max-width: 430px
}

.project-link {
    width: 32px;
    height: 32px;
    border: 1px solid var(--line);
    border-radius: 50%;
    display: grid;
    place-items: center;
    color: var(--gold);
    flex-shrink: 0
}

.statement {
    max-width: 850px;
    margin: 0 auto 50px;
    text-align: center;
    padding: 65px 25px;
    border-top: 1px solid var(--line);
    border-bottom: 1px solid var(--line)
}

.statement>span {
    font: 75px Georgia;
    color: var(--gold);
    line-height: .8
}

.statement p {
    font: 700 clamp(20px, 3vw, 29px)/1.45 var(--display);
    margin: 12px 0 17px
}

.statement small {
    font-size: 8px;
    letter-spacing: 2px;
    color: var(--muted)
}

.contact {
    padding-top: 70px;
    padding-bottom: 90px
}

.contact-panel {
    position: relative;
    overflow: hidden;
    text-align: center;
    padding: 65px 25px;
    border: 1px solid #d9bd8738;
    border-radius: 13px;
    background: linear-gradient(130deg, #19263b, #15182c 60%, #211d35)
}

.contact-decoration {
    position: absolute;
    width: 400px;
    height: 250px;
    top: -170px;
    left: calc(50% - 200px);
    background: #b19aee26;
    filter: blur(70px);
    border-radius: 50%
}

.contact-panel>*:not(.contact-decoration) {
    position: relative
}

.contact-panel>p:not(.eyebrow) {
    font-size: 11px;
    color: var(--muted);
    max-width: 430px;
    margin: 17px auto 25px
}

.contact-buttons {
    display: flex;
    justify-content: center;
    gap: 10px;
    flex-wrap: wrap
}

.contact-buttons a {
    display: flex;
    gap: 12px;
    align-items: center;
    border: 1px solid var(--line);
    padding: 10px 14px;
    border-radius: 6px;
    font-size: 10px;
    transition: .25s
}

.contact-buttons a:hover {
    border-color: var(--gold);
    background: #ffffff08
}

.contact-buttons a:first-letter {
    color: var(--gold)
}

.footer {
    max-width: 1160px;
    margin: auto;
    padding: 25px 28px 32px;
    border-top: 1px solid var(--line);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px
}

.footer p {
    font-size: 9px;
    color: var(--muted)
}

.footer small {
    font-size: 8px;
    letter-spacing: 1px;
    color: #718098
}

.back-top {
    position: fixed;
    right: 20px;
    bottom: 20px;
    width: 38px;
    height: 38px;
    border: 1px solid #d9bd8777;
    border-radius: 50%;
    background: #172238;
    color: var(--gold);
    font-size: 18px;
    opacity: 0;
    visibility: hidden;
    cursor: pointer;
    transition: .25s;
    z-index: 8
}

.back-top.show {
    opacity: 1;
    visibility: visible
}

.reveal {
    opacity: 1;
    transform: none;
    transition: opacity .8s ease, transform .8s ease
}

.js-enabled .reveal {
    opacity: 0;
    transform: translateY(22px)
}

.js-enabled .reveal.visible {
    opacity: 1;
    transform: translateY(0)
}

@keyframes float {

    0%,
    100% {
        transform: translateY(0) rotate(-5deg)
    }

    50% {
        transform: translateY(-12px) rotate(-2deg)
    }
}

@keyframes rotate {
    to {
        transform: rotate(360deg)
    }
}

@media(max-width:800px) {
    .header {
        height: 70px;
        padding: 0 20px
    }

    .menu-btn {
        display: flex;
        width: 39px;
        height: 39px;
        border: 1px solid var(--line);
        border-radius: 7px;
        background: #121b2c;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 5px
    }

    .menu-btn span {
        width: 16px;
        height: 1px;
        background: #fff;
        transition: .2s
    }

    .menu-btn.open span:first-child {
        transform: translateY(3px) rotate(45deg)
    }

    .menu-btn.open span:last-child {
        transform: translateY(-3px) rotate(-45deg)
    }

    .header nav {
        display: none;
        position: absolute;
        top: 69px;
        left: 0;
        right: 0;
        background: #0d1423f5;
        backdrop-filter: blur(15px);
        padding: 12px 22px 20px;
        flex-direction: column;
        align-items: stretch;
        gap: 0;
        border-bottom: 1px solid var(--line)
    }

    .header nav.open {
        display: flex
    }

    .header nav a {
        padding: 12px 3px;
        border-bottom: 1px solid #ffffff0b
    }

    .header nav .nav-contact {
        border: 0;
        border-radius: 0;
        padding-left: 3px
    }

    .hero {
        grid-template-columns: 1fr;
        padding-top: 75px;
        gap: 20px
    }

    .hero-visual {
        height: 390px
    }

    .orbit-one {
        width: 290px;
        height: 290px
    }

    .orbit-two {
        width: 370px;
        height: 370px
    }

    .about-layout {
        grid-template-columns: 1fr;
        gap: 35px
    }

    .identity-card {
        max-width: 500px
    }

    .section {
        padding: 85px 22px
    }

    .footer {
        padding: 24px 22px;
        flex-wrap: wrap
    }

    .footer p {
        order: 3;
        flex-basis: 100%
    }
}

@media(max-width:500px) {
    .hero h1 {
        font-size: 51px;
        letter-spacing: -2.5px
    }

    .hero-desc {
        font-size: 12px
    }

    .hero-visual {
        height: 340px
    }

    .monogram {
        width: 190px;
        height: 225px
    }

    .monogram>span {
        font-size: 120px
    }

    .orbit-one {
        width: 250px;
        height: 250px
    }

    .orbit-two {
        width: 315px;
        height: 315px
    }

    .note-one {
        top: 20px;
        right: 0
    }

    .note-two {
        bottom: 28px;
        left: -3px
    }

    .section {
        padding: 72px 19px
    }

    .section-title h2,
    .contact-panel h2 {
        font-size: 39px
    }

    .skill {
        grid-template-columns: 25px 43px 1fr;
        gap: 10px;
        padding: 18px 0
    }

    .skill-tag {
        display: none
    }

    .skill-content p {
        font-size: 9px
    }

    .project-grid {
        grid-template-columns: 1fr
    }

    .featured {
        grid-column: auto;
        grid-template-columns: 1fr
    }

    .featured .project-art {
        min-height: 235px
    }

    .project-art {
        min-height: 210px
    }

    .contact-panel {
        padding: 52px 16px
    }

    .contact-buttons {
        flex-direction: column
    }

    .contact-buttons a {
        justify-content: center
    }

    .footer {
        justify-content: center;
        text-align: center
    }

    .footer p,
    .footer small {
        flex-basis: 100%
    }

    .scroll {
        left: 19px;
        font-size: 7px
    }
}

@media(prefers-reduced-motion:reduce) {

    *,
    *::before,
    *::after {
        scroll-behavior: auto !important;
        animation: none !important;
        transition: none !important
    }

    .js-enabled .reveal {
        opacity: 1;
        transform: none
    }
}