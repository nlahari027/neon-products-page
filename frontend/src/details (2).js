.quicknav{position:sticky;top:0;z-index:15;display:flex;gap:8px;overflow-x:auto;padding:10px 4%;background:#fffffff0;border-block:1px solid var(--line);white-space:nowrap}
.quicknav a{border:1px solid var(--line);border-radius:30px;padding:7px 14px;font-size:13px;font-weight:600;transition:.25s}
.quicknav a:hover{background:var(--orange);border-color:var(--orange);color:#fff;transform:translateY(-2px)}
.section{scroll-margin-top:62px}
main>section.section:nth-of-type(even){background:linear-gradient(#fffaf2,#fff);box-shadow:0 0 0 100vmax #fffaf2;clip-path:inset(0 -100vmax)}
.card{background:#fff;box-shadow:0 4px 14px #15104a0d}
.card-media{height:190px;background:#fff4e3}
.card dl{grid-template-columns:1fr 1fr;gap:8px}
.card dt{display:none}
.card dd{padding:8px 10px;border:1px solid var(--line);border-radius:10px;background:#fffaf2;font-size:12px}
.card dd::before{display:block;color:#6b688a;font-size:10px;text-transform:uppercase}
.card dd:nth-of-type(1)::before{content:"Specs"}
.card dd:nth-of-type(2)::before{content:"Origin"}
.card dd:nth-of-type(3)::before{content:"Supplier"}
.card dd:nth-of-type(4)::before{content:"MOQ"}
.info,.facts div{background:#fff}
.facts div{border-left:4px solid var(--orange);transition:.3s}
.facts div:hover{transform:translateY(-3px);box-shadow:0 8px 20px #15104a14}
.reveal.shown :is(.grid,.cats,.info-grid,.tiles,.steps,.facts)>*{animation:pop-up .55s ease backwards}
.reveal.shown :is(.grid,.cats,.info-grid,.tiles,.steps,.facts)>:nth-child(2n){animation-delay:.1s}
.reveal.shown :is(.grid,.cats,.info-grid,.tiles,.steps,.facts)>:nth-child(3n){animation-delay:.2s}
@keyframes pop-up{from{opacity:0;transform:translateY(24px) scale(.96)}}
.cat svg,.info svg{transition:transform .35s}
.cat:hover svg,.info:hover svg{transform:scale(1.25) rotate(-8deg)}
.btn{transition:transform .2s,box-shadow .2s}
.btn:hover{transform:translateY(-2px);box-shadow:0 6px 14px #fe990145}
.section h2::after{animation:underline 1s ease}
@keyframes underline{from{width:0}}
#filters .results{grid-template-columns:repeat(auto-fill,minmax(min(230px,100%),1fr));max-height:640px;padding:4px}
#filters .results li{flex-direction:column;align-items:stretch;gap:10px;border-radius:16px;transition:.3s}
#filters .results li:hover{border-color:var(--orange);box-shadow:0 10px 24px #15104a1a}
.thumb{width:100%;height:130px;object-fit:cover;border-radius:10px}
.meta{display:flex;flex-wrap:wrap;gap:6px}
.meta span{font-size:11px;padding:4px 8px;border-radius:20px;background:#fff4e3}
th img{display:block;width:100%;max-width:160px;border-radius:8px;margin-bottom:6px}
.gallery-main{overflow:hidden;border-radius:16px;aspect-ratio:8/5}
.gallery img{width:100%;height:100%;object-fit:cover;transition:transform .4s}
.view-1{transform:scale(1.6) translateX(15%)}
.view-2{transform:scale(1.6) translateX(-15%)}
.thumbs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}
.thumbs button{overflow:hidden;border:2px solid var(--line);border-radius:10px;aspect-ratio:8/5}
.thumbs [aria-pressed="true"]{border-color:var(--orange)}
@media(max-width:420px){.card dl{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.reveal.shown *,.section h2::after{animation:none!important}}
.suggestions{max-height:340px;overflow-y:auto}
.suggestions .live{display:flex;align-items:center;gap:12px}
.live img{width:56px;height:38px;object-fit:cover;border-radius:6px}
.card-media img,.thumb{filter:saturate(1.05);transition:transform .5s}
#filters .results li:hover .thumb{transform:scale(1.05)}
.skiptranslate iframe,#goog-gt-tt{display:none!important}
body{top:0!important}
.page{width:100%;max-width:none;padding:0 max(4%,calc((100% - 1100px)/2)) 70px;background:linear-gradient(180deg,#fff1d9,#fffaf2 260px,#fff)}
.page h1{position:relative;padding-left:18px;border-left:6px solid var(--orange)}
.page .back{margin-top:20px;background:#fff}
.form-card{max-width:860px;margin-inline:auto;background:#fff;border:1px solid #ffe0ad;border-top:6px solid var(--orange);border-radius:22px;box-shadow:0 20px 50px #fe990126;animation:pop-up .5s ease backwards}
.page .form-card input,.page .form-card select,.page .form-card textarea,.section .form-card input,.section .form-card select,.section .form-card textarea{background:#fffaf2;border:1.5px solid #ead9bb;border-radius:12px;padding:12px 14px;transition:.25s}
.form-card :is(input,select,textarea):focus{outline:0;border-color:var(--orange)!important;background:#fff!important;box-shadow:0 0 0 4px #fe990133;transform:translateY(-1px)}
.form-card [aria-invalid="true"]{border-color:#c62828!important;animation:shake .3s}
.form-card [aria-invalid="false"]{border-color:#2e7d32!important}
.error{color:#c62828;font-size:12px;font-weight:600;animation:pop-up .25s ease}
.form-card .btn.solid{justify-self:stretch;padding:14px;font-size:15px;background:linear-gradient(90deg,#ff8a00,var(--orange-deep));border:0}
@keyframes shake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.save{display:inline-flex;align-items:center;gap:6px}
.save.on{background:#fff4e3;color:var(--orange-deep)}
.save.on svg{animation:beat .45s ease}
@keyframes beat{50%{transform:scale(1.7)}}
.cart{position:relative}
.badge{position:absolute;top:-6px;right:-6px;min-width:20px;border-radius:20px;background:#fff;color:var(--orange-deep);font-size:11px;text-align:center;animation:beat .45s ease}
.toast-area{position:fixed;left:50%;bottom:24px;translate:-50% 0;z-index:50}
.toast{display:flex;align-items:center;gap:8px;white-space:nowrap;padding:12px 20px;border-radius:30px;background:var(--navy);color:#fff;font-size:14px;box-shadow:0 10px 30px #15104a55;animation:pop-up .35s ease}
@media(prefers-reduced-motion:reduce){.form-card,.toast,.badge,.save svg{animation:none!important}}
