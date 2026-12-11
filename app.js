const SEED=[
{id:1,title:'Chromatic Serpent',artist:'Nova Reyes',price:420,category:'Digital Art',medium:'Digital illustration',img:'assets/piece-serpent.webp',bg:'linear-gradient(135deg,#fb168e,#6324d8 52%,#10d9f7)',tag:'Trending',description:'An electrifying original composition where movement meets impossible color.',kind:'ORIGINAL',dimensions:'Digital master · 6000 × 4500 px',year:2026,condition:'New — the master file, one of one',attest:'Every scale and every color in this piece came out of my own hand on my own tablet. No generator, no shortcuts — I drew it, and I sign it.',shipCost:null,shipDays:'delivered digitally within 2 business days',shipping:'Digital delivery from the artist within 2 business days — the master file, with a signed note from the artist.',returns:'Digital originals are final once the master file lands — ask me anything in the thread before you buy.'},
{id:2,title:'Midnight Bloom',artist:'Eli Morgan',price:280,category:'Painting',medium:'Acrylic on canvas',img:'assets/piece-bloom.webp',bg:'linear-gradient(140deg,#10106b,#fb1b9b 60%,#ffab2b)',tag:'Original',description:'A striking hand-painted floral explosion for collectors of daring color.',kind:'ORIGINAL',dimensions:'24 × 36 in',year:2025,condition:'New — studio fresh, varnished',attest:'I painted Midnight Bloom at my easel over three weeks. It is one painting, by one pair of hands — mine.',shipCost:null,shipDays:'ships in 3–5 business days',shipping:'Ships from the artist’s studio in 3–5 business days, tracked and insured, crated flat.',returns:'Returns agreed directly with me in our message thread before purchase — ask first, buy sure.'},
{id:3,title:'Otherworld',artist:'Jules Carter',price:190,category:'Photography',medium:'Fine art photographic print',img:'assets/piece-otherworld.webp',bg:'linear-gradient(140deg,#052447,#18dfee 45%,#b92dee)',tag:'Limited',description:'Dreamlike atmospheric photography printed on archival paper.',kind:'PRINT',dimensions:'16 × 20 in · edition of 25, signed',year:2024,condition:'New — printed to order on archival paper',attest:'I shot this frame myself, and I print and sign every copy by hand. The edition is mine and it stops at 25.',shipCost:null,shipDays:'ships in 5–7 business days',shipping:'Printed to order; ships in 5–7 business days, rolled in a protective tube, tracked.',returns:'If the print arrives damaged, message me in the thread and I will reprint it — that is my word, artist to collector.'},
{id:4,title:'Electric Dreams',artist:'Kai Santos',price:360,category:'Sculpture',medium:'Mixed-media sculpture',img:'assets/piece-electric.webp',bg:'linear-gradient(140deg,#fead19,#fa267e 60%,#332c82)',tag:'One of one',description:'An energetic sculptural work inspired by the rhythm of city nights.',kind:'ORIGINAL',dimensions:'18 × 12 × 12 in',year:2026,condition:'New — one of one',attest:'I built Electric Dreams piece by piece in my workshop. There is no second one, and there never will be.',shipCost:null,shipDays:'ships in 5–7 business days',shipping:'Ships from the artist’s studio in 5–7 business days, double-boxed and insured — sculptures travel carefully.',returns:'Returns agreed directly with me in our message thread before purchase — ask first, buy sure.'},
{id:5,title:'Neon Botanica',artist:'Ari Moon',price:225,category:'Painting',medium:'Oil and mixed media',img:'assets/piece-botanica.webp',bg:'linear-gradient(135deg,#093e40,#21d7b7,#ccff51)',tag:'New',description:'Organic silhouettes collide with luminous color in this original painting.',kind:'ORIGINAL',dimensions:'30 × 40 in',year:2025,condition:'New — studio fresh',attest:'Neon Botanica is my oil and mixed media, laid down by my own brush. Human-made, start to finish.',shipCost:null,shipDays:'ships in 3–5 business days',shipping:'Ships from the artist’s studio in 3–5 business days, tracked and insured.',returns:'Returns agreed directly with me in our message thread before purchase — ask first, buy sure.'},
{id:6,title:'Paint the Universe',artist:'Milo Banks',price:320,category:'Digital Art',medium:'Signed digital art print',img:'assets/piece-universe.webp',bg:'linear-gradient(145deg,#7622d0,#0aaafa,#ff3f8d)',tag:'Featured',description:'A kaleidoscopic celebration of creative possibility, issued as a signed print.',kind:'PRINT',dimensions:'18 × 24 in · signed by the artist',year:2026,condition:'New — printed to order',attest:'I composed every star in this piece myself, and I sign each print before it leaves my desk.',shipCost:null,shipDays:'ships in 4–6 business days',shipping:'Printed to order; ships in 4–6 business days in a flat mailer, tracked.',returns:'Returns agreed directly with me in our message thread before purchase — ask first, buy sure.'},
{id:7,title:'Golden Hour',artist:'Sam Rivera',price:175,category:'Photography',medium:'Fine art print',img:'assets/piece-golden.webp',bg:'linear-gradient(145deg,#fdc42c,#fd5a46,#7c1e9f)',tag:'Popular',description:'A rich sunset study captured in glowing warm tones.',kind:'PRINT',dimensions:'12 × 18 in',year:2024,condition:'New — printed to order',attest:'I stood in that light and took this photograph myself. Every print is made from my own file and checked by my own eye before it ships.',shipCost:null,shipDays:'ships in 4–6 business days',shipping:'Printed to order; ships in 4–6 business days, rolled in a protective tube, tracked.',returns:'If the print arrives damaged, message me in the thread and I will reprint it — artist to collector.'},
{id:8,title:'Wild Current',artist:'River Quinn',price:510,category:'Sculpture',medium:'Hand-shaped resin',img:'assets/piece-current.webp',bg:'linear-gradient(135deg,#17378c,#11cccf,#a2e02f)',tag:'Original',description:'A powerful piece exploring water, motion, and emergence.',kind:'ORIGINAL',dimensions:'14 × 10 × 10 in',year:2026,condition:'New — one of one',attest:'I shaped Wild Current by hand, pour by pour and sand by sand. It came from my hands or it did not happen.',shipCost:null,shipDays:'ships in 3–5 business days',shipping:'Ships from the artist’s studio in 3–5 business days, double-boxed and insured.',returns:'Returns agreed directly with me in our message thread before purchase — ask first, buy sure.'}
];
const STORE={listings:'slither-listings-v1',likes:'slither-likes-v1',cart:'slither-cart-v1',messages:'slither-messages-v1',seller:'slither-seller-v1',signup:'slither-signup-v1',theme:'slither-theme-v1',profile:'slither-profile-v1',known:'slither-known-v1',directory:'slither-directory-v1',accounts:'slither-accounts-v1',briefs:'slither-briefs-v1',pitchbonus:'slither-pitchbonus-v1',proposals:'slither-proposals-v1',founding:'slither-founding-v1',install:'slither-install-v1',alerts:'slither-alerts-v1',droprem:'slither-drop-reminders-v1',follows:'slither-follows-v1',sound:'slither-sound-v1',room:'slither-room-v1',buyers:'slither-buyers-v1',collab:'slither-collab-v1',requests:'slither-requests-v1',studio:'slither-studio-v1'};
const get=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const set=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
const all=()=>[...SEED,...get(STORE.listings,[])];
const safe=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'$'+Number(n).toLocaleString('en-US',{maximumFractionDigits:2});
const plural=(n,w)=>n+' '+w+(Number(n)===1?'':'s');
function stockedCats(){return CATEGORIES.filter(function(c){return all().some(function(a){return a.category===c})})}
function isMinorArtist(n){let a=AGES[n];return a!==undefined&&a!==null&&!isNaN(a)&&Number(a)<18}
const state={query:'',category:'All art',sort:'Featured',chatTo:'Nova Reyes',requestCat:'',guardFor:null,artistQuery:'',boardCategory:'All categories',menuOpen:false,propBriefId:'',propDraft:null,spotIx:0,soundLic:'PERSONAL',soundGenre:'All worlds',soundBriefKind:'PAIR',studioSavedSort:'Recent',authStep:'',authEmail:'',ageGateBlocked:false,ageBlockFresh:false};
const go=path=>{state.menuOpen=false;location.hash=path;window.scrollTo({top:0,behavior:'instant'});render()};
const likes=()=>get(STORE.likes,[]);const cart=()=>get(STORE.cart,[]);
function toggleMenu(){state.menuOpen=!state.menuOpen;render()}
function closeMenu(){state.menuOpen=false;render()}
let toastTimer;function toast(s){let el=document.getElementById('toast');el.textContent=s;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2800)}
const IC_SEARCH='<svg class="ic ic-search" aria-hidden="true"><use href="#pp-ic-search"/></svg>';
const IC_CART='<svg class="ic ic-cart" aria-hidden="true"><use href="#pp-ic-cart"/></svg>';
const IC_BELL='<svg class="ic ic-bell" aria-hidden="true"><use href="#pp-ic-bell"/></svg>';
const IC_DEFS='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'
+'<symbol id="pp-ic-search" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></symbol>'
+'<symbol id="pp-ic-cart" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2.4l2.3 11.2a1.5 1.5 0 0 0 1.5 1.2h7.9a1.5 1.5 0 0 0 1.5-1.2L20.5 8H6"/><circle cx="10" cy="20.4" r="1.15" fill="currentColor" stroke="none"/><circle cx="17.4" cy="20.4" r="1.15" fill="currentColor" stroke="none"/></symbol>'
+'<symbol id="pp-ic-bell" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16v-5.5a6 6 0 0 1 12 0V16l1.3 2.6a.6.6 0 0 1-.55.9H5.25a.6.6 0 0 1-.55-.9L6 16Z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/></symbol>'
+'</defs></svg>';
function header(){let cu=PairedAuth.currentUser();let su=cu?get(STORE.signup,null):null,un=unreadAlerts(),th=get(STORE.theme,'dark')==='light'?'\u25D1':'\u25D0';let acctGlyph='◉';if(su&&su.username){let ap=String(su.username).split(/[\s._\-]+/).filter(function(w){return w.length});if(ap.length)acctGlyph=ap.map(function(w){return w.charAt(0)}).slice(0,2).join('').toUpperCase()}let nav6='<a href="#/explore">EXPLORE</a><a href="#/buyers">BUY ART</a><a href="#/board">COMMISSION BOARD</a><a href="#/sound">SOUND</a><a href="#/artists">ARTISTS</a><a href="#/top">FOUNDING ARTISTS</a><a href="#/sell">SELL</a><a href="#/membership">MEMBERSHIP</a><a href="#/sellers">SELL ON PAIRED</a><a href="#/common">THE COMMON ROOM</a>'+((typeof window!=='undefined'&&window.__pairedMe&&window.__pairedMe.roles&&window.__pairedMe.roles.indexOf('admin')>=0)?'<a href="#/admin">ADMIN</a>':'')+(su&&su.username?('<a href="#/studio'+(PairedAuth.role()==='collector'?'/buy':'')+'">DASHBOARD</a>'):'');return `<div class="topbar"><span class="tb-lead">THE NEXT GENERATION </span>ART MARKETPLACE <span class="tick"><i>✦</i> CREATE LOUDER <i>✦</i></span></div><header><div class="nav navbar barfull"><a class="brand" href="#/" aria-label="PAIRED — home"><img class="brand-emblem" src="assets/paired-mark.svg" alt="" aria-hidden="true">PAIR<span class="brand-py">ED</span></a><nav class="navlinks">${nav6}</nav><div class="navright"><form class="navsearch" id="headerSearchForm" role="search"><button class="navicon search-toggle" type="button" data-action="search-toggle" aria-label="Search">${IC_SEARCH}</button><input class="field" id="headerSearch" value="${safe(state.query)}" placeholder="Search art, artists, styles\u2026" aria-label="Search art and artists"><button class="primary search-go" type="submit" aria-label="Search">${IC_SEARCH}</button></form><button class="small-btn desk" data-action="messages">\u2709 <span class="hide-mobile">MESSAGES</span></button><button class="navicon desk" title="Saved art" aria-label="Saved art" data-action="saved">\u2661<span class="count">${likes().length}</span></button><button class="navicon desk" title="Cart" aria-label="Cart" data-action="cart">${IC_CART}<span class="count">${cart().length}</span></button><button class="navicon desk" id="themeBtn" title="Switch light / dark mode" aria-label="Switch light or dark mode" data-action="theme">${th}</button><button class="navicon desk" title="Your alerts" aria-label="Your alerts" data-action="alerts">${IC_BELL}${un?`<span class="count">${un}</span>`:''}</button><button class="navicon desk" title="My account" aria-label="My account" data-action="account"><span class="acct-glyph">${acctGlyph}</span></button>${su?'':(PairedAuth.status()==='loading'&&get(STORE.signup,null)&&get(STORE.signup,null).clerkId?'':'<button class="small-btn desk" data-action="login">LOG IN</button>')}<button class="primary desk sellart" style="padding:12px 17px;font-size:12px" data-action="start-selling">SELL ART \u2197</button><button class="navicon burger" data-action="menu" aria-label="Open menu" aria-expanded="${state.menuOpen?'true':'false'}">\u2630</button></div></div><div class="mobile-sheet${state.menuOpen?' open':''}" id="mobileSheet"><div class="sheet-top"><span class="sheet-title">MENU</span><button class="navicon sheet-x" data-action="menu-close" aria-label="Close menu">\u2715</button></div><form class="sheetsearch" id="sheetSearchForm" role="search"><input class="field" id="sheetSearch" value="${safe(state.query)}" placeholder="Search art, artists, styles\u2026" aria-label="Search art and artists"><button class="primary" type="submit" aria-label="Search">${IC_SEARCH}</button></form><nav class="sheetnav">${nav6}</nav><div class="sheet-utils"><button class="sheet-btn" data-action="messages">\u2709 Messages</button><button class="sheet-btn" data-action="alerts">${IC_BELL} Alerts${un?` <span class="sheet-count">${un}</span>`:''}</button><button class="sheet-btn" data-action="saved">\u2661 Saved art${likes().length?` <span class="sheet-count">${likes().length}</span>`:''}</button><button class="sheet-btn" data-action="cart">${IC_CART} Cart${cart().length?` <span class="sheet-count">${cart().length}</span>`:''}</button><button class="sheet-btn" data-action="theme">${th} Light / dark mode</button><button class="sheet-btn" data-action="account"><span class="acct-glyph">${acctGlyph}</span> My account</button>${su?'':(PairedAuth.status()==='loading'&&get(STORE.signup,null)&&get(STORE.signup,null).clerkId?'':'<button class="sheet-btn" data-action="login">Log in</button>')}<button class="primary sheet-sell" data-action="start-selling">SELL ART \u2197</button></div></div>${state.menuOpen?'<div class="sheet-scrim" data-action="menu-close"></div>':''}</header>`}


function footer(){return `${IC_DEFS}<footer class="footer"><div class="shell footerflex"><div class="foot-brand"><img class="foot-sigil" src="assets/paired-mark.svg" alt="" aria-hidden="true"><a href="#/" class="brand" aria-label="PAIRED — home"><img class="brand-emblem" src="assets/paired-mark.svg" alt="" aria-hidden="true">PAIR<span class="brand-py">ED</span></a><p>THE ARTIST NETWORK.<br>For artists. For the curious. For everybody who creates.</p></div><div class="footer-cols"><div class="foot-col"><h4>Shop</h4><a href="#/explore">Explore</a><a href="#/board">Commission Board</a><a href="#/sound">Sound</a><a href="#/common">The Common Room</a><a href="#/artists">Artists</a><a href="#/top">Founding Artists</a><a href="#/spotlight">Artist Spotlight</a><a href="#/drops">Drops</a></div><div class="foot-col"><h4>Sell</h4><a href="#/sell">Start Selling</a><a href="#/studio">Your Studio</a><a href="#/founding100">Founding 100</a><a href="#/membership">Membership</a><a href="#/studio/sell">Seller Dashboard</a></div><div class="foot-col"><h4>For Artists</h4><a href="#/sell-art-online">Sell Art Online</a><a href="#/etsy-alternative">Etsy Alternative</a><a href="#/commissions">Commissions</a></div><div class="foot-col"><h4>Company</h4><a href="#/founders">Founder</a><a href="#/membership">Membership</a><a href="#/policy">Dispute &amp; Returns Policy</a><a href="#/packaging">Pack &amp; Ship Standard</a><a href="mailto:info@pairedart.com">Support \u2014 info@pairedart.com</a></div><div class="foot-col"><h4>Categories</h4>${stockedCats().map(function(c){return '<button class="foot-link" data-action="category" data-cat="'+safe(c)+'">'+safe(c)+'</button>'}).join('')}</div></div></div><div class="shell" style="margin-top:35px;border-top:1px solid #3B3F45;padding-top:18px"><p>© 2026 PAIRED. Memberships are live. Artwork purchases are not yet active; demo pieces never sell.</p><p class="foot-sign">Pairing people to the new world of art.</p></div></footer>`}
const artLook=a=>`background:${safe(a.bg)}`;
/* PRISM (V5) — the category hue map. Color lives in art, accents and glows,
   never in body copy. Mixed Media / All art ARE the prism gradient; their
   solid stand-ins (violet / teal) serve tints and text accents. */
const CAT_HUES={'Painting':'#FF5C8A','Digital Art':'#8B7CFF','Illustration':'#FFB84D','Photography':'#39D0C4','Sculpture':'#FF8A5C','Custom Portraits':'#FF7AD9','Pet Portraits':'#FFD166','Mixed Media':'#8B7CFF','All art':'#39D0C4'};
const PRISM_CATS=['Mixed Media','All art'];
const PRISM_GRAD='linear-gradient(90deg,#FF5C8A,#FFB84D,#AFED66,#39D0C4,#8B7CFF)';
function catHue(c){return CAT_HUES[c]||'#BDA579'}
function catBg(c){return PRISM_CATS.indexOf(c)>=0?PRISM_GRAD:(CAT_HUES[c]||'#3B3F45')}
function noImgArt(a){return '<div class="art-noimg" style="background:'+(a.bg||catBg(a.category))+'"><span class="noimg-mono">'+safe(monogram(a.artist))+'</span><span class="noimg-cat">'+safe(a.category||'Art')+'</span></div>'}
function monogram(name){return String(name||'?').trim().split(/\s+/).map(function(w){return w.charAt(0)}).slice(0,2).join('').toUpperCase()}
function avatarMono(name,style){return '<div class="artist-avatar avatar-mono"'+(style?' style="'+style+'"':'')+' aria-hidden="true">'+safe(monogram(name))+'</div>'}
/* ═══ PHASE 4 — ORIGINAL ART IDENTITY ═══
   Every listing carries an identity record: kind (original vs
   artist-authorized print), medium, dimensions, year, condition, the
   artist's own human-made attestation, shipping + returns notes.
   Rendering law: claims come only from stored fields. An attestation
   is the maker's word, recorded as given — never a platform
   verification, never a guarantee. Payment copy states exactly what
   is true today (R3): demo checkout, no escrow, no buyer protection
   promised until a dispute policy exists. */
const ID_PAY_LINE='Payment status: this prototype runs a demo checkout — no real payment is taken, and no escrow or buyer protection is promised. Real payments are not yet active; when they open, they run under a published dispute policy.';
function identityOf(a){if(!a)return{recorded:false,attested:false};let kind=a.kind==='PRINT'?'PRINT':(a.kind==='ORIGINAL'?'ORIGINAL':null);let id={kind:kind,creator:a.artist||'',medium:a.medium||'',dimensions:a.dimensions||'',year:a.year||'',condition:a.condition||'',attested:!!a.attested,attest:a.attest||'',shipping:a.shipping||'',returns:a.returns||''};if(id.attest)id.attested=true;id.recorded=!!(kind||id.dimensions||id.year||id.condition||id.attest||id.shipping||id.returns);return id}
function kindLabel(kind){return kind==='PRINT'?'AUTHORIZED PRINT':'ORIGINAL · ONE OF ONE'}
function kindShort(kind){return kind==='PRINT'?'PRINT':'ORIGINAL'}
function kindChip(a){let id=identityOf(a);return id.kind?' · <span class="kind-chip" style="color:'+catHue(a.category)+'">'+kindShort(id.kind)+'</span>':''}
function idSummary(a){let id=identityOf(a);let bits=[];if(id.kind)bits.push(kindLabel(id.kind));if(id.year)bits.push(String(id.year));if(id.attested)bits.push('✦ ATTESTED');else if(id.recorded)bits.push('NOT ATTESTED');return bits.join(' · ')}
function identityPanel(a){let id=identityOf(a);let hue=catHue(a.category);let rows='';let row=function(k,v){if(v)rows+='<div class="id-row"><dt>'+k+'</dt><dd>'+safe(v)+'</dd></div>'};
row('MEDIUM',id.medium);row('DIMENSIONS',id.dimensions);row('YEAR',id.year?String(id.year):'');row('CONDITION',id.condition);row('SHIPPING',id.shipping);row('RETURNS',id.returns);
let handle=USERNAMES[id.creator];let creatorHtml=handle?'<a class="text-link" href="#/artist/'+handle+'">'+safe(id.creator)+'</a>':safe(id.creator);
let head='<div class="id-head">'+(id.kind?'<span class="id-kind" style="color:'+hue+';border-color:'+hue+'">'+kindLabel(id.kind)+'</span>':'<span class="id-kind id-kind-none">IDENTITY RECORD IN PROGRESS</span>')+'<span class="id-creator">Created by '+creatorHtml+'</span></div>';
let body=rows?'<dl class="id-rows">'+rows+'</dl>':'<p class="id-note">This listing’s identity record is not complete yet. Message the artist and ask — every PAIRED listing is on its way to carrying one.</p>';
let attest='';
if(id.attest){attest='<p class="id-attest">✦ “'+safe(id.attest)+'”</p><p class="id-attest-note">— attested by '+safe(id.creator)+', the artist, in their own words. A maker’s declaration, recorded as given: PAIRED does not independently verify pieces, and an attestation is not a platform guarantee. Ask the artist anything in the thread — that is what it is for.</p>'}
else if(id.attested){attest='<p class="id-attest">✦ “I attest that this work is human-made by me.”</p><p class="id-attest-note">— the standard declaration, given by '+safe(id.creator)+' at listing. Recorded as given: PAIRED does not independently verify pieces, and an attestation is not a platform guarantee.</p>'}
else if(id.recorded){attest='<p class="id-attest-note">No human-made attestation on record for this listing yet.</p>'}
return '<div class="identity-panel"><div class="eyebrow" style="margin-bottom:12px">Original art identity</div>'+head+body+attest+'<p class="id-pay">'+ID_PAY_LINE+'</p></div>'}
const ASK_QA=[{"id": "Q0", "q": "Do you sell AI art?", "a": ["No. Everything sold on PAIRED is made by a human artist — a person, with their own hands and their own name on it. AI-generated work is never sold here: not as originals, not as prints, not in any category, ever.", "That's not a slogan; it's enforced. Every artist is verified before they sell, every listing carries the maker's own human-made declaration, and the evidence behind that verification is kept for the life of the account. If a person didn't make it, it isn't for sale here — and that's exactly why buyers can trust what they find."]}, {"id": "Q1", "q": "How do I get paid?", "a": ["Artwork purchases are not yet open on PAIRED, and no artist payout has been made. Memberships are live today; artwork sales and artist payouts are not yet active. When artwork sales open, a sale will close on delivery confirmation (the carrier's delivery scan, or the buyer confirming), and the artist's share will be released on that confirmation.", "What your share is: on visual art you keep your tier's rate of the price — Solo keeps 92%, Paired keeps 95%, Ensemble keeps 97% — and PAIRED covers the rest of the platform's costs out of its side. On music you keep 100% of your listed price: PAIRED takes no commission on music and covers the card processing.", "How the money will reach you: payouts will be processed through Stripe Connect only — it is the only payout rail PAIRED supports. Artists must complete the required Stripe Connect onboarding before eligible payouts can be made; onboarding is not yet available. When payouts open, every payout will be recorded against its order, and you will see the record in your Studio."]}, {"id": "Q2", "q": "What does membership cost, and what does it include?", "a": ["Four ways in. **Solo** is free: sell originals and music, keep 92% of visual sales and 100% of music, list up to 5 tracks or 1 album. **Paired** is $9.99 a month: keep 95% of visual sales, pairing and bundle tools, up to 50 tracks or 10 albums. **Ensemble** is $19.99 a month: keep 97%, release tools and analytics, unlimited tracks. **Inner Circle** is $7.99 a month for collectors — first looks, drops, and the pairing floor. Founding members (the first 100, by application and approval) hold Paired at $6 a month locked for two years with the first 60 days free.", "Every paid tier cancels in two taps from your account. Cancelling stops future billing; the current period runs to its end."]}, {"id": "Q3", "q": "How does Instant Membership verification work?", "a": ["If you already sell on Etsy, you don't start from zero. In your Studio, request Instant Membership and you'll get a one-time code (it looks like PAIRED-XXXXXX). Paste it into your Etsy shop announcement or About section, tell us your shop's address, and we check your public page for the code. Your shop's history does the talking — it covers the track-record part of our artist standard. We also match your real name to the name on your payout account, and every listing you post carries your human-made declaration.", "We decide inside 2 business days — that's our target, and we say so plainly rather than promise it. You can remove the code the moment you're verified. If the code check doesn't prove the shop is yours, nothing is rejected: you simply continue on the standard verification path. Musicians do the same thing with the bio of a Bandcamp, SoundCloud, or Instagram page that's theirs."]}, {"id": "Q4", "q": "How do I sell and ship an original safely?", "a": ["Pack it like it matters — every PAIRED parcel follows the PAIRED Pack & Ship Standard: a rigid box with at least two inches of cushion on every side, corner protectors on framed work, a glassine sheet over the face (never plastic or bubble wrap directly against the surface), and framed pieces and sculpture double-boxed. Flat work travels between rigid boards marked DO NOT BEND; rolled prints go in a rigid tube.", "Ship with tracking, always — delivery confirmation is what closes your sale and releases your share, so the scan protects you as much as the buyer. If a work is damaged in transit, the buyer reports it within 7 days with photos and PAIRED coordinates the carrier claim and the remedy with you. Your listing's own shipping line (carrier, handling time, who pays) is stated on the listing before anyone buys, so there are no surprises on either side."]}, {"id": "Q5", "q": "What are the Sound rules for music?", "a": ["Originals only. At launch, PAIRED sells music you wrote and own — no covers, no remixes, and no samples you can't prove the right to use. Every release carries your rights declaration, and we keep it for the life of your account. Music on PAIRED is human-made: no AI-generated tracks, ever.", "You sell full songs, never previews dressed as songs. You may offer a short preview clip, clearly labeled PREVIEW, so buyers can listen before they buy — what they pay for is the full song, delivered as a secure download plus full playback in their account. Your capacity follows your tier (Solo 5 tracks or 1 album; Paired 50 tracks or 10 albums; Ensemble unlimited), and the caps are printed on the upload screen before you start. You keep 100% of your listed price — no commission, and we cover card processing. Bundles with visual artists are welcome: a bundle publishes only when both artists confirm, and the split is recorded on the listing itself."]}, {"id": "Q6", "q": "How do refunds and disputes work?", "a": ["The short version, in plain words — the full policy lives on our policy page and these words match it.", "If a work never arrives, the buyer is refunded in full. If it arrives damaged or materially different from its listing — medium, dimensions, or condition — the buyer can return it within 14 days of delivery; return shipping is on PAIRED for damage or misdescription, and the refund goes to the original payment method within 10 business days of the work's return delivery. Once delivery is confirmed and the work is as described, a sale is final — a delivered piece doesn't come back on change of mind.", "Commissions run on written milestones agreed before work begins; the buyer's approval at the concept milestone is the point of no return for the deposit, and if an artist can't complete a commission, everything paid for uncompleted milestones is refunded.", "Disputes come to PAIRED support first. We acknowledge within 2 business days and work to a written resolution within 14 days. While a dispute is open on an order, that order's artist payment is held until it resolves — only that order, never an artist's other sales. Memberships: cancelling stops future billing, and the current period runs to its end. And one thing that confuses people: your card statement will show **APEX GRID ENG** — payments are processed by Apex Grid Engineering PLLC (interim, until Paired's own entity stands). That is us."]}, {"id": "Q7", "q": "Why sell here instead of the big marketplaces?", "a": ["Three differences, plainly. First: your work never sits beside AI-generated filler — PAIRED sells human-made art only, in every category, so the catalog your piece joins is people, all the way down. Second: the cost is your membership, stated up front — on visual art you keep 92% (Solo), 95% (Paired) or 97% (Ensemble) of your price, and on music you keep 100%. On the big marketplaces the cost is a stack of per-sale fees that grows with every sale; here there is no maze behind the membership. Third: you're treated like the business you are — paid through Stripe Connect — the only payout rail PAIRED supports, once payouts open (they are not yet active), a dispute freezes one order and never your account, and when you have a question, Ask Paired gives you a direct way to reach our team."]}, {"id": "Q8", "q": "Why buy here?", "a": ["Because of what every piece here has behind it. The artist was verified before they could sell, the listing carries the maker's own human-made declaration, and the evidence is kept for the life of the account — nothing AI-generated is sold here, in any category. You can message the actual artist who made your piece, or commission one directly. You're not buying from a warehouse of infinite copies — you're buying a real thing from a real person, and the platform's rules are built around exactly that.", "PAIRED's planned artwork transaction model is built around delivery confirmation.", "When artwork purchases become available, a sale will close only after delivery is confirmed under the applicable order policy. If an artwork never arrives, the buyer will be entitled to a full refund under that policy.", "Artwork purchases and delivery-confirmation processing are not yet active."]}];
const ASK_ACK=function(ref){return "Got it — thank you. Your question has been received by PAIRED. Your reference is "+ref+". Our team can review your question using this reference. If it's about an order, include your reference when following up — it helps us locate the right record."};
const ASK_FAIL="That didn't go through — your question was not saved, and nothing was sent. Please try again in a moment, or email us directly at info@pairedart.com.";
function askEsc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function askRich(t){return askEsc(t).replace(/\*\*(.+?)\*\*/g,'<b style="color:#fff">$1</b>')}
function askInit(){var list=document.getElementById('askList');if(!list||list.dataset.done)return;list.dataset.done='1';list.innerHTML=ASK_QA.map(function(x,i){return '<div class="ask-item"><button class="ask-q" data-ask="'+i+'" aria-expanded="false">'+askEsc(x.q)+'<span class="ask-chev">+</span></button><div class="ask-a" hidden>'+x.a.map(function(p){return '<p>'+askRich(p)+'</p>'}).join('')+'</div></div>'}).join('');list.addEventListener('click',function(e){var b=e.target.closest('[data-ask]');if(!b)return;var a=b.parentElement.querySelector('.ask-a');var open=a.hidden;list.querySelectorAll('.ask-a').forEach(function(x){x.hidden=true});list.querySelectorAll('.ask-q').forEach(function(x){x.setAttribute('aria-expanded','false')});a.hidden=!open;b.setAttribute('aria-expanded',String(open))});var btn=document.getElementById('askBtn'),panel=document.getElementById('askPanel');function toggle(force){var show=typeof force==='boolean'?force:panel.hidden;panel.hidden=!show;btn.setAttribute('aria-expanded',String(show))}btn.addEventListener('click',function(){toggle()});panel.querySelector('[data-ask-close]').addEventListener('click',function(){toggle(false)});document.getElementById('askForm').addEventListener('submit',function(e){e.preventDefault();var name=document.getElementById('askName').value.trim(),email=document.getElementById('askEmail').value.trim(),q=document.getElementById('askQ').value.trim();if(!name||!email||!q)return;var form=document.getElementById('askForm'),ack=document.getElementById('askAck'),sendBtn=form.querySelector('button[type="submit"]');ack.textContent='Sending your question to PAIRED…';ack.style.color='var(--muted)';if(sendBtn)sendBtn.disabled=true;pairedApi('/v1/support/ask',{method:'POST',timeoutMs:15000,body:{name:name,email:email,question:q}}).then(function(r){if(sendBtn)sendBtn.disabled=false;if(r&&r.ok&&r.data&&r.data.reference){ack.textContent=ASK_ACK(r.data.reference);ack.style.color='var(--lime)';document.getElementById('askQ').value=''}else{ack.textContent=ASK_FAIL;ack.style.color='var(--gold)'}})})}
const WHY_A=[
["Your work never drowns in AI filler.","PAIRED sells human-made art only — no AI-generated work in any category, ever. When a buyer scrolls here, every piece beside yours was made by a person."],
["You keep more — and the cost is stated up front.","Membership is the cost; there is no stack of per-sale fees behind it. On visual art you keep 92% on Solo, 95% on Paired, 97% on Ensemble. On music you keep 100% of your price — PAIRED takes no commission on music, ever."],
["Paid through Stripe Connect.","Artist payouts will be processed through Stripe Connect only — the one payout rail PAIRED supports. Payouts are not yet active: artwork purchases are not yet open, Stripe Connect onboarding is not yet available, and no artist payout has been made."],
["A dispute freezes one order — never your account.","If a sale is disputed, that order's payment waits while it resolves. Your other sales and your balance are never held."],
["ASK PAIRED. GET ANSWERS.","Ask Paired is available throughout the site: common questions have quick answers, and you can send other questions directly to PAIRED through the connected support channel. No ticket void."]
];
const WHY_B=[
["Every piece is verified human-made.","Artists are verified before they sell, every listing carries its maker's own human-made declaration, and the verification evidence is kept for the life of the account."],
["You meet the actual artist.","Message the person who made your piece — the story, the process, the next one. The promise is on the door: find the art, meet the artist."],
["Commissions, direct.","Want something made for you? Commission an artist yourself on the board — brief, price, and progress in the open."],
["BUILT AROUND DELIVERY CONFIRMATION.","When artwork purchases open, a sale will close only after delivery is confirmed. A work that never arrives will qualify for a full refund under PAIRED's applicable order policy. Artwork purchases are not yet active."]
];
function whyInner(){function col(title,sub,rows){return '<div class="why-col"><div class="eyebrow">'+title+'</div><h3 class="why-sub">'+sub+'</h3>'+rows.map(function(r){return '<div class="why-row"><b>'+r[0]+'</b><p>'+r[1]+'</p></div>'}).join('')+'</div>'}return '<div class="section-top"><div><div class="eyebrow">The difference is the point</div><h2 class="section-title">WHY <span class="paint">PAIRED.</span></h2><p class="sub" style="margin-top:12px">PAIRED is the paired artist network — independent artists and the people who love their work, paired directly: the artist’s name before the price, every piece human-made.</p></div></div><div class="why-grid">'+col('For artists','SELLING? HERE&#8217;S YOUR SIDE.',WHY_A)+col('For buyers','BUYING? HERE&#8217;S YOURS.',WHY_B)+'</div>'}
function artCard(a){if(a&&a.medium==='Music'&&a.releaseId)return musicCard(a);if(a&&a.bundleId)return bundleCard(a);let hue=catHue(a.category);let catName=PRISM_CATS.indexOf(a.category)>=0?'<span class="cat-name prism-text">'+safe(a.category)+'</span>':'<span class="cat-name" style="color:'+hue+'">'+safe(a.category)+'</span>';let media=a.img?'<img class="art-photo" src="'+safe(a.img)+'" alt="'+safe(a.title)+' by '+safe(a.artist)+'" loading="lazy">':noImgArt(a);let look=a.img?('background:'+catBg(a.category)):artLook(a);let handle=USERNAMES[a.artist]||'';return `<article class="art-card" data-pattern="split-frame" style="--card-hue:${hue}"><a href="#/art/${a.id}" aria-label="View ${safe(a.title)}"><div class="art-img" style="${look}">${media}<div class="art-overlay"></div><span class="tag">✦ ${safe(a.tag)}</span></div></a><div class="split-frame"><a class="split-artist" href="${handle?'#/artist/'+handle:'#/artists'}" aria-label="Meet ${safe(a.artist)}">${avatarMono(a.artist)}<span class="split-who"><b>${safe(a.artist)}</b><span class="split-what">${catName}${kindChip(a)}</span></span></a>${hmMark(a)?'<div class="hm-row">'+hmMark(a)+'</div>':''}<div class="art-body"><h3>${safe(a.title)}</h3><div class="art-bottom"><strong class="price">${money(a.price)}</strong><div class="art-actions"><button data-action="like" data-id="${a.id}" aria-label="Save artwork">${likes().includes(a.id)?'♥':'♡'}</button><button data-action="share-piece" data-id="${a.id}" aria-label="Share artwork card">SHARE ↗</button><button data-action="add" data-id="${a.id}">ADD +</button></div></div></div></div></article>`}
/* TIERS — single source of truth (Concept v3, founder-locked 2026-10-23).
   Home teaser, Membership page, Sell calculator and proposal math all render
   from this data — no page keeps its own copy of a price, fee, or keep figure. */
const TIER_DATA=[
 {name:'Solo',price:'Free',monthly:0,fee:8,keep200:184,cta:'START FREE',popular:false,listings:'5 live listings',commissions:false,analytics:false,featured:false,badge:false,drops:false,compact:'5 live listings · buyer messaging',blurb:'Start free. Sell your first pieces, talk to every buyer, and pay nothing until the work moves.',features:['5 live listings','Buyer messaging','Secure checkout (demo)']},
 {name:'Paired',price:'$9.99',monthly:9.99,fee:5,keep200:190,cta:'GO PAIRED',popular:true,listings:'Unlimited listings',commissions:true,analytics:true,featured:false,badge:false,drops:false,compact:'Unlimited listings · commissions + analytics',blurb:'The working artist’s tier: unlimited shelves, open commissions, and the numbers that show what is selling.',features:['Unlimited listings','Commissions + analytics','Direct artist-to-buyer messages']},
 {name:'Ensemble',price:'$19.99',monthly:19.99,fee:3,keep200:194,cta:'GO ENSEMBLE',popular:false,listings:'Unlimited listings',commissions:true,analytics:true,featured:true,badge:true,drops:true,compact:'Featured placement · verified badge · live drop events',blurb:'For artists ready to be seen first: featured placement, the verified badge, and a seat at every live drop.',features:['Everything in Paired','Featured placement','Verified badge + live drop events']}
];
const SERPENT_CIRCLE={name:'Inner Circle',price:'$7.99',monthly:7.99};
const FOUNDING_PRICE=6,FOUNDING_MONTHS=24,FOUNDING_FREE_DAYS=60;
function feeLine(t){return t.fee+'% per sale — you keep $'+t.keep200+' on $200 after platform fee'}
function tierCard(t,full){let feats=(full?t.features:[t.compact]).concat([feeLine(t)]);return '<div class="tier'+(t.popular?' popular':'')+'"><div class="eyebrow">'+(t.popular?'✦ FULL ACCESS':'CREATIVE ACCESS')+'</div><h3>'+t.name+'</h3><div class="amount">'+t.price+(t.monthly?'<span> / month</span>':'')+'</div>'+(full?'<p class="tier-blurb">'+t.blurb+'</p>':'')+'<ul>'+feats.map(f=>'<li>'+f+'</li>').join('')+'</ul>'+(t.monthly&&MEMBER_LINKS[t.name]?'<a class="'+(t.popular?'primary':'outline')+'" href="'+safe(MEMBER_LINKS[t.name])+'" target="_blank" rel="noopener">'+t.cta+' ↗</a><p class="buy-disclosure">Your card statement will show APEX GRID ENG. Payments are processed by Apex Grid Engineering PLLC (interim, until Paired’s own entity stands).</p>'+(MEMBER_LINKS_ANNUAL[t.name]?'<p style="margin-top:8px"><a class="text-link" href="'+safe(MEMBER_LINKS_ANNUAL[t.name])+'" target="_blank" rel="noopener">OR PAY IN FULL — '+MEMBER_ANNUAL_AMT[t.name]+'/YEAR (SAVE ~10%) ↗</a></p>':''):'<button class="'+(t.popular?'primary':'outline')+'" data-action="tier" data-tier="'+t.name+'">'+t.cta+' ↗</button>')+'</div>'}
const COMPARE_ROWS=[
 ['Monthly price',t=>t.monthly?t.price+' / month':'Free'],
 ['Listings',t=>t.listings],
 ['Commissions',t=>t.commissions?'Included':'—'],
 ['Artist analytics',t=>t.analytics?'Included':'—'],
 ['Featured placement',t=>t.featured?'Included':'—'],
 ['Verified badge',t=>t.badge?'Included':'—'],
 ['Live drop events',t=>t.drops?'Included':'—'],
 ['Platform fee per sale',t=>t.fee+'%'],
 ['You keep on a $200 sale',t=>'$'+t.keep200+' — after platform fee']
];
function compareTable(){return '<div class="compare-wrap"><table class="compare"><tr><th scope="col">Compare the tiers</th>'+TIER_DATA.map(t=>'<th scope="col">'+t.name+'</th>').join('')+'</tr>'+COMPARE_ROWS.map(r=>'<tr><th scope="row">'+r[0]+'</th>'+TIER_DATA.map(t=>'<td>'+r[1](t)+'</td>').join('')+'</tr>').join('')+'</table></div>'}
function sellKeepLines(){let ids=['keepH','keepP','keepV'];return TIER_DATA.map(function(t,i){return t.name+(t.monthly?' '+t.price+'/mo':' (free)')+': keep <b id="'+ids[i]+'">$'+t.keep200+'</b> <span class="meta">after platform fee</span>'}).join('<br>')}

/* ═══ LOOK PASS V1 — THE PAIRING DESIGN LANGUAGE (2026-10-30; consult:
   CONSULT-2026-10-30-CHATGPT-LOOKPASS.md). Six reusable compositions:
   01 DIPTYCH (two frames, one story — the hero) · 02 SPLIT FRAME
   (artist | art — artCard) · 03 PRISM DUET (two colors meet across a
   boundary; plum = creativity, amber = connection) · 04 CALL & RESPONSE
   (alternating blocks — Board threads, the Common Room) · 05 THE
   COLLABORATION BRIDGE (musician | THE PAIR | painter — Sound) ·
   06 THE OPEN PAIR (one side filled, one side waiting — the three
   early-access doors). Pairing is a rhythm, never a forced grid. ═══ */
const DUET_PLUM='#8B7CFF',DUET_AMBER='#FFB84D';
function pairSeam(label){return '<div class="pair-seam" aria-hidden="true"><span class="pair-seam-line"></span>'+(label?'<b class="pair-seam-word">'+safe(label)+'</b>':'')+'<span class="pair-seam-line"></span></div>'}
function duetBar(a,b){return '<div class="duet-bar" style="--duet-a:'+(a||DUET_PLUM)+';--duet-b:'+(b||DUET_AMBER)+'" aria-hidden="true"></div>'}
/* HERO ARTIST FRAME — the living half of the hero diptych: whoever made
   the piece on stage, in their own words (their catalog attestation). */
function heroArtistFrame(){let pieces=SEED.filter(a=>a.img);if(!pieces.length)return '';let ix=Math.max(0,Math.min(state.spotIx||0,pieces.length-1));let cur=pieces[ix];let firstLine=String(cur.attest||'').split('. ')[0];return '<figure class="hero-artist-frame" id="heroArtistFrame"><div class="haf-top">'+avatarMono(cur.artist)+'<div class="haf-id"><b id="hafName">'+safe(cur.artist)+'</b><span id="hafMeta">@'+safe(USERNAMES[cur.artist]||'')+' · '+safe(cur.category)+'</span></div></div><blockquote class="haf-quote" id="hafQuote">“'+safe(firstLine)+'.”</blockquote><div class="haf-actions"><a class="outline" id="hafMeet" href="#/artist/'+safe(USERNAMES[cur.artist]||'')+'" style="text-decoration:none;display:inline-flex;align-items:center">MEET THE ARTIST ↗</a>'+followBtn(cur.artist)+'</div><figcaption class="haf-cap">The artist behind the frame paired with this one — every piece in this house has a person attached.</figcaption></figure>'}
/* ── THE THREE DOORS (pattern 06, THE OPEN PAIR) ──
   v89 (intake honesty — ChatGPT verdict 2026-11-25): each door saves a
   PRIVATE DRAFT on this device and nothing more. The copy says exactly
   that: no door produces a receipt, a list membership, or a promise of
   word at launch. Saved / submitted / received are different states,
   and these doors only ever reach the first one. The founding SEAT is
   the Stripe membership — a separate act; a saved draft is NOT the
   founding list and the two never merge. */
const DOOR_KINDS={
 artist:{num:'01',title:'YOUR FOUNDING ARTIST APPLICATION',formId:'doorArtistForm',msgId:'doorArtistMsg',cta:'Submit application',line:'Send your application to the PAIRED team for review. PAIRED records it and returns a submission reference you can track in your account.',note:'Submitting sends your application to PAIRED. Prefer to prepare first? The draft button saves on this device only — a draft is not transmitted to PAIRED and is not visible to our team.'},
 buyer:{num:'02',title:'YOUR COLLECTOR PROFILE',formId:'doorBuyerForm',msgId:'doorBuyerMsg',cta:'Submit to PAIRED',line:'Tell us what you are hoping to find, and send it to PAIRED. You will receive a submission reference — no account needed.',note:'Submitting sends this information to PAIRED. Prefer to prepare first? The draft button saves on this device only — a draft is not transmitted to PAIRED and is not visible to our team.'},
 collab:{num:'03',title:'YOUR COLLABORATION PROPOSAL',formId:'doorCollabForm',msgId:'doorCollabMsg',cta:'Submit proposal',line:'Painters, musicians, makers of every kind: tell us your craft and who you hope to pair with, and send your proposal to PAIRED for review.',note:'Submitting sends this information to PAIRED. Prefer to prepare first? The draft button saves on this device only — a draft is not transmitted to PAIRED and is not visible to our team.'}};
function doorList(kind){return kind==='artist'?foundingApps():get(kind==='buyer'?STORE.buyers:STORE.collab,[])}
function doorCard(kind){let d=DOOR_KINDS[kind];let onList=doorList(kind).length>0;let form='';
 /* v89 verdict: the Founding membership CTA rides the ARTIST door only — a
    separate Stripe act, never merged with the private draft above it. */
 let foundingCta=kind==='artist'?'<div class="founding-cta" style="margin-top:16px;border-top:1px solid #2c2c35;padding-top:16px"><div class="eyebrow" style="margin-bottom:10px">✦ Founding membership — a separate step</div><a class="primary" href="'+safe(FOUNDING_LINK)+'" target="_blank" rel="noopener" style="text-decoration:none;display:inline-flex;align-items:center">CLAIM YOUR FOUNDING SEAT ↗</a><p style="margin-top:10px;line-height:1.6">$6/month locked for 24 months. First 60 days free. Membership enrollment is live.</p><p style="margin-top:8px"><a class="text-link" href="'+safe(FOUNDING_FULL_LINK)+'" target="_blank" rel="noopener">OR PAY THE FULL 2-YEAR TERM — $118.80 ONCE (SAVE ~10%) ↗</a></p><p class="form-note">Membership does not mean your application has been submitted or approved.</p></div>':'';
 if(kind==='artist'){form=`<form id="${d.formId}" class="form-grid door-form"><div class="form-group"><label for="daName">ARTIST NAME / USERNAME *</label><input id="daName" class="field" name="name" placeholder="e.g. rainbow.rebel_ink" required maxlength="70"></div><div class="form-group"><label for="daEmail">EMAIL ADDRESS *</label><input id="daEmail" class="field" name="email" type="email" placeholder="you@example.com" required maxlength="120"></div><div class="form-group"><label for="daCategory">PRIMARY CATEGORY *</label><select id="daCategory" class="field" name="category">${CATEGORIES.map(c=>`<option>${c}</option>`).join('')}</select></div><div class="form-group"><label for="daCommissions">COMMISSIONS *</label><select id="daCommissions" class="field" name="commissions"><option>Yes — commissions open</option><option>Not yet — listings first</option></select></div><div class="form-group full"><label for="daWork">SHOW US YOUR WORK *</label><textarea id="daWork" name="work" placeholder="A portfolio link, or a few lines about what you make." required maxlength="900"></textarea></div><div class="form-group full"><label for="daWhy">WHY PAIRED, WHY NOW? — ONE LINE</label><input id="daWhy" class="field" name="why" placeholder="One honest line is plenty." maxlength="220"></div><div class="full"><button class="primary" type="submit">${d.cta}</button> <button class="btn ghost" type="button" data-door-draft="${kind}">Save a private draft instead</button><p id="${d.msgId}" style="margin-top:10px;line-height:1.6" role="alert"></p><p class="form-note">${d.note}</p></div></form>`}
 else if(kind==='buyer'){form=`<form id="${d.formId}" class="form-grid door-form"><div class="form-group"><label for="dbName">YOUR NAME *</label><input id="dbName" class="field" name="name" placeholder="Your name" required maxlength="70"></div><div class="form-group"><label for="dbEmail">EMAIL ADDRESS *</label><input id="dbEmail" class="field" name="email" type="email" placeholder="you@example.com" required maxlength="120"></div><div class="form-group full"><label for="dbInterest">WHAT ARE YOU HOPING TO FIND?</label><select id="dbInterest" class="field" name="interest"><option>Original art for my home</option><option>A commission — a portrait or a pet portrait</option><option>A commission — something that does not exist yet</option><option>Art as a gift</option><option>Not sure yet — show me around</option></select></div><div class="full"><button class="primary" type="submit">${d.cta}</button> <button class="btn ghost" type="button" data-door-draft="${kind}">Save a private draft instead</button><p id="${d.msgId}" style="margin-top:10px;line-height:1.6" role="alert"></p><p class="form-note">${d.note}</p></div></form>`}
 else{form=`<form id="${d.formId}" class="form-grid door-form"><div class="form-group"><label for="dcName">YOUR NAME *</label><input id="dcName" class="field" name="name" placeholder="Your name or artist name" required maxlength="70"></div><div class="form-group"><label for="dcEmail">EMAIL ADDRESS *</label><input id="dcEmail" class="field" name="email" type="email" placeholder="you@example.com" required maxlength="120"></div><div class="form-group"><label for="dcCraft">YOUR CRAFT *</label><select id="dcCraft" class="field" name="craft"><option>Painter</option><option>Musician</option><option>Illustrator</option><option>Photographer</option><option>Sculptor</option><option>Mixed media</option><option>Writer / poet</option><option>Another craft</option></select></div><div class="form-group"><label for="dcPair">I HOPE TO PAIR WITH…</label><select id="dcPair" class="field" name="pair"><option>A musician</option><option>A painter</option><option>An illustrator</option><option>A photographer</option><option>Whoever the work calls for</option></select></div><div class="full"><button class="primary" type="submit">${d.cta}</button> <button class="btn ghost" type="button" data-door-draft="${kind}">Save a private draft instead</button><p id="${d.msgId}" style="margin-top:10px;line-height:1.6" role="alert"></p><p class="form-note">${d.note}</p></div></form>`}
 return `<div class="panel door-card" data-door="${kind}"><span class="door-num">${d.num}</span><h3>${d.title}</h3><p class="sub" style="margin-bottom:14px">${d.line}</p>${kind==='artist'&&!pairedSignedIn()?'<p class="form-note" style="margin:-4px 0 14px">Not signed in? You can prepare and save a private draft on this device. Sign in to submit your application to PAIRED for review.</p>':''}${onList?'<p style="margin:0 0 14px"><span class="badge" style="background:#123f2a;color:#b8ffd2">✦ PRIVATE DRAFT SAVED — ON THIS DEVICE ONLY</span></p>':''}${form}${foundingCta}${duetBar(kind==='artist'?DUET_PLUM:kind==='buyer'?DUET_AMBER:'#FF5C8A',kind==='artist'?DUET_AMBER:kind==='buyer'?'#39D0C4':DUET_PLUM)}</div>`}
function connectDoors(){return `<section class="section lp-doors-sec"><div class="shell"><div class="section-top"><div><div class="eyebrow eb-amber">Early access · three doors</div><h2 class="section-title">WHERE DO YOU <span class="paint">CONNECT?</span></h2><p class="sub">Every original has its pair — and every person who walks in has a door. Three doors, three separate private drafts: each one is saved on this device only, none of them is sent to PAIRED, and none of them is a membership.</p></div></div><div class="doors-grid">${doorCard('artist')}${doorCard('buyer')}${doorCard('collab')}</div></div></section>`}
function submitDoorInterest(kind,d){
 let name=String(d.name||'').trim(),email=String(d.email||'').trim(),interest=String(d.interest||'').trim();
 if(name.length<2)return{ok:false,msg:'Tell us your name — every draft here is a person’s own work, not an address.'};
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return{ok:false,msg:'That email does not look complete — check it and save again.'};
 let bc=bioCheck(name+' '+interest);
 if(!bc.ok)return{ok:false,msg:bc.why==='contact'?'🛡 Contact details can’t ride in the text fields — your email stays private inside the draft itself.':'🛡 Our safety check flagged words in your entry, so it has not been stored. Try a kinder wording.'};
 let key=kind==='buyer'?STORE.buyers:kind==='collab'?STORE.collab:STORE.room;
 let apps=get(key,[]),nu=foundingNorm(name),ne=email.toLowerCase();
 if(apps.some(a=>foundingNorm(a.name)===nu||String(a.email||'').toLowerCase()===ne))return{ok:false,msg:'This name or email already has a private draft on this device — one draft per person, and yours is already saved here.'};
 let app={id:Date.now(),name:name,email:email,interest:interest,at:Date.now()};set(key,[app,...apps]);
 addAlert(kind,'✦ Private draft saved for '+name+' ('+(kind==='buyer'?'collector profile':kind==='collab'?'collaboration proposal':'the Common Room')+') — saved on this device only; PAIRED has not received it.',kind==='room'?'#/common':'#/');
 return{ok:true,app:app}}
/* ── THE COMMON ROOM — the people↔people engine's door. Honest state:
   COMING SOON. Scheduled-gathering concepts, an interest list, and no
   simulation of a live room anywhere: no counts, no attendance, no
   chat UI. Activation order (post-LLC + moderation): scheduled rooms
   first, persistent chat later. ── */
const ROOM_GATHERINGS=[
 {name:'Meet the Artists',line:'Founding artists introduce themselves and their work — questions from the floor, stories from the studio, first names learned.'},
 {name:'Two Creators, One Creation',line:'A painter and a musician take one brief and build a Pair in front of the room — THE PAIR, live.'},
 {name:'Commission Nights',line:'Buyers bring the piece they wish existed; artists answer in the room and carry the conversation to the Board.'},
 {name:'Drop Previews',line:'The next Drop walked through by the artists in it, before the wall opens to everyone.'}];
function roomFaces(){let faces=[SEED[0].artist,SEED[5].artist,MUSICIANS[0].name,MUSICIANS[3].name];return faces.map(function(n){return '<span class="room-face">'+avatarMono(n)+'</span>'}).join('')+'<span class="room-thread" aria-hidden="true"></span>'}
function commonRoomDoor(){return `<section class="section alt lp-room-sec"><div class="shell"><div class="room-door"><div class="room-visual"><div class="room-faces" aria-hidden="true">${roomFaces()}</div><p class="meta" style="text-align:center;margin-top:12px">Creators, paired — the room’s whole idea.</p></div><div><div class="eyebrow eb-teal">The Common Room · Now open</div><h2 class="section-title" style="font-size:clamp(30px,4.6vw,54px)">WHERE CREATORS MEET <span class="paint">CREATORS.</span></h2><p class="sub">The marketplace pairs people with art. The Common Room pairs people with people — scheduled gatherings, moderated, where collaborations start. The Common Room is available to signed-in PAIRED members. Sign in to enter and take part.</p><div class="actions"><a class="primary" href="#/common" style="text-decoration:none;display:inline-flex;align-items:center">STEP UP TO THE DOOR →</a><span class="badge" style="background:#1d5c38;color:#b8ffd2">MEMBER ACCESS</span><span class="meta">A space for signed-in PAIRED members.</span></div></div></div></div></section>`}
function commonRoom(){if(pairedSignedIn()){try{pairedRefreshRoom()}catch(e){}return roomLive()}return roomSignedOut()}
function roomLegacyDoor(){let apps=get(STORE.room,[]);return `<div class="page-hero" style="--ph:#39D0C4"><div class="shell"><div class="eyebrow">The Common Room · PAIRED’s gathering place</div><h1 class="page-title">WHERE CREATORS MEET <span class="paint">CREATORS.</span></h1><p class="sub">The room where the network meets itself — painters, musicians, buyers and makers in one scheduled, moderated space. It is being built honestly: the door is here, the room opens on schedule, and nothing about it is faked in the meantime — one room of <a class="text-link" href="#/">the paired artist network</a>, and the art is its front door.</p><div style="margin-top:16px"><span class="badge room-soon">COMING SOON — NOT YET OPEN</span></div></div></div>
<section class="section"><div class="shell"><div class="room-stage"><div class="room-visual"><div class="room-faces" aria-hidden="true">${roomFaces()}</div><p class="meta" style="text-align:center;margin-top:14px">Paired portrait frames — two painters and two musicians from the demo house, standing in for the room to come.</p></div><div class="panel room-state"><div class="eyebrow">The honest state of the room</div><h3 style="margin:8px 0 10px">THIS IS A DOOR, NOT A ROOM — YET.</h3><p style="line-height:1.8">The Common Room is <b style="color:#fff">not an active chat</b>. Nobody is in it right now, there is no live feed, and joining the interest list below is <b style="color:#fff">not a reservation</b> — it is an interest list, nothing more, and the people on it will be the first to know when the first gathering is scheduled. The room opens with scheduled, moderated gatherings once the production marketplace is live; a persistent open chat comes later, only when moderation can hold it.</p></div></div></div></section>
<section class="section alt"><div class="shell"><div class="section-top"><div><div class="eyebrow eb-teal">When it opens · scheduled gatherings</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">FIRST <span class="paint">GATHERINGS.</span></h2><p class="sub">Concepts, not a calendar — no dates are promised and no attendance is invented. Every gathering is a pairing: two sides of the house, one room, a host holding the thread.</p></div></div><div class="steps">${ROOM_GATHERINGS.map((g,i)=>`<div class="step"><span class="number">0${i+1}</span><h3>${safe(g.name.toUpperCase())}</h3><p>${safe(g.line)}</p></div>`).join('')}</div></div></section>
<section class="section"><div class="shell two-col"><div><div class="eyebrow eb-amber">The Common Room interest list</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">JOIN THE <span class="paint">LIST.</span></h2><p class="sub" style="margin-bottom:16px">One list, one purpose: the Common Room. Joining it signs you up for nothing else.</p>${apps.length?`<div class="panel" style="margin-bottom:18px"><div class="eyebrow">On this device</div>${apps.map(a=>`<p style="margin:10px 0 0"><span class="badge" style="background:#123f2a;color:#b8ffd2">✦ ON THE COMMON ROOM LIST (demo — stored on this device)</span></p><p class="meta" style="margin-top:8px">${safe(a.name)} · ${safe(a.interest)} · joined ${new Date(a.at).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</p>`).join('')}</div>`:''}<div class="panel"><form id="roomForm" class="form-grid"><div class="form-group"><label for="rmName">YOUR NAME *</label><input id="rmName" class="field" name="name" placeholder="Your name" required maxlength="70"></div><div class="form-group"><label for="rmEmail">EMAIL ADDRESS *</label><input id="rmEmail" class="field" name="email" type="email" placeholder="you@example.com" required maxlength="120"></div><div class="form-group full"><label for="rmKind">I AM JOINING AS…</label><select id="rmKind" class="field" name="interest"><option>An artist</option><option>A musician</option><option>A buyer / collector</option><option>A collaborator — another craft</option><option>Just curious</option></select></div><div class="full"><button class="primary" type="submit">JOIN THE COMMON ROOM LIST ✦</button><p id="roomMsg" style="margin-top:10px;line-height:1.6" role="alert"></p><p class="form-note">Demo honesty: this list is stored only in this browser (slither-room-v1) and is never sent anywhere. Joining is not an active chat and not a reservation — when the first gathering is scheduled, this list hears first.</p></div></form></div></div>
<aside><div class="eyebrow" style="margin-bottom:12px">How a gathering runs · call &amp; response</div><div class="cr-flow"><div class="cr-block cr-call"><b>THE HOST CALLS</b><p>A question, a brief, a piece on the wall — the host opens the thread and holds it.</p></div><div class="cr-block cr-resp"><b>THE ROOM RESPONDS</b><p>Artists answer with work, not noise: a sketch, a demo, a price, a story.</p></div><div class="cr-block cr-call"><b>PAIRS FORM</b><p>Two responses meet — a painter and a musician, a buyer and a maker — and the host introduces them.</p></div><div class="cr-block cr-resp"><b>THE WORK MOVES TO THE THREAD</b><p>Talk in the room; close in the thread. Agreements, proposals and delivery live where they are protected.</p></div></div></aside></div></section>`}
function home(){let catPills=['All art','Painting','Digital Art','Illustration','Photography','Sculpture','Mixed Media','Custom Portraits','Pet Portraits'].map(n=>'<button class="pill '+(n===state.category?'active':'')+'" data-action="category" data-cat="'+safe(n)+'" style="--pill-hue:'+catHue(n)+'"'+(n===state.category&&PRISM_CATS.indexOf(n)>=0?' data-prism="1"':'')+'">'+safe(n)+'</button>').join('');
let prio={Trending:0,Featured:1,Popular:2,New:3};let trendCards=[...all()].sort((a,b)=>((prio[a.tag]===undefined?4:prio[a.tag])-(prio[b.tag]===undefined?4:prio[b.tag]))).slice(0,8).map(artCard).join('');
let freshBriefs=wallBriefs().slice(0,3).map(b=>briefCard(b)).join('');
let faNames=[...new Set(all().map(a=>a.artist))].sort((a,b)=>a.localeCompare(b));
let podium=faNames.slice(0,3).map((n)=>'<div class="panel" style="text-align:center;padding:26px 20px">'+avatarMono(n,'margin:10px auto')+'<h3 style="font-size:22px">'+safe(n)+'</h3><div style="margin-top:6px">'+ageBadge(AGES[n])+'</div><p class="meta" style="margin-top:6px">'+artistCategories(n).map(safe).join(' \u00b7 ')+'</p><div class="actions" style="justify-content:center"><button class="outline" data-action="contact" data-artist="'+safe(n)+'">OPEN DEMO CHAT \u2709</button><span class="meta" style="display:block;margin-top:6px">Local demonstration only. Messages are saved in this browser and are not delivered to the artist.</span></div></div>').join('');
let names=[...new Set(all().map(a=>a.artist))];let spot=spotlightArtist();let spotPieces=all().filter(a=>a.artist===spot);
let spotPanel='<div class="artist-spot">'+avatarMono(spot)+'<div style="flex:1;min-width:230px"><h3>'+safe(spot)+'</h3><p class="meta" style="color:var(--cyan);font-weight:700">@'+safe(USERNAMES[spot]||'')+'</p><div style="margin:6px 0">'+ageBadge(AGES[spot])+'</div></div><button class="outline" data-action="contact" data-artist="'+safe(spot)+'">OPEN DEMO CHAT ✉</button><span class="meta" style="display:block;margin-top:6px">Local demonstration only. Messages are saved in this browser and are not delivered to the artist.</span>'+followBtn(spot)+'</div>';
let spotCards=spotPieces.map(artCard).join('');
let tierTeaser=TIER_DATA.map(t=>tierCard(t,false)).join('');

return `<section class="hero lp-hero"><div class="shell"><div class="lp-pair"><div class="hero-copy lp-copy"><div class="eyebrow">✦ The Original Art Marketplace</div><h1>ART FINDS YOU. PEOPLE BRING IT TO <span class="you-prism">LIFE.</span></h1><p class="lp-tagline">Pairing people to the new world of art.</p><p class="hero-sub">Painters, photographers, illustrators, sculptors, printmakers, fiber and digital artists — every medium, every piece human-made. Discover something extraordinary, meet its creator, or commission your own.</p><form id="homeSearchForm" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px;max-width:100%"><input class="field" id="homeSearch" placeholder="Search pieces, artists, styles…" aria-label="Search art and artists" style="flex:1;min-width:min(230px,100%)"><button class="primary" type="submit">SEARCH ✦</button></form><div class="actions" style="margin-top:18px"><a class="primary cta-acid" href="#/explore">Explore Original Art</a><a class="outline" href="#/board">Commission an Artist</a></div><div class="proof" style="margin-top:22px"><span><b>✦</b> REAL ARTISTS</span><span><b>◉</b> DIRECT CONNECTION</span><span><b>∞</b> ENDLESS CREATIVITY</span></div><div class="pledge-band"><span class="pz">\u2726</span> REAL ART. REAL ARTISTS. NOTHING AI-MADE IS SOLD HERE.</div></div><div class="lp-frames"><div class="lp-frame lp-frame-art">${heroSpotlight()}</div>${pairSeam('MEETS')}<div class="lp-frame lp-frame-who">${heroArtistFrame()}</div></div></div></div></section>${dropBanner()}
<section class="section"><div class="shell"><div class="section-top"><div><div class="eyebrow eb-violet">Find your obsession</div><h2 class="section-title">EVERY STYLE.<br><span class="paint">EVERY STORY.</span></h2></div><a class="text-link" href="#/explore">EXPLORE ALL ART ↗</a></div><div class="pills" style="margin-bottom:22px">${catPills}</div><div class="categories">${[['Painting','assets/tile-painting.webp'],['Digital Art','assets/tile-digital.webp'],['Illustration','assets/tile-illustration.webp'],['Photography','assets/tile-photography.webp'],['Sculpture','assets/tile-sculpture.webp'],['Mixed Media','assets/tile-mixed.webp'],['Custom Portraits','assets/tile-portraits.webp'],['Pet Portraits','assets/tile-pets.webp'],['All art','assets/tile-all.webp']].filter(function(pair){return pair[0]==='All art'||stockedCats().indexOf(pair[0])>=0}).map(([n,t],ix)=>{let th=catHue(n);let mate=ix%2?DUET_AMBER:DUET_PLUM;return `<button class="category duet-tile" style="--h:${th};--duet-a:${th};--duet-b:${mate}" data-action="category" data-cat="${safe(n)}"><img class="cat-img" src="${t}" alt="${safe(n)} artwork" loading="lazy"><span class="cat-scrim"></span><span class="cat-duet" aria-hidden="true"></span><strong class="cat-label"><span class="cat-star">✦</span> ${safe(n)} <span class="cat-arrow">↗</span></strong></button>`}).join('')}</div></section>
<section class="section alt wash-violet"><div class="shell"><div class="section-top"><div><div class="eyebrow eb-pink">Trending now · fresh off the easel</div><h2 class="section-title">TRENDING <span class="paint">PIECES.</span></h2><p class="sub">The pieces collectors are circling right now. Meet the one you love, then message its creator directly.</p></div><a class="text-link" href="#/explore">SHOP THE COLLECTION ↗</a></div><div class="art-grid">${trendCards}</div></div></section>
<section class="section"><div class="shell">${whyInner()}</div></section>${freshToday()}${followStrip()}<section class="section wash-amber"><div class="shell"><div class="section-top"><div><div class="eyebrow eb-amber">Live demand · the Commission Board</div><h2 class="section-title">BUYERS ARE <span class="paint">ASKING.</span></h2><p class="sub">Example briefs from the Commission Board — collectors describing the piece they wish existed. Prepare a private draft for the one that grabs you.</p></div><a class="text-link" href="#/board">SEE THE WHOLE WALL →</a></div><div class="brief-grid">${freshBriefs}</div><div class="actions"><a class="outline" href="#/board" style="text-decoration:none;display:inline-flex;align-items:center">PREPARE A BRIEF ↗</a></div></div></section>
<section class="section alt wash-rose"><div class="shell"><div class="section-top"><div><div class="eyebrow eb-gold">The founding artists</div><h2 class="section-title">FOUNDING <span class="paint">ARTISTS.</span></h2><p class="sub">A curated introduction to PAIRED's founding artists. No artwork sales have occurred yet. No seller performance data exists. These are founding artists.</p></div><a class="text-link" href="#/top">MEET THE FOUNDING ARTISTS →</a></div><div class="art-grid">${podium}</div></div></section>
<section class="section"><div class="shell"><div class="section-top"><div><div class="eyebrow eb-rose">Artist spotlight · this week</div><h2 class="section-title">IN THE <span class="paint">SPOTLIGHT.</span></h2></div><a class="text-link" href="#/spotlight">THE FULL SPOTLIGHT →</a></div>${spotPanel}<div class="art-grid" style="margin-top:21px">${spotCards}</div></div></section>
<section class="section alt"><div class="shell"><div class="section-top"><div><div class="eyebrow eb-lime">Three moves. Infinite possibilities.</div><h2 class="section-title">CREATE. <span class="paint">CONNECT.</span> SELL.</h2></div></div><div class="steps"><div class="step"><span class="number">01</span><h3>MAKE YOUR MARK</h3><p>Set up your artist identity and post work worth talking about.</p></div><div class="step"><span class="number">02</span><h3>START THE CONVERSATION</h3><p>Let collectors ask questions and get to know the artist behind each piece.</p></div><div class="step"><span class="number">03</span><h3>BUILD YOUR CREATIVE BUSINESS</h3><p>Set pricing, manage your gallery, and grow your audience on your terms.</p></div></div></div></section>
<section class="section"><div class="shell"><div class="banner"><div><div class="eyebrow">Calling every creator</div><h2>DON'T JUST MAKE ART.<br>MAKE MOVES.</h2><p>Your work deserves more than a scroll. Build your storefront, set your own prices, and connect directly with your buyers.</p></div><a class="primary" href="#/sell">OPEN YOUR STUDIO ↗</a></div></div></section><section class="section alt"><div class="shell"><div class="panel" style="max-width:920px;margin:auto"><div class="eyebrow">What PAIRED is</div><p style="font-size:19px;line-height:1.85;margin:14px 0 0">PAIRED is an online marketplace where independent artists sell original, human-made art and take commissions directly from collectors. You browse by category, message the artist who made the piece, and agree the work in that same conversation — the artist's name comes before the price, and no AI-generated work is sold here. It is built for the next generation of artists, and for collectors who would rather buy from a person than a warehouse.</p></div></div></section>
<section class="section grotto-band"><div class="shell"><div class="section-top"><div><div class="eyebrow eb-pink">Membership</div><h2 class="section-title">SELL ON <span class="paint">YOUR TERMS.</span></h2><p class="sub">Start free, upgrade when the work sells — and cancel in two taps, always. Collectors join Inner Circle for early drops and first shot at commission slots.</p></div><a class="text-link" href="#/membership">SEE MEMBERSHIP →</a></div><div class="membership">${tierTeaser}</div><p class="meta" style="margin-top:14px">Collectors: <b style="color:#fff">Inner Circle</b> — ${SERPENT_CIRCLE.price}/mo for early drops, first commission slots, and the collection vault. Membership billing is live — joining takes you to secure checkout.</p></div></section>
<section class="section" style="padding-top:34px"><div class="shell two-col" style="align-items:center"><div><div class="eyebrow eb-violet">The mark of the house</div><h2 class="section-title">EVERY ORIGINAL HAS ITS <span class="paint">PAIR.</span></h2><p class="sub">A brushstroke and a soundwave, interlocked — that is the PAIRED mark. A painting finds its song. A song finds its wall. An artist finds the person who was always meant to own the work. The rule for this place is simple: real art, by real artists, signed by the hand that made it.</p><div class="row" style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap"><a class="primary" href="#/founders" style="text-decoration:none;padding:12px 18px;border-radius:12px">MEET THE FOUNDER ↗</a><a class="outline" href="#/membership" style="text-decoration:none;padding:12px 18px;border-radius:12px">JOIN THE HOUSE →</a></div></div><div style="text-align:center"><img src="assets/paired-mark.svg" alt="The PAIRED interlock mark — a brushstroke and a soundwave interlocking into one glyph" style="width:100%;max-width:420px;display:block;margin:0 auto;filter:drop-shadow(0 22px 34px rgba(0,0,0,.6))"><p class="meta" style="margin-top:12px">The interlock: nothing here stands alone — every original has its pair.</p></div></div></section>
${connectDoors()}${commonRoomDoor()}`}

/* HERO SPOTLIGHT (V5, ChatGPT steer) — the featured card is a living
   spotlight: it crossfades through the catalog pieces that carry art,
   ~6s a piece, with a light-sweep sheen. Controls: prev/next arrows and
   dots (tap to jump). Pauses on hover/focus. prefers-reduced-motion:
   no auto-advance, no sweep (CSS kills the sheen too). The caption and
   the card's hue glow track the piece on stage. */
function heroSpotlight(){let pieces=SEED.filter(a=>a.img);if(!pieces.length)return '';let ix=Math.max(0,Math.min(state.spotIx||0,pieces.length-1));let cur=pieces[ix];
let slides=pieces.map((a,i)=>'<img class="spot-img'+(i===ix?' on':'')+'" src="'+safe(a.img)+'" alt="'+safe(a.title)+' by '+safe(a.artist)+'" data-spot-img="'+i+'"'+(i===ix?' fetchpriority="high"':' loading="lazy"')+'>').join('');
let dots=pieces.map((a,i)=>'<button type="button" class="spot-dot'+(i===ix?' on':'')+'" data-action="spot-dot" data-ix="'+i+'" aria-label="Show '+safe(a.title)+'"></button>').join('');
return '<figure class="hero-feature" id="heroFeature" style="--spot-hue:'+catHue(cur.category)+'"><div class="hero-art" id="heroArt" style="background:'+catBg(cur.category)+'"><a class="hero-art-link" id="heroArtLink" href="#/art/'+cur.id+'" aria-label="View '+safe(cur.title)+' by '+safe(cur.artist)+'">'+slides+'<span class="sheen" aria-hidden="true"></span><span class="art-overlay"></span></a><span class="tag" id="heroTag">✦ '+safe(cur.tag)+'</span><div class="spot-ctl"><button type="button" class="spot-arrow" data-action="spot-prev" aria-label="Previous artwork">‹</button><div class="spot-dots">'+dots+'</div><button type="button" class="spot-arrow" data-action="spot-next" aria-label="Next artwork">›</button></div></div><figcaption><div><b id="heroCapTitle">'+safe(cur.title)+'</b><span id="heroCapMeta">by '+safe(cur.artist)+' · '+safe(cur.medium)+'</span></div><div class="hero-price" id="heroCapPrice">'+money(cur.price)+'</div></figcaption></figure>'}
function spotPieces(){return SEED.filter(a=>a.img)}
function spotShow(ix){try{let pieces=spotPieces();if(!pieces.length)return;ix=((ix%pieces.length)+pieces.length)%pieces.length;state.spotIx=ix;let fig=document.getElementById('heroFeature');if(!fig||!fig.querySelectorAll)return;let a=pieces[ix];
 if(fig.style&&fig.style.setProperty)fig.style.setProperty('--spot-hue',catHue(a.category));
 fig.querySelectorAll('[data-spot-img]').forEach(function(im){if(im.classList)im.classList.toggle('on',Number(im.dataset&&im.dataset.spotImg)===ix)});
 fig.querySelectorAll('.spot-dot').forEach(function(d,i){if(d.classList)d.classList.toggle('on',i===ix)});
 let art=document.getElementById('heroArt');if(art&&art.style)art.style.background=catBg(a.category);
 let link=document.getElementById('heroArtLink');if(link&&link.setAttribute){link.setAttribute('href','#/art/'+a.id);link.setAttribute('aria-label','View '+a.title+' by '+a.artist)}
 let t=document.getElementById('heroCapTitle');if(t)t.textContent=a.title;
 let m=document.getElementById('heroCapMeta');if(m)m.textContent='by '+a.artist+' · '+a.medium;
 let p=document.getElementById('heroCapPrice');if(p)p.textContent=money(a.price);
 let tg=document.getElementById('heroTag');if(tg)tg.textContent='✦ '+a.tag;
 /* ROTATION SYNC — the artist half of the diptych tracks the SAME rotation:
    when the piece on stage changes, its artist changes in the same
    beat. In-place text/attribute swaps only (mirrors the caption
    updates above) — no re-render, no new timer, no layout shift. */
 let haf=document.getElementById('heroArtistFrame');
 if(haf){let av=haf.querySelector?haf.querySelector('.artist-avatar'):null;if(av)av.textContent=monogram(a.artist);
  let hn=document.getElementById('hafName');if(hn)hn.textContent=a.artist;
  let hm=document.getElementById('hafMeta');if(hm)hm.textContent='@'+(USERNAMES[a.artist]||'')+' · '+a.category;
  let hq=document.getElementById('hafQuote');if(hq)hq.textContent='“'+String(a.attest||'').split('. ')[0]+'.”';
  let hMeet=document.getElementById('hafMeet');if(hMeet&&hMeet.setAttribute)hMeet.setAttribute('href','#/artist/'+(USERNAMES[a.artist]||''));
  let fb=haf.querySelector?haf.querySelector('.follow-btn'):null;
  if(fb){let on=isFollowing(a.artist);if(fb.setAttribute){fb.setAttribute('data-artist',a.artist);fb.setAttribute('aria-pressed',on?'true':'false')}if(fb.dataset)fb.dataset.artist=a.artist;if(fb.classList)fb.classList.toggle('following',on);fb.textContent=on?'✦ FOLLOWING':'✦ FOLLOW'}}}catch(e){}}
let spotTimer=null,spotPaused=false;
function spotInit(){try{if(spotTimer){clearInterval(spotTimer);spotTimer=null}
 let fig=document.getElementById('heroFeature');if(!fig||!fig.addEventListener)return;if(spotPieces().length<2)return;
 spotPaused=false;
 fig.addEventListener('mouseenter',function(){spotPaused=true});
 fig.addEventListener('mouseleave',function(){spotPaused=false});
 fig.addEventListener('focusin',function(){spotPaused=true});
 fig.addEventListener('focusout',function(){spotPaused=false});
 /* The artist frame pauses the same rotation — its Meet/Follow
    actions must never rotate out from under the visitor's cursor. */
 let hafEl=document.getElementById('heroArtistFrame');
 if(hafEl&&hafEl.addEventListener){hafEl.addEventListener('mouseenter',function(){spotPaused=true});
 hafEl.addEventListener('mouseleave',function(){spotPaused=false});
 hafEl.addEventListener('focusin',function(){spotPaused=true});
 hafEl.addEventListener('focusout',function(){spotPaused=false})}
 let reduce=false;try{reduce=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){}
 if(reduce)return;
 spotTimer=setInterval(function(){if(!spotPaused)spotShow((state.spotIx||0)+1)},6000);
 if(spotTimer&&spotTimer.unref)spotTimer.unref()}catch(e){}}
function explore(savedOnly=false){let items=all().filter(a=>(!savedOnly||likes().includes(a.id))&&(state.category==='All art'||a.category===state.category)&&(`${a.title} ${a.artist} ${USERNAMES[a.artist]||''} ${a.category}`.toLowerCase().includes(state.query.toLowerCase().replace('@',''))));if(state.sort==='Price: low to high')items.sort((a,b)=>a.price-b.price);if(state.sort==='Price: high to low')items.sort((a,b)=>b.price-a.price);if(state.sort==='Newest')items.reverse();return `<div class="page-hero" style="--ph:#8B7CFF"><div class="shell"><div class="eyebrow">DISCOVER YOUR NEXT OBSESSION</div><h1 class="page-title">${savedOnly?'YOUR SAVED <span class="paint">PIECES.</span>':`EXPLORE THE <span class="paint">UNEXPECTED.</span>`}</h1><p class="sub">Original art. Electric perspectives. Real conversations with independent artists.</p><p class="lp-variant">FIND THE ART. MEET THE ARTIST.</p><div class="pledge-band"><span class="pz">\u2726</span> REAL ART. REAL ARTISTS. NOTHING AI-MADE IS SOLD HERE.</div></div></div><section class="section"><div class="shell"><div class="pills scroll">${['All art',...CATEGORIES].map(n=>`<button class="pill ${n===state.category?'active':''}" data-action="category" data-cat="${safe(n)}" style="--pill-hue:${catHue(n)}"${n===state.category&&PRISM_CATS.indexOf(n)>=0?' data-prism="1"':''}>${safe(n)}</button>`).join('')}</div><div class="filters"><input class="field" id="searchArt" value="${safe(state.query)}" placeholder="Search artwork, creators, styles…" aria-label="Search artwork"><select id="catArt" aria-label="Category">${['All art','Painting','Digital Art','Illustration','Drawing & Sketch','Photography','Sculpture','Mixed Media','Collage','Printmaking','Prints & Posters','Ceramics','Textile & Fiber Art','Glass Art','Wood Art','Metal Art','Resin Art','Paper Art','Calligraphy & Lettering','Street Art & Murals','Tattoo Flash','Custom Portraits','Pet Portraits','Anime & Manga Style','3D & CGI Art','Cosplay','Pottery','Character Design','Commissions','Outfit Design'].map(n=>`<option ${n===state.category?'selected':''}>${n}</option>`).join('')}</select><select id="sortArt" aria-label="Sort artwork">${['Featured','Newest','Price: low to high','Price: high to low'].map(n=>`<option ${n===state.sort?'selected':''}>${n}</option>`).join('')}</select></div><div class="art-grid">${items.map(artCard).join('')}</div>${items.length?'':emptyState(savedOnly)}</div></section>`}
/* ═══ FLIP LINKS (v62) — THE FLIP FILL POINT ═══
   Per-listing Stripe Payment Links, keyed by artwork id. EMPTY in this
   build by design: with no slot filled, every buy action renders the
   honest preview state (purchasing opens at launch; no payment is
   taken). AT THE RULED FLIP, ops creates the live Payment Link for each
   sellable listing and fills its slot here — the buy buttons activate
   with no other code change. ═══ */
const FLIP_LINKS={};
/* FLIP (v65 pre-stage, filled at the v74 flip deploy 2026-11-06): membership
   checkout links for the SELF-SERVE paid tiers, on the Apex Grid Engineering
   PLLC Stripe rail (interim, until Paired's own entity stands). Empty string
   = the join door keeps its exact preview behavior. Founding Paired is NOT
   here by design: founding seats run application -> approval -> an
   ops-issued link (the founding100 page's own flow). Art listings are NOT
   in this config (audit cure A3): FLIP_LINKS stays empty until real
   artists' real listings activate. */
const MEMBER_LINKS={'Paired':'https://buy.stripe.com/aFa5kD0mL67a1MEacWaR200','Ensemble':'https://buy.stripe.com/9B66oH2uT7be8b284OaR201','Inner Circle':'https://buy.stripe.com/aFa4gz2uT2UY62U5WGaR202'};
/* Founding Paired — $6/mo, ops-issued Stripe link. Resolved authoritatively from
   Stripe's API 2026-11-25 (plink_1UXCkjEYdf2rIbh9MM852URx, ACTIVE): the character
   after "FgL" is a capital O, not a zero. */
const FOUNDING_LINK='https://buy.stripe.com/aFa28rfhFgLO4YQgBkaR203';
const MEMBER_LINKS_ANNUAL={'Paired':'https://buy.stripe.com/fZu7sLd9xgLO0IAcl4aR20F','Ensemble':'https://buy.stripe.com/28E00j9Xlanqezqdp8aR20G','Inner Circle':'https://buy.stripe.com/5kQ8wP8Th67a1MEdp8aR20H'};
const MEMBER_ANNUAL_AMT={'Paired':'$107.89','Ensemble':'$215.89','Inner Circle':'$86.29'};
const FOUNDING_FULL_LINK='https://buy.stripe.com/cNi00jglJ8fidvm98SaR20I';
const PACK_STANDARD_NAME='PAIRED Pack & Ship Standard';
/* The structured shipping line every listing template carries (G4/B6):
   cost or calculated-at-checkout · the timeframe · the packaging
   standard's name. Demo-catalog pieces are labeled as the standard's
   demo terms — the artist sets their own at activation. */
function shippingLine(a){if(!a)return '';
 let cost=(a.shipCost!=null&&a.shipCost!==''&&isFinite(Number(a.shipCost)))?('Shipping '+money(Number(a.shipCost))):'Shipping calculated at checkout';
 let digital=/digital delivery/i.test(a.shipping||'');
 let when=a.shipDays?a.shipDays:(digital?'delivered by the artist digitally':'timing agreed with the artist before purchase');
 let std=digital?'':(' · packed to the '+PACK_STANDARD_NAME);
 let demo=SEED.some(function(s){return String(s.id)===String(a.id)})?' · <span class="meta">the standard’s demo terms — the artist sets their own at activation</span>':'';
 return cost+' · '+when+std+demo}
/* The dormant checkout surface: one buy action per listing, wired to its
   FLIP_LINKS slot. The statement-descriptor disclosure sits directly
   under the action, verbatim, exactly as the flip ruling requires. */
function buyBlock(a){let link=FLIP_LINKS[String(a.id)]||'';
 return `<div class="panel buy-block"><div class="eyebrow" style="margin-bottom:10px">Buy this piece</div>${link?`<a class="primary buy-cta" href="${safe(link)}" target="_blank" rel="noopener">BUY THIS PIECE ↗</a>`:`<button class="primary buy-cta" data-action="buy" data-id="${a.id}">BUY THIS PIECE</button>`}<p class="buy-disclosure">Your card statement will show APEX GRID ENG. Payments are processed by Apex Grid Engineering PLLC (interim, until Paired's own entity stands).</p><p class="ship-line">${shippingLine(a)}</p><p class="buy-policy"><a class="text-link" href="#/policy">READ THE PAIRED POLICY →</a></p></div>`}
function detail(id){let a=all().find(x=>String(x.id)===String(id));if(!a)return notFound();if(a.medium==='Music'&&a.releaseId)return soundReleasePage(a.releaseId);if(a.bundleId)return soundBundlePage(a.bundleId);try{StudioDB.recordView(a)}catch(e){}return `<section class="section" style="padding-top:26px"><div class="shell two-col"><div class="detail-art" style="${a.img?('background:'+catBg(a.category)):artLook(a)}">${a.img?'<img class="art-photo" src="'+safe(a.img)+'" alt="'+safe(a.title)+' by '+safe(a.artist)+'">':noImgArt(a)}</div><div class="detail-side"><div class="eyebrow">${safe(a.category)} / ${safe(a.tag)}</div><h1>${safe(a.title)}</h1><div class="meta">An artwork by <strong style="color:#fff">${safe(a.artist)}</strong></div>${hmMark(a)?'<div style="margin-top:8px">'+hmMark(a)+'</div>':''}<div class="detail-price paint">${money(a.price)}</div><p>${safe(a.description)}</p><div class="chips"><span class="chip">✦ ${safe(a.medium)}</span><span class="chip">↗ Direct artist messaging</span><span class="chip">♡ Independent creator</span>${slotsChip(a.artist)}</div>${identityPanel(a)}${studioSlot(a)}${buyBlock(a)}<div class="actions"><button class="primary" data-action="add" data-id="${a.id}">ADD TO CART +</button><button class="outline" data-action="contact" data-artist="${safe(a.artist)}">OPEN DEMO CHAT ✉</button><span class="meta" style="display:block;margin-top:6px">Local demonstration only. Messages are saved in this browser and are not delivered to the artist.</span><button class="outline" data-action="like" data-id="${a.id}">${likes().includes(a.id)?'♥ SAVED':'♡ SAVE'}</button><button class="outline" data-action="share-piece" data-id="${a.id}">SHARE CARD ↗</button></div><div class="notice">Prototype listing: checkout is simulated. Real payments, shipping, and identity checks require production integration.</div></div></div></section><section class="section alt"><div class="shell"><div class="section-top"><h2 class="section-title">KEEP <span class="paint">EXPLORING.</span></h2></div><div class="art-grid">${all().filter(x=>x.id!==a.id).slice(0,4).map(artCard).join('')}</div></div></section>`}
function normName(u){return String(u||'').toLowerCase().replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/4/g,'a').replace(/5/g,'s').replace(/7/g,'t').replace(/@/g,'a').replace(/\$/g,'s')}
function usernameCheck(u){let raw=String(u||'').trim();if(raw.length<3||raw.length>20)return{ok:false,why:'short'};if(!/^[A-Za-z][A-Za-z0-9_.]*$/.test(raw))return{ok:false,why:'chars'};let n=normName(raw);let compact=n.replace(/[^a-z]/g,'');let hard=['fuck','shit','bitch','whore','slut','nigger','nigga','faggot','cunt','penis','vagina','porn','asshole','rape','pedophile','molester'];for(let w of hard){if(compact.indexOf(w)>=0)return{ok:false,why:'bad'}}let toks=n.split(/[^a-z]+/).filter(Boolean);let soft=['ass','dick','cock','sex','cum','tit','fag','nazi','kill'];for(let t of toks){if(soft.indexOf(t)>=0)return{ok:false,why:'bad'}}let reserved=['admin','support','official','paired','pairedart','moderator','staff','owner','ceo','jeremymills','muse'];if(reserved.indexOf(compact)>=0)return{ok:false,why:'reserved'};let taken=['novareyes','samrivera','riverquinn','kaisantos','arimoon','julescarter','milobanks','elimorgan'];if(taken.indexOf(compact)>=0)return{ok:false,why:'taken'};return{ok:true}}
function applyTheme(){let t=get(STORE.theme,'dark');if(document.body&&document.body.classList)document.body.classList.toggle('light',t==='light');let b=document.getElementById('themeBtn');if(b)b.textContent=t==='light'?'◑':'◐'}
applyTheme();
function bioCheck(t){let raw=String(t||'');if(/[^@\s]+@[^@\s]+\.[^@\s]+/.test(raw)||/(https?:\/\/|www\.)/i.test(raw)||/\b\d{3}[-.\s]\d{3}[-.\s]\d{4}\b/.test(raw)||/\b\d{7,}\b/.test(raw))return{ok:false,why:'contact'};let n=normName(raw.toLowerCase());let compact=n.replace(/[^a-z]/g,'');let hard=['fuck','shit','bitch','whore','slut','nigger','nigga','faggot','cunt','penis','vagina','porn','asshole','rape','killyourself','kys'];for(let w of hard){if(compact.indexOf(w)>=0)return{ok:false,why:'language'}}let toks=n.split(/[^a-z]+/).filter(Boolean);let soft=['ass','dick','cock','sex','cum','tit','fag','nazi'];for(let tk of toks){if(soft.indexOf(tk)>=0)return{ok:false,why:'language'}}return{ok:true}}
function picCheck(f){if(!f)return{ok:true};if(!/^image\//.test(f.type||''))return{ok:false,why:'type'};if(f.size>8*1024*1024)return{ok:false,why:'size'};return{ok:true}}
function avatarInner(example,nm){let p=get(STORE.profile,{});if(!example&&p.avatar)return '<img src="'+p.avatar+'" alt="Profile picture" style="width:100%;height:100%;object-fit:cover;border-radius:50%">';return safe(monogram(nm||'Nova Reyes'))}
function low(x){return String(x||'').toLowerCase()}
function getAccounts(){let a=get(STORE.accounts,null);if(!a){a=[];let k=get(STORE.known,{});if(k.username)a.push({email:k.email||'',username:k.username,pronouns:k.pronouns||'',ageBand:bandFromLegacy(k),bio:'',avatar:null});get(STORE.directory,[]).forEach(function(m){if(m.username&&!a.find(function(x){return low(x.username)===low(m.username)}))a.push({email:m.email||'',username:m.username,pronouns:m.pronouns||'',ageBand:bandFromLegacy(m),bio:m.bio||'',avatar:m.avatar||null})});let pr=get(STORE.profile,{}),su=get(STORE.signup,{});if(su.username){let ix=a.findIndex(function(x){return low(x.username)===low(su.username)});if(ix>=0){if(pr.bio)a[ix].bio=pr.bio;if(pr.avatar)a[ix].avatar=pr.avatar}}set(STORE.accounts,a)}else{let ch=false;a.forEach(function(r){if(scrubDobRecord(r))ch=true});if(ch)set(STORE.accounts,a)}return a}
function upsertAccount(rec){if(!rec||!rec.username)return;let a=getAccounts();let ix=a.findIndex(function(x){return low(x.username)===low(rec.username)});if(ix>=0)a[ix]=Object.assign({},a[ix],rec);else a.push(rec);set(STORE.accounts,a)}
function activateAccount(rec){set(STORE.signup,{email:rec.email||'',ageBand:rec.ageBand||'',pronouns:rec.pronouns||'',username:rec.username,clerkId:rec.clerkId||'',at:Date.now()});set(STORE.profile,{bio:rec.bio||'',avatar:rec.avatar||null,at:Date.now()});set(STORE.known,{email:rec.email||'',ageBand:rec.ageBand||'',pronouns:rec.pronouns||'',username:rec.username});upsertMember({username:rec.username,email:rec.email||'',pronouns:rec.pronouns||'',ageBand:rec.ageBand||'',bio:rec.bio||'',avatar:rec.avatar||null});try{StudioDB.authSync(rec.username)}catch(e){}}
function upsertMember(patch){if(!patch||!patch.username)return;let dir=get(STORE.directory,[]);let k=String(patch.username).toLowerCase();let ix=dir.findIndex(m=>String(m.username||'').toLowerCase()===k);if(ix>=0)dir[ix]=Object.assign({},dir[ix],patch);else dir.push(patch);set(STORE.directory,dir)}
function memberCard(m){return '<div class="panel"><div class="artist-avatar avatar-mono" style="margin-bottom:15px;overflow:hidden">'+(m.avatar?'<img src="'+m.avatar+'" alt="Profile picture" style="width:100%;height:100%;object-fit:cover;border-radius:50%">':safe(monogram(m.username)))+'</div><h3>'+safe(m.username)+'</h3><p class="meta" style="color:var(--cyan);font-weight:700">@'+safe(String(m.username||'').toLowerCase())+'</p><p class="meta">'+(m.pronouns?safe(m.pronouns)+' · ':'')+'Member artist</p>'+(ageBadgeFromBand(m.ageBand)?'<div style="margin-top:6px">'+ageBadgeFromBand(m.ageBand)+'</div>':'')+(m.bio?'<p style="line-height:1.65;margin-top:9px;font-style:italic">“'+safe(m.bio)+'”</p>':'')+'<div style="margin-top:10px"><span class="badge" style="background:#1d5c38;color:#b8ffd2">✦ REAL MEMBER</span></div></div>'}
function ageFromDob(dob,now){let m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(dob||'');if(!m)return null;let y=+m[1],mo=+m[2],d=+m[3];if(mo<1||mo>12||d<1||d>31)return null;let age=now.getFullYear()-y;let before=(now.getMonth()+1<mo)||((now.getMonth()+1===mo)&&(now.getDate()<d));if(before)age--;if(age<0||age>120)return null;return age}
function ageBadgeFromBand(band,big){ /* v96 (D-46): the badge needs only the band — 'minor' renders the 13–17 badge, 'adult' the 18+ badge, anything else (including 'unverified') renders NO badge */
 if(band==='minor')return ageBadge(16,big);if(band==='adult')return ageBadge(18,big);return ''}
function bandFromLegacy(o){ /* v96 (D-46): derive a band from a legacy record without keeping its date — a real date yields its band; an invalid or incomplete date yields 'unverified', NEVER a silent 'adult' */
 if(!o||typeof o!=='object')return '';
 if(o.ageBand==='minor'||o.ageBand==='adult')return o.ageBand;
 if(o.ageBand==='unverified')return 'unverified';
 if(Object.prototype.hasOwnProperty.call(o,'dob')){let age=ageFromDob(o.dob,new Date());return age===null?'unverified':(age<18?'minor':'adult')}
 return ''}
function scrubDobRecord(o){ /* v96 (D-46): convert one record in place — dob becomes ageBand, the raw date is deleted. Returns true when the record changed. */
 if(!o||typeof o!=='object'||!Object.prototype.hasOwnProperty.call(o,'dob'))return false;
 o.ageBand=bandFromLegacy(o)||'unverified';delete o.dob;return true}
function scrubDobStores(){ /* v96 (D-46): the boot migration — every store that ever carried a raw date is converted and re-saved with the date gone: signup mirror, known record, accounts array, member directory, plus any in-flight session staging */
 try{let su=get(STORE.signup,null);if(su&&scrubDobRecord(su))set(STORE.signup,su)}catch(e){}
 try{let k=get(STORE.known,null);if(k&&scrubDobRecord(k))set(STORE.known,k)}catch(e){}
 try{let a=get(STORE.accounts,null);if(Array.isArray(a)){let ch=false;a.forEach(function(r){if(scrubDobRecord(r))ch=true});if(ch)set(STORE.accounts,a)}}catch(e){}
 try{let d=get(STORE.directory,null);if(Array.isArray(d)){let ch=false;d.forEach(function(r){if(scrubDobRecord(r))ch=true});if(ch)set(STORE.directory,d)}}catch(e){}
 try{let p=PairedAuth._pendingProfile();if(p&&Object.prototype.hasOwnProperty.call(p,'dob')){p.ageBand=bandFromLegacy(p)||'unverified';delete p.dob;PairedAuth._stageProfile(p)}}catch(e){}}
function signupDoorBlock(){
 let cu=PairedAuth.currentUser();
 if(cu)return `<p style="line-height:1.7"><b style="color:#7CFC9A">✦ You’re signed in</b> as <b style="color:#fff">${safe(cu.username?'@'+cu.username:'')}</b> — your account is held by Clerk and verified on this device right now.</p><div class="actions" style="margin-top:12px"><a class="primary" href="${'#'+PairedAuth.homeFor(PairedAuth.role()||PairedAuth.rolePreference())}" style="text-decoration:none">OPEN YOUR DASHBOARD →</a><button class="outline" data-action="signup-reset">SIGN OUT</button></div>`;
 if(PairedAuth.status()==='down')return authDownHtml();
 if(hasLegacyRecord())return legacyGateHtml();
 if(state.authStep==='verify')return clerkVerifyHtml();
 return clerkSignupFormHtml()}
function clerkSignupFormHtml(){return `<form id="clerkSignupForm" class="form-grid"><div class="form-group"><label for="suUsername">CREATE YOUR USERNAME *</label><input id="suUsername" class="field" name="username" placeholder="e.g. rainbow.rebel_ink" required maxlength="20"></div><div class="form-group"><label for="suEmail">EMAIL ADDRESS *</label><input id="suEmail" class="field" name="email" type="email" placeholder="you@example.com" required maxlength="120"></div><div class="form-group"><label for="suPassword">PASSWORD *</label><input id="suPassword" class="field" name="password" type="password" placeholder="8+ characters — held by Clerk, never by PAIRED" required minlength="8" autocomplete="new-password"></div><div class="form-group"><label for="suDob">DATE OF BIRTH *</label><input id="suDob" class="field" name="dob" type="date" required></div><div class="form-group"><label for="suPronouns">PRONOUNS *</label><select id="suPronouns" class="field" name="pronouns" required><option value="">Choose your pronouns</option><option>She/Her</option><option>He/Him</option><option>They/Them</option></select></div><div class="form-group full"><label>I'M HERE AS *</label><div class="brief-types role-pick"><label class="type-card"><input type="radio" name="role" value="artist"${state.signupRole==='collector'?'':' checked'}> <b>ARTIST</b><span>I make art — list pieces, take commissions, run my studio.</span></label><label class="type-card"><input type="radio" name="role" value="collector"${state.signupRole==='collector'?' checked':''}> <b>COLLECTOR</b><span>I buy art — save pieces, follow artists, post briefs, commission work.</span></label></div><p class="form-note">One account, both doors — your role only picks your home dashboard. You can switch it any time in your account; your pieces, saves and records never move.</p></div><div class="full"><button class="outline auth-google" data-action="clerk-google" data-mode="signup" type="button">CONTINUE WITH GOOGLE</button><div class="auth-or"><span>or join with email</span></div></div><div class="full"><div id="clerk-captcha"></div><button class="primary" type="submit">SIGN UP — CREATE MY ACCOUNT ✦</button><p id="signupMsg" style="margin-top:10px;line-height:1.6${state.authError?' ;color:#FF8FA3':''}" role="alert">${safe(state.authError||'')}</p><p class="form-note">One account for artists and customers. Under 13? We’ll be here when you’re ready — PAIRED does not create accounts for children under 13. Already have an account? <a class="text-link" href="#/login">LOG IN</a></p><p class="form-note" style="margin-top:8px">Your account is a real account, held by Clerk (production instance) — PAIRED never sees or stores your password. Work already on this device — pieces, saves, orders — binds to your account the first time you sign in.</p></div></form>`}
function clerkVerifyHtml(){return `<form id="clerkVerifyForm" class="form-grid"><div class="full"><h3 style="font-size:24px;margin-bottom:6px">CHECK YOUR INBOX ✦</h3><p class="sub" style="margin-bottom:14px">We sent a 6-digit code to <b style="color:#fff">${safe(state.authEmail||'')}</b>. Enter it here and your account opens — Studio, roles and all.</p></div><div class="form-group full"><label for="suCode">VERIFICATION CODE *</label><input id="suCode" class="field auth-code" name="code" inputmode="numeric" autocomplete="one-time-code" placeholder="123456" required maxlength="8"></div><div class="full"><button class="primary" type="submit">VERIFY — CREATE MY ACCOUNT ✦</button><p id="signupMsg" style="margin-top:10px;line-height:1.6${state.authError?' ;color:#FF8FA3':''}" role="alert">${safe(state.authError||'')}</p><p class="form-note">No code yet? Give it a minute and check spam — or <button class="text-link auth-linkbtn" data-action="clerk-resend" type="button">send a fresh code</button>. Wrong email? <button class="text-link auth-linkbtn" data-action="auth-restart" type="button">Start over</button>.</p></div></form>`}
function authDownHtml(){return '<div class="auth-down"><h3 style="font-size:22px;margin-bottom:8px">SIGN-IN IS UNAVAILABLE RIGHT NOW.</h3><p class="sub" style="margin-bottom:14px">Our account service (Clerk) is not answering from this browser — a network hiccup, a blocker, or a brief outage on their side. Nothing about your account or your work is affected, and the marketplace itself stays fully open to browse. Try again in a moment.</p><button class="primary" data-action="auth-retry" type="button">TRY AGAIN ✦</button><p class="form-note" style="margin-top:12px">There is no fallback door and we will never invent one — no device-only passwords, no workaround sign-ins. When the account service answers, this door opens.</p></div>'}
function authLoadingHtml(){return '<div class="auth-down"><h3 style="font-size:22px;margin-bottom:8px">ONE MOMENT — CHECKING YOUR SIGN-IN…</h3><p class="sub" style="margin-bottom:6px">The account service is still answering. If you are signed in, your rooms open the moment it confirms — nothing about your account changes while it checks.</p></div>'}
/* hasLegacyRecord — a pre-v87 device record (a signup mirror with NO
   clerkId, or the known-device record) that no Clerk session stands
   behind. It is anonymous device data: it confers no identity, and
   the person meets the legacy gate, never a silent sign-in. */
function hasLegacyRecord(){let su=get(STORE.signup,null);if(su&&su.username)return su.clerkId?null:su;let k=get(STORE.known,null);if(k&&k.username){let rec=getAccounts().find(function(x){return low(x.username)===low(k.username)});if(rec&&rec.clerkId)return null;return k}return null}
/* legacyGateHtml — the returning legacy-user gate (v87; copy is the
   ChatGPT verdict's, verbatim). The button routes to the Clerk
   sign-in door — the actual control that initiates Clerk auth. */
function legacyGateHtml(){return '<div class="auth-down"><h3 style="font-size:22px;margin-bottom:8px">Sign in to PAIRED</h3><p class="sub" style="margin-bottom:10px">Your PAIRED account needs a secure sign-in.</p><p class="sub" style="margin-bottom:10px">If you previously used PAIRED on this device, your locally saved items and drafts may still be available here. They are not a verified account.</p><p class="sub" style="margin-bottom:16px">Sign in or create an account to continue using member features.</p><button class="primary" data-action="login" type="button">Continue with secure sign-in</button></div>'}
/* legacyNoticeHtml — the same verdict copy for the sign-in page itself,
   where the Clerk form below it is the secure sign-in control. */
function legacyNoticeHtml(){return '<div class="panel" style="margin-bottom:16px;border:2px solid #7a3cff"><h3 style="margin-bottom:8px">Sign in to PAIRED</h3><p class="sub" style="margin-bottom:8px">Your PAIRED account needs a secure sign-in.</p><p class="sub" style="margin-bottom:8px">If you previously used PAIRED on this device, your locally saved items and drafts may still be available here. They are not a verified account.</p><p class="sub">Sign in or create an account to continue using member features.</p></div>'}
function sell(){let seller=get(STORE.seller,{});let collectorArrival=state.signupRole==='collector';let heroHtml=collectorArrival?'<div class="eyebrow">COLLECTOR ARRIVAL</div><h1 class="page-title">COLLECT ART. <span class="paint">KNOW THE ARTIST.</span></h1><p class="sub">Discover original work, explore independent artists, and build your personal art collection with PAIRED.</p><div style="margin-top:14px"><span class="chip">COLLECTOR ACCOUNT</span></div>':'<div class="eyebrow">Your creative takeover begins here</div><h1 class="page-title">YOUR ART. <span class="paint">YOUR STAGE.</span></h1><p class="sub">Paint it, shoot it, sculpt it, stitch it, print it, draw it — if human hands made it, it belongs on this stage. Every medium welcome; the only AI here runs the operations, never the art.</p>';let joinIntroHtml=collectorArrival?'<h2 class="section-title" style="font-size:30px">YOUR PLACE IN THE PAIRED ART COMMUNITY</h2><p class="sub" style="margin-top:10px">Discover artists, explore original artwork, save pieces you love, follow the creators behind the work, and explore commissions.</p><p class="sub" style="margin-top:10px">Create your free collector account to make PAIRED your place to discover and collect art.</p><p class="sub" style="margin-top:10px">You do not need to sell artwork or apply as an artist to join as a collector.</p>':'<h2 class="section-title" style="font-size:30px">SELL YOUR ART ON <span class="paint">PAIRED</span></h2><p class="sub" style="margin-top:10px">Artist memberships are LIVE. Join PAIRED today and establish your place in the artist community.</p><p class="sub" style="margin-top:10px">Artwork purchases are not yet open. Buyers will be able to purchase artwork once the sales system is activated and the first artist payout proof is complete.</p><h3 style="margin-top:18px">ARTIST PAYOUTS</h3><p class="sub" style="margin-top:8px">Payouts will be processed through Stripe Connect only. Artists must complete the required Stripe Connect onboarding before eligible payouts can be made.</p><p class="sub" style="margin-top:10px">Membership enrollment is available today. Artwork sales and artist payouts are not yet active.</p>';let joinLineHtml=collectorArrival?'<p class="sub" style="margin-bottom:14px">Create your collector account to discover original art, save your favorite pieces, follow artists, and explore the PAIRED marketplace.</p>':'<p class="sub" style="margin-bottom:14px">Create your account to sell your art — and to buy from the artists you love. PAIRED is for <b style="color:#fff">teenagers and adults only: you must be 13 or older to join.</b></p>';return `<div class="page-hero" style="--ph:#AFED66"><div class="shell">${heroHtml}</div></div><section class="section"><div class="shell two-col"><div><div class="panel" style="margin-bottom:22px">${joinIntroHtml}</div><div class="panel" style="margin-bottom:22px;border:2px solid #7a3cff"><h2 class="section-title" style="font-size:30px">JOIN <span class="paint">PAIRED.</span></h2>${joinLineHtml}${signupDoorBlock()}</div><h2 class="section-title">LIST YOUR NEXT <span class="paint">MASTERPIECE.</span></h2><p class="sub">Publish a demonstration artwork instantly. Demonstration listings are stored in this browser only — they are not live marketplace listings, and artwork sales are not yet active.</p><div class="panel"><form id="listingForm" class="form-grid"><div class="form-group"><label for="artistName">ARTIST / STUDIO NAME *</label><input id="artistName" class="field" name="artist" value="${safe(seller.artist||'')}" placeholder="Your creative identity" required maxlength="70"></div><div class="form-group"><label for="artTitle">ARTWORK TITLE *</label><input id="artTitle" class="field" name="title" placeholder="Name your artwork" required maxlength="100"></div><div class="form-group"><label for="artCategory">CATEGORY *</label><select id="artCategory" name="category"><option>Painting</option><option>Digital Art</option><option>Illustration</option><option>Drawing & Sketch</option><option>Photography</option><option>Sculpture</option><option>Mixed Media</option><option>Collage</option><option>Printmaking</option><option>Prints & Posters</option><option>Ceramics</option><option>Textile & Fiber Art</option><option>Glass Art</option><option>Wood Art</option><option>Metal Art</option><option>Resin Art</option><option>Paper Art</option><option>Calligraphy & Lettering</option><option>Street Art & Murals</option><option>Tattoo Flash</option><option>Custom Portraits</option><option>Pet Portraits</option><option>Anime & Manga Style</option><option>3D & CGI Art</option><option>Cosplay</option><option>Pottery</option><option>Character Design</option><option>Commissions</option><option>Outfit Design</option></select></div><div class="form-group"><label for="artPrice">PRICE (USD) *</label><input id="artPrice" class="field" name="price" type="number" min="1" max="100000" step="0.01" placeholder="250" required></div><div class="form-group"><label for="artMedium">MEDIUM / MATERIALS *</label><input id="artMedium" class="field" name="medium" placeholder="Acrylic on canvas" maxlength="90" required></div><div class="form-group"><label for="artKind">KIND *</label><select id="artKind" name="kind"><option value="ORIGINAL">Original — one of one</option><option value="PRINT">Authorized print — printed by me, the artist</option></select></div><div class="form-group"><label for="artDims">DIMENSIONS *</label><input id="artDims" class="field" name="dimensions" placeholder="24 × 36 in" maxlength="60" required></div><div class="form-group"><label for="artYear">YEAR MADE *</label><input id="artYear" class="field" name="year" type="number" min="1950" max="2026" step="1" placeholder="2026" required></div><div class="form-group"><label for="artCond">CONDITION *</label><select id="artCond" name="condition"><option>New</option><option>Like new</option><option>Good — wear noted in the story</option><option>Vintage</option></select></div><div class="form-group"><label for="artShip">SHIPPING NOTE</label><input id="artShip" class="field" name="shipping" placeholder="Ships from my studio in 3–5 business days, tracked" maxlength="140"></div><div class="form-group"><label for="artRet">RETURNS NOTE</label><input id="artRet" class="field" name="returns" placeholder="Returns agreed with me in our thread before purchase" maxlength="140"></div><div class="form-group full"><label for="artAttest">YOUR ATTESTATION — YOUR OWN WORDS (OPTIONAL)</label><input id="artAttest" class="field" name="attest" placeholder="I made this piece by hand, start to finish…" maxlength="220"><label class="id-check" for="artAttestOk"><input type="checkbox" id="artAttestOk" name="attested" required><span>I attest this work is human-made by me — no AI generation. This declaration rides on my listing exactly as recorded; PAIRED records it and does not independently verify it.</span></label><p class="form-note">Every listing carries an identity record: kind, medium, dimensions, year, condition, your attestation, and your shipping + returns notes — shown to collectors exactly as you write them.</p></div><div class="form-group"><label for="artEmoji">ARTWORK ICON (DEMO PREVIEW)</label><select id="artEmoji" name="symbol"><option>✦</option><option>◉</option><option>●</option><option>♡</option><option>★</option><option>∞</option><option>↗</option><option>✧</option></select></div><div class="form-group full"><label for="artDesc">TELL THE STORY *</label><textarea id="artDesc" name="description" placeholder="What inspired this piece? What should a buyer know?" required maxlength="900"></textarea></div><div class="form-group full"><label for="artColor">COLOR MOOD</label><select id="artColor" name="bg"><option value="linear-gradient(130deg,#fa2088,#4727c3,#07dff1)">Neon serpent</option><option value="linear-gradient(130deg,#ffb12b,#fa287f,#7638db)">Sunset fire</option><option value="linear-gradient(130deg,#02a4be,#9cf13e,#11266a)">Electric jungle</option></select></div><div class="full"><button class="primary" type="submit">PUBLISH DEMO LISTING ↗</button><p class="form-note">No images are uploaded in this front-end demo. Actual image upload, moderation, inventory, taxes, and payouts require backend services.</p></div></form></div></div><div class="panel" style="margin-bottom:20px"><div class="eyebrow">FOR ARTISTS</div><h3 style="margin-bottom:6px">WHAT YOU'D KEEP</h3><p class="sub" style="margin-bottom:10px">See how much you keep from an artwork sale under each PAIRED membership tier.</p><p class="sub" style="margin-bottom:10px">The founder set our fees low on purpose. Move the price and see it plainly:</p><label for="keepPrice" style="font-size:12px;letter-spacing:1px">SALE PRICE — $<span id="keepVal">200</span></label><input id="keepPrice" type="range" min="25" max="2000" step="25" value="200" style="width:100%" oninput="keepCalc(this.value)"><div style="font-size:14px;line-height:1.9;margin-top:8px">${sellKeepLines()}</div><p class="form-note">Platform fee only: ${TIER_DATA.map(t=>t.fee+'%').join(' / ')} — every keep figure above is after platform fee. Processing shown at checkout — no surprises, ever.</p></div>${feeQuestionPanel()}<div class="panel" style="margin-top:20px;border:2px solid #ffbd24"><div class="eyebrow" style="color:#ffd76a">✦ The Founding 100</div><h3 style="margin-bottom:6px">FIRST 100 ARTISTS: PAIRED AT $${FOUNDING_PRICE}/MO, LOCKED ${FOUNDING_MONTHS} MONTHS.</h3><p class="sub" style="margin-bottom:12px">Founding artists save ${money(FOUNDING_LOCK_SAVE)} against standard Paired across the lock, get ${FOUNDING_FREE_DAYS} free days to onboard, and carry the Founding Paired badge forever. Applications are open in this demo — stored on your device, first in line at launch.</p><a class="primary" href="#/founding100" style="text-decoration:none;display:inline-flex;align-items:center">APPLY FOR A FOUNDING SEAT →</a></div><aside><div class="artist-spot"><div class="artist-avatar avatar-mono">✦</div><div><h3>THE FUTURE LOOKS LIKE YOU.</h3><p class="sub">Own your aesthetic. Set your prices. Connect with people who get your work.</p></div></div><div class="eyebrow">FOR ARTISTS</div><div class="steps" style="display:block;margin-top:20px"><div class="step"><span class="number">01</span><h3>SHOW YOUR WORK</h3><p>Illustrate your creative style with a strong gallery and a clear story.</p></div><div class="step" style="margin-top:14px"><span class="number">02</span><h3>CHAT WITH COLLECTORS</h3><p>Answer questions about the artwork, availability, and inspiration.</p></div><div class="step" style="margin-top:14px"><span class="number">03</span><h3>BUILD YOUR FOLLOWING</h3><p>Give people a place to discover your next release.</p></div></div></aside></div></section>`}
/* THE STUDIO (v58, 2026-10-31) — the seller dashboard that
   proves selling works by counting only what is stored. Every number on this
   page traces to a record in this browser: the member's listings
   (slither-listings-v1), their proposals (slither-proposals-v1), their alerts
   (slither-alerts-v1), the slot ledger (SLOT_SEED + accepted proposals), their
   tier (signup record) and their Founding application (slither-founding-v1).
   A number that cannot be traced is not printed — there is deliberately no
   audience metric here, because the demo records no audience. Replaces the
   placeholder dashboard(); #/dashboard keeps routing here so no door dies. */
function studioNames(su){
 let names=[];let push=function(n){n=String(n||'').trim();if(n&&!names.some(function(x){return low(x)===low(n)}))names.push(n)};
 if(su&&su.username){push(su.username);let dn=Object.keys(USERNAMES).find(function(n){return USERNAMES[n]===low(su.username)});if(dn)push(dn)}
 get(STORE.listings,[]).forEach(function(l){push(l.artist)});
 return names}
function studioProposals(names){
 let sent=[],received=[];
 allProposalsFlat().forEach(function(p){
  let asArtist=names.some(function(n){return low(n)===low(p.artist)});
  let asContact=names.some(function(n){return low(n)===low(p.contact)});
  if(asArtist)sent.push(Object.assign({},p,{dir:'SENT'}));
  else if(asContact)received.push(Object.assign({},p,{dir:'RECEIVED'}))});
 return{sent:sent,received:received,all:sent.concat(received)}}
function propStageOf(p){if(p.status==='DRAFT'||p.stage==='DRAFT')return 'DRAFT';if(p.status==='DECLINED')return 'DECLINED';if(p.status==='COUNTERED')return 'PROPOSED';return STAGES.indexOf(p.stage)>=0?p.stage:'PROPOSED'}
function studioSlots(names){for(let n of names){let s=slotsFor(n);if(s)return{holder:n,total:s.total,used:s.used,open:s.open}}return null}
function studioFounding(su){
 if(!su)return null;
 let apps=foundingApps();
 let ix=apps.findIndex(function(a){return (su.username&&foundingNorm(a.name)===foundingNorm(su.username))||(su.email&&low(a.email)===low(su.email))});
 if(ix<0)return null;
 return{app:apps[ix],seat:apps.length-ix}}
/* ═══ THE STUDIO (v58) — storage adapter over the sandbox store ═══
   Domain model: User / ArtistProfile ride the existing account records;
   Artwork, Placement, Save, Follow, Order, Payout and ActivityEvent live in
   slither-studio-v1 behind this adapter, so the engine phase can swap the
   transport without touching a surface. Brief + Proposal keep their existing
   stores (slither-briefs-v1 / slither-proposals-v1), read through the same
   helpers the old room used.
   Mirror law: STORE.likes and STORE.follows stay the device's live mirrors
   of the ACTIVE persona's Save/Follow relationships — every mutation writes
   both, every persona switch rebuilds the mirrors from the adapter, so the
   header, the wall and the Studio can never disagree (no fragmented saves).
   Persona isolation: a persona's saves/follows are theirs alone; switching
   accounts rebuilds the mirrors from that persona's records only. */
const StudioDB={
 load(){let d=null;try{d=get(STORE.studio,null)}catch(e){}
  if(!d||d.version!==1||!Array.isArray(d.artworks))d={version:1,known:[],tiers:{},artworks:[],saves:[],follows:[],orders:[],events:[],drafts:{}};
  ['known','artworks','saves','follows','orders','events','releases','bundles','entitlements'].forEach(function(k){if(!Array.isArray(d[k]))d[k]=[]});
  if(!d.drafts||typeof d.drafts!=='object')d.drafts={};
  if(!d.tiers||typeof d.tiers!=='object')d.tiers={};
  if(d.identity===undefined)d.identity=null;
  if(!Array.isArray(d.proofs))d.proofs=[];
  if(!d.meta||typeof d.meta!=='object')d.meta={};
  if(this._ensureOrderNumbers(d))this.save(d);
  return d},
 save(d){set(STORE.studio,d)},
 /* — F2 (flip build): ORDER NUMBERS. Every order carries a visible number —
    PRD-<year>-<sequence> — minted at creation from a sequence persisted in
    meta.orderSeq, so numbers survive reloads and never repeat. Orders made
    before numbers existed are backfilled on load in (time, id) order —
    deterministic, and no order is ever renumbered once it has one. The
    same pass backfills source:'preview' on legacy orders, so the F1
    separation (preview vs stripe-intake) is total. — */
 mintOrderNumber(d,at){if(!d.meta||typeof d.meta!=='object')d.meta={};d.meta.orderSeq=(Number(d.meta.orderSeq)||0)+1;let yr=new Date(at||Date.now()).getFullYear();return 'PRD-'+yr+'-'+String(d.meta.orderSeq).padStart(4,'0')},
 _ensureOrderNumbers(d){let changed=false;let todo=d.orders.filter(function(o){return !o.number});
  if(todo.length){todo.sort(function(a,b){return ((a.at||0)-(b.at||0))||(String(a.id)<String(b.id)?-1:1)});todo.forEach(function(o){o.number=StudioDB.mintOrderNumber(d,o.at);changed=true})}
  d.orders.forEach(function(o){if(!o.source){o.source='preview';changed=true}});
  return changed},
 key(u){return low(u||'')},
 su(){let s=get(STORE.signup,null);return (s&&s.username)?s:null},
 myKey(){let s=this.su();return s?this.key(s.username):null},
 displayName(){let s=this.su();if(!s)return '';let names=studioNames(s);let disp=names.find(function(n){return !!USERNAMES[n]});return disp||s.username},
 namesOf(key){let rec=getAccounts().find(function(x){return low(x.username)===key});if(!rec)return[key];return studioNames({username:rec.username})},
 /* — auth sync: adopt on first sight, rebuild mirrors on return — */
 adoptPersona(username){let d=this.load();let k=this.key(username);if(!k)return;
  let s=this.su();if(s&&this.key(s.username)===k&&s.tier)d.tiers[k]=s.tier;
  /* v87 (Edit 3): adopting a persona registers the key and carries the
     tier — it NO LONGER converts the device's anonymous likes/follows
     into this account's saves/follows. Those stay anonymous device
     data; only the account's own previously keyed records mirror. */
  if(d.known.indexOf(k)<0){d.known.push(k);this.save(d)}
  else{this.save(d);this.applyMirrors(k)}},
 authSync(username){this.adoptPersona(username)},
 applyMirrors(k){let d=this.load();set(STORE.likes,d.saves.filter(function(s){return s.buyer===k}).map(function(s){return s.art}));
  set(STORE.follows,d.follows.filter(function(f){return f.follower===k}).map(function(f){return f.artist}))},
 syncSavesFromMirror(){let k=this.myKey();if(!k)return;let d=this.load();if(d.known.indexOf(k)<0)return;
  let mine=likes().filter(function(id){let art=d.artworks.find(function(a){return String(a.id)===String(id)});return !art||art.ownerKey!==k});
  d.saves=d.saves.filter(function(s){return s.buyer!==k||mine.some(function(id){return String(id)===String(s.art)})});
  mine.forEach(function(id){if(!d.saves.some(function(s){return s.buyer===k&&String(s.art)===String(id)}))d.saves.push({buyer:k,art:id,at:Date.now()})});
  this.save(d)},
 syncFollowsFromMirror(){let k=this.myKey();if(!k)return;let d=this.load();let mine=follows();
  d.follows=d.follows.filter(function(f){return f.follower!==k||mine.some(function(n){return low(n)===low(f.artist)})});
  mine.forEach(function(n){if(!d.follows.some(function(f){return f.follower===k&&low(f.artist)===low(n)}))d.follows.push({follower:k,artist:n,at:Date.now()})});
  this.save(d)},
 /* — saves: the universal interest primitive — */
 savesOf(k){return this.load().saves.filter(function(s){return s.buyer===k})},
 saveCount(artId){return this.load().saves.filter(function(s){return String(s.art)===String(artId)}).length},
 saveBuyers(artId){let seen={};this.load().saves.forEach(function(s){if(String(s.art)===String(artId))seen[s.buyer]=1});return Object.keys(seen).length},
 totalSavesFor(names){let mine=this.artworksOf(this.myKey()).map(function(a){return a.id});let legacy=get(STORE.listings,[]).filter(function(l){return (names||[]).some(function(n){return low(n)===low(l.artist)})}).map(function(l){return l.id});
  let ids={};mine.concat(legacy).forEach(function(id){ids[String(id)]=1});return this.load().saves.filter(function(s){return ids[String(s.art)]}).length},
 isOwn(piece){if(!piece)return false;let k=this.myKey();if(!k)return false;
  let art=this.artworkById(piece.id);if(art)return art.ownerKey===k;
  return studioNames(this.su()).some(function(n){return low(n)===low(piece.artist)})},
 /* — artworks + placements (publication status is separate from destinations) — */
 artworksOf(k){return this.load().artworks.filter(function(a){return a.ownerKey===k})},
 artworkById(id){if(id===null||id===undefined)return null;return this.load().artworks.find(function(a){return String(a.id)===String(id)})||null},
 syncListing(art){let ls=get(STORE.listings,[]);let ix=ls.findIndex(function(x){return String(x.id)===String(art.id)});
  let live=art.status==='published'&&art.placements&&art.placements.marketplace;
  if(live){let rec={id:art.id,artist:art.artist,title:art.title,price:art.price,category:art.category,medium:art.medium,symbol:art.symbol||'✦',bg:art.bg,tag:art.tag||'Just listed',description:art.description,kind:art.kind,dimensions:art.dimensions,year:art.year,condition:art.condition,shipping:art.shipping,shipCost:(art.shipCost!=null?art.shipCost:null),shipDays:art.shipDays||'',returns:art.returns,attested:true,attest:art.attest||'',img:art.img||null,studio:true};
   if(ix>=0)ls[ix]=Object.assign({},ls[ix],rec);else ls.push(rec);set(STORE.listings,ls)}
  else if(ix>=0){ls.splice(ix,1);set(STORE.listings,ls)}},
 upsertArtwork(art){let d=this.load();let ix=d.artworks.findIndex(function(a){return String(a.id)===String(art.id)});
  if(ix>=0)d.artworks[ix]=art;else d.artworks.push(art);this.save(d);this.syncListing(art);return art},
 removeArtwork(id){let d=this.load();d.artworks=d.artworks.filter(function(a){return String(a.id)!==String(id)});this.save(d);
  set(STORE.listings,get(STORE.listings,[]).filter(function(x){return String(x.id)!==String(id)}))},
 newId(){let id=Date.now();while(all().some(function(a){return String(a.id)===String(id)}))id++;return id},
 /* — events / inquiries / views — */
 record(type,data){let d=this.load();let ev=Object.assign({type:type,at:Date.now()},data||{});d.events.push(ev);if(d.events.length>2000)d.events=d.events.slice(-2000);this.save(d);return ev},
 recordInquiry(artistName){let k=this.myKey();if(!k||!artistName)return;if(isMinorArtist(artistName))return;
  if(studioNames(this.su()).some(function(n){return low(n)===low(artistName)}))return;
  this.record('inquiry',{actor:k,artist:artistName,answered:false})},
 inquiriesFor(names){return this.load().events.filter(function(e){return e.type==='inquiry'&&(names||[]).some(function(n){return low(n)===low(e.artist)})})},
 openInquiries(names){return this.inquiriesFor(names).filter(function(e){return !e.answered}).length},
 answerInquiries(names){let d=this.load();let n=0;d.events.forEach(function(e){if(e.type==='inquiry'&&!e.answered&&(names||[]).some(function(x){return low(x)===low(e.artist)})){e.answered=true;n++}});if(n)this.save(d);return n},
 recordView(piece){let k=this.myKey();if(!k||!piece)return;let art=this.artworkById(piece.id);if(!art||art.ownerKey===k)return;
  this.record('view',{actor:k,art:art.id,artist:art.artist})},
 viewsOf(artId){return this.load().events.filter(function(e){return e.type==='view'&&String(e.art)===String(artId)}).length},
 followersOf(names){return this.load().follows.filter(function(f){return (names||[]).some(function(n){return low(n)===low(f.artist)})}).length},
 /* — orders + payouts (simulated ledger; real money = $0 by construction) — */
 procFor(gross){return Math.round(gross*2.9+30)/100},
 recordCheckout(ids,buyerName){let bk=this.key(buyerName);let made=0,own=0;let numbers=[];let d=this.load();
  ids.forEach(function(id){let piece=all().find(function(a){return String(a.id)===String(id)});if(!piece)return;
   let art=StudioDB.artworkById(id);let sellerKey=art?art.ownerKey:low(piece.artist);
   if(bk&&sellerKey===bk){own++;return}
   let gross=Math.round(Number(piece.price)*100)/100;let rate=8;
   let tn=d.tiers[sellerKey];if(tn&&TIER_FEES[tn]!=null)rate=TIER_FEES[tn];
   let fee=Math.round(gross*rate)/100;let proc=StudioDB.procFor(gross);
   let num=StudioDB.mintOrderNumber(d);numbers.push(num);d.orders.push({id:'o'+Date.now()+'-'+made,number:num,source:'preview',buyerEmail:'',buyer:bk||'',buyerName:buyerName,sellerKey:sellerKey,seller:piece.artist,art:piece.id,title:piece.title,gross:gross,feeRate:rate,fee:fee,processing:proc,refund:0,net:Math.round((gross-fee-proc)*100)/100,payout:'NOT YET ACTIVE — ARTIST PAYOUTS ARE NOT YET AVAILABLE',simulated:true,at:Date.now()});made++});
  this.save(d);return{made:made,own:own,numbers:numbers}},
 accountEmail(k){let rec=getAccounts().find(function(x){return low(x.username)===k});return rec?low(rec.email||''):''},
 ordersOf(k){let em=this.accountEmail(k);return this.load().orders.filter(function(o){return o.buyer===k||(!!em&&!!o.buyerEmail&&low(o.buyerEmail)===em)})},
 intakeOrdersOf(k){return this.ordersOf(k).filter(function(o){return o.source==='stripe-intake'})},
 previewOrdersOf(k){return this.ordersOf(k).filter(function(o){return o.source!=='stripe-intake'})},
 /* — F1 (flip build): OPS INTAKE. An order created FROM a Stripe payment
    record — the buyer's identity is the email ON THE PAYMENT RECORD, never
    a browser session. A guest purchase surfaces in the buyer's Studio the
    moment they sign in with that email (ordersOf resolves buyerEmail
    against the account record), and in no one else's. Called only by the
    ops intake path at the flip; no artist/buyer UI creates one. Intake
    orders are source:'stripe-intake', simulated:false — they never wear
    preview labels, and preview orders never appear as intake. — */
 recordIntakeOrder(rec){if(!rec)return null;let email=low(String(rec.email||'').trim());if(!email||email.indexOf('@')<0)return null;
  let piece=(rec.artworkId!==undefined&&rec.artworkId!==null)?all().find(function(a){return String(a.id)===String(rec.artworkId)}):null;
  let art=piece?StudioDB.artworkById(piece.id):null;
  let sellerKey=art?art.ownerKey:(piece?low(piece.artist):'');
  let gross=rec.amount!=null?Math.round(Number(rec.amount)*100)/100:(piece?Math.round(Number(piece.price)*100)/100:0);
  let d=this.load();let rate=8;let tn=d.tiers[sellerKey];if(tn&&TIER_FEES[tn]!=null)rate=TIER_FEES[tn];
  let fee=Math.round(gross*rate)/100;let proc=StudioDB.procFor(gross);
  let order={id:'i'+Date.now()+'-'+Math.floor(Math.random()*1e6),number:this.mintOrderNumber(d),buyer:'',buyerEmail:email,buyerName:String(rec.buyerName||email),sellerKey:sellerKey,seller:piece?piece.artist:'',art:piece?piece.id:(rec.artworkId||''),title:piece?piece.title:String(rec.title||'Artwork'),gross:gross,feeRate:rate,fee:fee,processing:proc,refund:0,net:Math.round((gross-fee-proc)*100)/100,payout:'PAID VIA STRIPE — ARTIST PAYOUTS ARE NOT YET ACTIVE',simulated:false,source:'stripe-intake',paymentRef:String(rec.paymentRef||''),at:Date.now()};
  d.orders.push(order);this.save(d);return order},
 salesOf(names){let ks=(names||[]).map(function(n){return low(n)});return this.load().orders.filter(function(o){return ks.indexOf(o.sellerKey)>=0||(names||[]).some(function(n){return low(n)===low(o.seller)})})},
 /* — identity (v61): one active account identity per device; the record the
    Clerk user binds to at engine phase. clerkUserId holds the adapter-issued
    id until a real Clerk id replaces it — same field, same migration. — */
 identity(){return this.load().identity||null},
 bindIdentity(rec){let d=this.load();if(!rec){d.identity=null}else{d.identity={clerkUserId:rec.clerkUserId||null,role:rec.role||null,displayName:rec.displayName||'',createdAt:(d.identity&&d.identity.createdAt)||Date.now()}}this.save(d);return d.identity},
 clearIdentity(){let d=this.load();d.identity=null;this.save(d);return null},
 setIdentityRole(role){let d=this.load();if(d.identity){d.identity.role=role;this.save(d)}return d.identity},
 /* — INSTANT MEMBERSHIP PROOFS (flip build, item 8): the fast-lane state
    machine. States: issued → pending → verified | failed, with
    standard-requested for the §2 standard path. The artist-facing surface
    can ISSUE a code and PLACE a proof; it can never verify one —
    verification is the ops seam (verifyProofRequest), run by a person
    against the public shop page. A verified proof sets the account's
    instantVerified flag; evidence stays on the record for the life of
    the account (the Director's retention amendment to §2). — */
 proofs(){return this.load().proofs||[]},
 proofFor(k){let ps=this.proofs().filter(function(p){return p.by===k});return ps.length?ps[ps.length-1]:null},
 issueProof(shopUrl){let url=String(shopUrl||'').trim();if(url.length<8||url.indexOf('.')<0)return null;
  let d=this.load();let alpha='ABCDEFGHJKMNPQRSTUVWXYZ23456789';let code='';
  do{code='PAIRED-';for(let i=0;i<6;i++)code+=alpha[Math.floor(Math.random()*alpha.length)]}while(d.proofs.some(function(p){return p.code===code&&(p.state==='issued'||p.state==='pending')}));
  let rec={id:'pr'+Date.now()+'-'+Math.floor(Math.random()*1e6),by:this.myKey()||'guest',kind:'fast-lane',shopUrl:url,code:code,state:'issued',legalName:'',payoutName:'',identityMatch:null,at:Date.now(),history:[{state:'issued',at:Date.now()}]};
  d.proofs.push(rec);this.save(d);return rec},
 placeProof(id,legalName,payoutName){let d=this.load();let p=d.proofs.find(function(x){return x.id===id});if(!p||p.state!=='issued')return null;
  p.legalName=String(legalName||'').trim();p.payoutName=String(payoutName||'').trim();
  p.identityMatch=!!(p.legalName&&p.payoutName&&low(p.legalName)===low(p.payoutName));
  p.state='pending';p.placedAt=Date.now();p.history.push({state:'pending',at:Date.now()});this.save(d);return p},
 /* OPS SEAM — deliberately NOT wired to any artist-facing control. Ops
    reads the code on the artist's public shop page and calls this. */
 verifyProofRequest(id,ok){let d=this.load();let p=d.proofs.find(function(x){return x.id===id});if(!p||p.state!=='pending')return null;
  p.state=ok?'verified':'failed';p.decidedAt=Date.now();p.history.push({state:p.state,at:Date.now()});
  if(ok&&p.by&&p.by!=='guest')d['instantVerified:'+p.by]=true;
  this.save(d);return p},
 requestStandardProof(id){let d=this.load();let p=d.proofs.find(function(x){return x.id===id});if(!p)return null;
  p.state='standard-requested';p.history.push({state:'standard-requested',at:Date.now()});this.save(d);return p},
 startStandardProof(shopUrl){let d=this.load();let rec={id:'pr'+Date.now()+'-'+Math.floor(Math.random()*1e6),by:this.myKey()||'guest',kind:'standard',shopUrl:String(shopUrl||'').trim(),code:'',state:'standard-requested',legalName:'',payoutName:'',identityMatch:null,at:Date.now(),history:[{state:'standard-requested',at:Date.now()}]};d.proofs.push(rec);this.save(d);return rec},
 instantStatus(k){let p=this.proofFor(k);if(!p)return 'none';if(p.state==='verified')return 'verified';if(p.state==='pending')return 'pending';if(p.state==='failed')return 'failed';if(p.state==='standard-requested')return 'standard';return 'issued'}
};
/* ═══ PAIRED SOUND — COMMERCE LAYER (v64) ═══
   The ruled music lane (PAIRED-SOUND-PLAN.md): Paired takes 0%
   commission on music at every tier, ever; the tier buys CAPACITY AND
   SURFACE, never a better cut. Founding build posture: listings are
   preparable end to end — upload, declaration, pairing, storefront —
   with SALES DORMANT behind one config (SOUND_SALES, sibling of
   FLIP_LINKS), exactly the flip's own dormancy pattern. Masters live
   behind the STORAGE seam: refs + metadata here, object storage and
   signed URLs at the engine phase — no host is hardcoded anywhere. */
/* SOUND_SALES — the ONE config every music sales path reads. A slot is
   filled only at the Sound flip, after the lane's own G2-standard
   rehearsal purchase passes (pay → intake → shelf → playback →
   download → refund) and the published policy's music section — with
   ruling C implemented as printed — is live. EMPTY = fully preparable,
   zero purchasable, honest preview states everywhere. */
const SOUND_SALES={};
/* The copy-locked ruling-C sentence. It renders ONLY inside the live
   branch of musicBuyBlock below — reachable only when a SOUND_SALES
   slot is actually filled. On every dormant surface it does not
   exist, by construction, not by discipline. */
const SOUND_BUNDLE_ATTEST='Both creators confirmed — a bundle publishes only when both confirm.';
const SOUND_ATTEST='Human-made music — a per-release rights declaration (recording + composition) is on file with PAIRED.';
const SOUND_CLAIM_100='The artist receives 100% of this price — Paired takes no commission on music and covers card processing';
/* MUSIC CAPACITY — a NEW table for the music lane (plan §2). TIER_DATA
   and the visual fees are never touched. Capacity is a listing-state
   rule enforced at publish; the caps print on the upload screen
   BEFORE work begins. Founding rides Paired-tier capacity. */
const MUSIC_CAPS={
 Solo:{tracks:5,albums:1,storageGB:1,label:'5 tracks OR 1 album · 1 GB storage'},
 Paired:{tracks:50,albums:10,storageGB:10,label:'50 tracks / 10 albums · 10 GB storage'},
 Ensemble:{tracks:Infinity,albums:Infinity,storageGB:50,label:'Unlimited tracks / albums · 50 GB storage'},
 Founding:{tracks:50,albums:10,storageGB:10,label:'Paired-tier capacity — 50 tracks / 10 albums · 10 GB storage'}};
/* STORAGE SEAM — masters are addressed by storage keys. resolve()
   answers dormant-honest until the engine provisions object storage
   + signed URLs behind this same seam. */
const STORAGE={
 keyFor:function(ownerKey,releaseId,ix){return 'masters/'+(ownerKey||'guest')+'/'+releaseId+'/track-'+(ix+1)},
 previewKeyFor:function(ownerKey,releaseId,ix){return 'previews/'+(ownerKey||'guest')+'/'+releaseId+'/track-'+(ix+1)},
 resolve:function(key){return{key:key,state:'dormant',url:null,note:'Object storage and signed links land with the engine phase — this storage key is the address the engine will serve.'}},
 resolveDownload:function(rel,ix){let t=(rel&&rel.tracks&&rel.tracks[ix||0])||{};return{state:'dormant',url:null,key:t.masterRef||null,note:'Your ownership is recorded for good — signed download links are issued from this shelf the moment the Sound engine lands, and re-issued on demand after that. A purchase never ends at a dead link.'}}};
function fmtDur(s){s=Math.max(0,Math.round(Number(s)||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function soundReleasesAll(){return StudioDB.load().releases||[]}
function soundReleaseById(id){if(id===null||id===undefined)return null;return soundReleasesAll().find(function(r){return String(r.id)===String(id)})||null}
function soundReleasesOf(k){return soundReleasesAll().filter(function(r){return r.ownerKey===k})}
function soundBundlesAll(){return StudioDB.load().bundles||[]}
function soundBundleById(id){if(id===null||id===undefined)return null;return soundBundlesAll().find(function(b){return String(b.id)===String(id)})||null}
function isAlbumType(t){return t==='album'||t==='ep'}
function releaseTrackCount(rel){return (rel&&rel.tracks)?rel.tracks.length:0}
function releaseStorageMB(rel){return ((rel&&rel.tracks)||[]).reduce(function(s,t){return s+(Number(t.sizeMB)||0)},0)}
function soundTierName(k){let d=StudioDB.load();let tn=d.tiers?d.tiers[k]:null;if(tn&&MUSIC_CAPS[tn])return tn;let su=StudioDB.su();if(su&&StudioDB.key(su.username)===k){if(studioFounding(su))return 'Founding';let st=currentArtistTier();if(st&&MUSIC_CAPS[st])return st}return 'Solo'}
/* THE PUBLISH GATE — pure and deterministic: the same inputs always
   give the same verdict, so the suites grade it without a browser.
   Order: tracks exist → declaration (both legs) → originals-only hold
   → capacity → storage. A release that fails stays a draft (or HELD),
   with the reason printed on it — the rule the artist read before
   starting is the rule that applies. */
function releasePublishGate(rel,published,tierName){
 let caps=MUSIC_CAPS[tierName]||MUSIC_CAPS.Solo;
 if(!rel.tracks||!rel.tracks.length)return{ok:false,state:'draft',reasons:['A release needs at least one track.']};
 let decl=rel.rightsDeclaration||{};
 if(decl.recording!==true||decl.composition!==true)return{ok:false,state:'draft',reasons:['RIGHTS DECLARATION INCOMPLETE — a release publishes only with both legs declared: the recording AND the composition. The declaration is retained for the life of the account.']};
 if(rel.contentKind&&rel.contentKind!=='original')return{ok:false,state:'held-for-review',reasons:['ORIGINALS-ONLY AT LAUNCH — covers, samples and remixes HOLD for per-release rights review even with a declaration on file. This release is held; it does not publish on a declaration alone.']};
 let pub=(published||[]).filter(function(r){return String(r.id)!==String(rel.id)&&r.status==='published'});
 let tracksNow=pub.reduce(function(s,r){return s+releaseTrackCount(r)},0);
 let albumsNow=pub.filter(function(r){return isAlbumType(r.type)}).length;
 let mbNow=pub.reduce(function(s,r){return s+releaseStorageMB(r)},0);
 let addT=releaseTrackCount(rel),addMB=releaseStorageMB(rel);
 let capOk;
 if(tierName==='Solo')capOk=isAlbumType(rel.type)?(pub.length===0):(tracksNow+addT<=caps.tracks&&albumsNow===0);
 else capOk=(tracksNow+addT<=caps.tracks)&&(albumsNow+(isAlbumType(rel.type)?1:0)<=caps.albums);
 if(!capOk)return{ok:false,state:'draft',reasons:['CAPACITY — the '+tierName+' tier holds '+caps.label+'. This release would take you past it; free capacity or rise a tier and it publishes. The cap printed before you began is the cap that applies.']};
 if(mbNow+addMB>caps.storageGB*1024)return{ok:false,state:'draft',reasons:['STORAGE — the '+tierName+' tier holds '+caps.storageGB+' GB of masters. This release would take you past it.']};
 return{ok:true,state:'published',reasons:[]}}
function createRelease(fields){let k=StudioDB.myKey();if(!k||!fields)return null;
 let id='rel'+Date.now().toString(36)+'-'+Math.floor(Math.random()*1e5);
 let tracks=(fields.tracks||[]).map(function(t,ix){return{title:String(t.title||'Untitled track'),durationSec:Math.max(1,Number(t.durationSec)||0),sizeMB:Number(t.sizeMB)||0,masterRef:STORAGE.keyFor(k,id,ix),previewRef:STORAGE.previewKeyFor(k,id,ix),previewStartSec:Math.max(0,Number(t.previewStartSec)||0),previewDurSec:Math.max(1,Number(t.previewDurSec)||30)}});
 let rel={id:id,artistId:k,ownerKey:k,artistName:String(fields.creditLine||StudioDB.displayName()||''),type:['single','ep','album'].indexOf(fields.type)>=0?fields.type:'single',title:String(fields.title||'Untitled release'),creditLine:String(fields.creditLine||''),genre:String(fields.genre||''),explicit:!!fields.explicit,releaseDate:String(fields.releaseDate||''),price:Math.round(Number(fields.price)*100)/100||0,coverArt:{kind:(fields.coverArt&&fields.coverArt.kind)||'own',artworkId:(fields.coverArt&&fields.coverArt.artworkId)||undefined,licenseRef:(fields.coverArt&&fields.coverArt.licenseRef)||undefined},contentKind:fields.contentKind||'original',tracks:tracks,rightsDeclaration:fields.rightsDeclaration||null,shipState:'dormant',status:'draft',gateReasons:[],listingId:StudioDB.newId(),at:Date.now()};
 let d=StudioDB.load();d.releases.push(rel);StudioDB.save(d);return rel}
function publishRelease(id){let d=StudioDB.load();let rel=d.releases.find(function(r){return String(r.id)===String(id)});if(!rel)return{ok:false,state:'missing',reasons:['No such release.']};
 let pub=d.releases.filter(function(r){return r.ownerKey===rel.ownerKey&&r.status==='published'});
 let g=releasePublishGate(rel,pub,soundTierName(rel.ownerKey));
 rel.status=g.state;rel.gateReasons=g.reasons;StudioDB.save(d);
 if(g.ok)syncReleaseListing(rel);else removeReleaseListing(rel);
 return g}
function releaseCoverImg(rel){if(rel&&rel.coverArt&&rel.coverArt.kind==='paired'&&rel.coverArt.artworkId){let a=all().find(function(x){return String(x.id)===String(rel.coverArt.artworkId)});return a?(a.img||null):null}return null}
function syncReleaseListing(rel){let ls=get(STORE.listings,[]);let ix=ls.findIndex(function(x){return String(x.id)===String(rel.listingId)});
 let secs=rel.tracks.reduce(function(s,t){return s+(t.durationSec||0)},0);
 let rec={id:rel.listingId,releaseId:rel.id,artist:rel.artistName,title:rel.title,price:rel.price,category:'Music',medium:'Music',symbol:'♪',bg:'linear-gradient(135deg,#241047,#7a1e6e 55%,#0d5a6e)',tag:rel.type.toUpperCase()+' · PREVIEW',description:'A '+rel.type+' in '+rel.genre+' by '+rel.artistName+'. Full songs are the product: browsing plays the artist’s PREVIEW clips; purchase unlocks full playback and the master download inside the buyer’s account.',kind:'RELEASE',dimensions:plural(releaseTrackCount(rel),'track')+' · '+fmtDur(secs),year:rel.releaseDate?(Number(String(rel.releaseDate).slice(0,4))||''):'',condition:'Digital release',shipping:'Digital delivery — full playback + master download inside your PAIRED account',attested:true,attest:SOUND_ATTEST,img:releaseCoverImg(rel),studio:true};
 if(ix>=0)ls[ix]=Object.assign({},ls[ix],rec);else ls.push(rec);set(STORE.listings,ls);return rec}
function removeReleaseListing(rel){set(STORE.listings,get(STORE.listings,[]).filter(function(x){return String(x.id)!==String(rel.listingId)}))}
/* ── BUNDLES — the Pair as a listing type ── */
function bundleSideFor(b,k){if(!b||!k)return null;let rel=soundReleaseById(b.musicReleaseId);if(rel&&rel.ownerKey===k)return 'musician';let art=StudioDB.artworkById(b.visualArtworkId);if(art&&art.ownerKey===k)return 'visualArtist';let piece=all().find(function(x){return String(x.id)===String(b.visualArtworkId)});if(piece&&StudioDB.namesOf(k).some(function(n){return low(n)===low(piece.artist)}))return 'visualArtist';return null}
function bundleIsLive(b){return !!(b&&b.confirmations&&b.confirmations.musician&&b.confirmations.visualArtist)}
function createBundle(fields){let k=StudioDB.myKey();if(!k||!fields)return null;
 let rel=soundReleaseById(fields.musicReleaseId);let piece=all().find(function(x){return String(x.id)===String(fields.visualArtworkId)});
 if(!rel||!piece||rel.status!=='published')return null;
 let mp=Math.round(Number(fields.musicPct));if(!Number.isFinite(mp)||mp<1||mp>99)return null;
 let price=Math.round(Number(fields.price)*100)/100;if(!Number.isFinite(price)||price<1)return null;
 let b={id:'bun'+Date.now().toString(36)+'-'+Math.floor(Math.random()*1e5),musicReleaseId:rel.id,visualArtworkId:piece.id,price:price,split:{musicPct:mp,visualPct:100-mp},confirmations:{musician:false,visualArtist:false},createdBy:k,listingId:StudioDB.newId(),status:'awaiting-confirmation',at:Date.now()};
 let side=bundleSideFor(b,k);if(side)b.confirmations[side]=true;
 let d=StudioDB.load();d.bundles.push(b);StudioDB.save(d);
 if(bundleIsLive(b))syncBundleListing(b);
 return b}
function confirmBundle(id,k){let d=StudioDB.load();let b=d.bundles.find(function(x){return String(x.id)===String(id)});if(!b)return null;let side=bundleSideFor(b,k);if(!side)return null;b.confirmations[side]=true;b.status=bundleIsLive(b)?'live':'awaiting-confirmation';StudioDB.save(d);if(bundleIsLive(b))syncBundleListing(b);return b}
/* ONE AUDIT LINE per bundle order: the music share rides the 0%
   music commission (processing absorbed per ruling C), the visual
   share rides the visual artist's tier fee — each side's published
   economics applied to its own component, auditable by buyer and
   both artists from the listing itself. */
function bundleMath(b){let price=Math.round(Number(b.price)*100)/100;let ms=Math.round(price*b.split.musicPct)/100;let vs=Math.round((price-ms)*100)/100;
 let piece=all().find(function(x){return String(x.id)===String(b.visualArtworkId)});let artRec=StudioDB.artworkById(b.visualArtworkId);
 let vTier='Solo';if(artRec)vTier=soundTierName(artRec.ownerKey);else if(piece)vTier=creatorTier(piece.artist)||'Solo';
 let rate=TIER_FEES[vTier]!=null?TIER_FEES[vTier]:8;let vFee=Math.round(vs*rate)/100;let vNet=Math.round((vs-vFee)*100)/100;
 return{price:price,musicShare:ms,visualShare:vs,musicFee:0,musicNet:ms,visualTier:vTier,visualFeeRate:rate,visualFee:vFee,visualNet:vNet,audit:'ONE AUDIT LINE — bundle '+money(price)+': music share '+money(ms)+' rides the 0% music commission (the musician keeps '+money(ms)+'; card processing absorbed by PAIRED) · visual share '+money(vs)+' rides the visual artist’s '+vTier+' tier fee of '+rate+'% ('+money(vFee)+') → the visual artist keeps '+money(vNet)+'.'}}
function syncBundleListing(b){let rel=soundReleaseById(b.musicReleaseId);let piece=all().find(function(x){return String(x.id)===String(b.visualArtworkId)});if(!rel||!piece)return null;
 let ls=get(STORE.listings,[]);let ix=ls.findIndex(function(x){return String(x.id)===String(b.listingId)});
 let rec={id:b.listingId,bundleId:b.id,artist:rel.artistName+' × '+piece.artist,title:rel.title+' × '+piece.title,price:b.price,category:piece.category,medium:'Bundle',symbol:'✦',bg:piece.bg||'linear-gradient(135deg,#241047,#7a1e6e)',tag:'THE PAIR — BUNDLE',description:'One listing, one price: the digital release “'+rel.title+'” by '+rel.artistName+' with the original work “'+piece.title+'” by '+piece.artist+'. Both artists confirmed this bundle; the revenue split ('+b.split.musicPct+'% music / '+b.split.visualPct+'% visual) is recorded on the listing.',kind:'BUNDLE',dimensions:piece.dimensions||'',year:piece.year||'',condition:piece.condition||'',shipping:'The artwork ships to the PAIRED Pack & Ship Standard; the release is delivered digitally inside your PAIRED account.',attested:true,attest:SOUND_BUNDLE_ATTEST,img:piece.img||null,studio:true};
 if(ix>=0)ls[ix]=Object.assign({},ls[ix],rec);else ls.push(rec);set(STORE.listings,ls);return rec}
/* Cross-pairing SUGGESTIONS — surfaces only, never assignments;
   both-confirm governs publication (createBundle/confirmBundle). */
function pairSuggestionsForRelease(rel){return all().filter(function(a){return !a.releaseId&&!a.bundleId}).slice(0,4)}
function pairSuggestionsForArtwork(art){return soundReleasesAll().filter(function(r){return r.status==='published'}).slice(0,4)}
/* ── DELIVERY — the F1 intake pattern, generalized to digital SKUs ──
   recordMusicIntake is the OPS SEAM (like recordIntakeOrder): an order
   created FROM a Stripe payment record; the buyer's identity is the
   email on that record. It mints the F2 order number, writes the ONE
   audit line, and grants the entitlement the MUSIC SHELF resolves —
   guest purchase first, account later, the release is waiting. No
   artist/buyer UI creates one. Music orders carry fee 0 by the model:
   0% commission, processing absorbed (ruling C), never deducted. */
function recordMusicIntake(rec){if(!rec)return null;let email=low(String(rec.email||'').trim());if(!email||email.indexOf('@')<0)return null;
 let rel=null,b=null;
 if(rec.bundleId){b=soundBundleById(rec.bundleId);if(!b||!bundleIsLive(b))return null;rel=soundReleaseById(b.musicReleaseId)}
 else if(rec.releaseId){rel=soundReleaseById(rec.releaseId)}
 if(!rel)return null;
 let gross=b?b.price:rel.price;if(rec.amount!=null)gross=Math.round(Number(rec.amount)*100)/100;
 let d=StudioDB.load();
 let order={id:'i'+Date.now()+'-'+Math.floor(Math.random()*1e6),number:StudioDB.mintOrderNumber(d),source:'stripe-intake',kind:'music',releaseId:rel.id,bundleId:b?b.id:null,buyer:'',buyerEmail:email,buyerName:String(rec.buyerName||email),sellerKey:rel.ownerKey,seller:rel.artistName,art:rel.listingId,title:b?('Bundle — '+rel.title+' × artwork'):rel.title,gross:gross,feeRate:0,fee:0,processing:0,processingNote:'Card processing absorbed by PAIRED (Sound ruling C) — it never touches the artist’s share.',refund:0,net:gross,payout:'PAID VIA STRIPE — ARTIST PAYOUTS ARE NOT YET ACTIVE',simulated:false,at:Date.now()};
 if(b){let m=bundleMath(b);order.split={musicPct:b.split.musicPct,visualPct:b.split.visualPct};order.musicNet=m.musicNet;order.visualFee=m.visualFee;order.visualNet=m.visualNet;order.audit=m.audit}
 else order.audit='ONE AUDIT LINE — music '+money(gross)+' at 0% commission: the artist keeps '+money(gross)+'; card processing absorbed by PAIRED.';
 d.orders.push(order);
 d.entitlements.push({id:'e'+Date.now()+'-'+Math.floor(Math.random()*1e6),buyer:'',buyerEmail:email,releaseId:rel.id,bundleId:b?b.id:null,orderId:order.id,at:Date.now()});
 StudioDB.save(d);return order}
function soundEntitlementsOf(k){if(!k)return[];let em=StudioDB.accountEmail(k);return (StudioDB.load().entitlements||[]).filter(function(e){return e.buyer===k||(!!em&&!!e.buyerEmail&&low(e.buyerEmail)===em)})}
function soundOwnsRelease(k,releaseId){if(!k)return false;return soundEntitlementsOf(k).some(function(e){return String(e.releaseId)===String(releaseId)})}
/* ACCESS LAW: browsing is always PREVIEW. A full track unlocks only
   for the release's owner or an entitlement holder — a preview can
   never widen into a full track by any surface's say-so. */
function trackAccess(k,rel,ix){if(!rel)return 'preview';if(k&&rel.ownerKey===k)return 'full';if(k&&soundOwnsRelease(k,rel.id))return 'full';return 'preview'}
function soundDownloadState(k,rel,ix){if(trackAccess(k,rel,ix)!=='full')return{state:'locked',url:null,note:'Full tracks unlock with purchase — browsing always plays the PREVIEW clip.'};return STORAGE.resolveDownload(rel,ix)}


/* The dormant/lived buy block for a release. The live branch — link +
   descriptor disclosure + the copy-locked ruling-C sentence — is the
   ONLY place SOUND_CLAIM_100 can render, and it is reachable only
   when a SOUND_SALES slot is filled. The dormant branch is honest:
   prepared in full, purchasable by nobody, no claim printed. */
function musicBuyBlock(rel){let link=SOUND_SALES[String(rel.id)]||'';
 if(link)return '<div class="panel buy-block"><div class="eyebrow" style="margin-bottom:10px">Buy this release</div><a class="primary buy-cta" href="'+safe(link)+'" target="_blank" rel="noopener">BUY THIS RELEASE ↗</a><p class="buy-disclosure">Your card statement will show APEX GRID ENG. Payments are processed by Apex Grid Engineering PLLC (interim, until Paired\u2019s own entity stands).</p><p class="buy-economics">'+SOUND_CLAIM_100+'</p><p class="form-note" style="margin-top:10px">Digital goods, printed before you pay: delivery is full in-account playback plus the master download; a defective or corrupt file is replaced or refunded in full; downloaded goods are not returnable for change-of-mind; if a release is ever removed for a rights failure, buyers are refunded from the platform side.</p></div>';
 return '<div class="panel buy-block"><div class="eyebrow" style="margin-bottom:10px">Buy this release</div><button class="primary buy-cta" data-action="sound-buy" data-rid="'+rel.id+'" disabled aria-disabled="true">MUSIC SALES ARE DORMANT</button><p class="buy-disclosure">This release is fully prepared — rights declaration on file, PREVIEW clips live, the Music Shelf wired. Sales open only after the Sound lane\u2019s own rehearsal purchase passes end to end; until then no payment is taken and nothing here pretends otherwise.</p><p class="form-note" style="margin-top:10px">Digital goods, printed before any purchase: delivery is full in-account playback plus the master download; a defective or corrupt file is replaced or refunded in full; downloaded goods are not returnable for change-of-mind; if a release is ever removed for a rights failure, buyers are refunded from the platform side — never left holding it.</p></div>'}
function musicCard(a){let rel=soundReleaseById(a.releaseId);let tracks=rel?releaseTrackCount(rel):0;
 return '<article class="art-card" data-pattern="split-frame"><a href="#/sound/release/'+a.releaseId+'" aria-label="View the release '+safe(a.title)+'"><div class="art-img" style="background:linear-gradient(135deg,#241047,#7a1e6e 55%,#0d5a6e)">'+(a.img?'<img class="art-photo" src="'+safe(a.img)+'" alt="'+safe(a.title)+' cover art" loading="lazy">':'<span class="art-symbol" aria-hidden="true">♪</span>')+'<div class="art-overlay"></div><span class="tag">♪ MUSIC · PREVIEW</span></div></a><div class="split-frame"><div class="split-artist">'+avatarMono(a.artist)+'<span class="split-who"><b>'+safe(a.artist)+'</b><span class="split-what"><span class="cat-name">Music</span></span></span></div><div class="art-body"><h3>'+safe(a.title)+'</h3><div class="art-bottom"><strong class="price">'+money(a.price)+'</strong><span class="meta">'+plural(tracks,'track')+' · sales dormant</span></div></div></div></article>'}
function bundleCard(a){
 return '<article class="art-card" data-pattern="split-frame"><a href="#/sound/bundle/'+a.bundleId+'" aria-label="View the bundle '+safe(a.title)+'"><div class="art-img" style="'+(a.img?('background:'+catBg(a.category)):artLook(a))+'">'+(a.img?'<img class="art-photo" src="'+safe(a.img)+'" alt="'+safe(a.title)+'" loading="lazy">':noImgArt(a))+'<div class="art-overlay"></div><span class="tag">✦ THE PAIR — BUNDLE</span></div></a><div class="split-frame"><div class="split-artist">'+avatarMono(a.artist)+'<span class="split-who"><b>'+safe(a.artist)+'</b><span class="split-what"><span class="cat-name">Bundle — music + visual</span></span></span></div><div class="art-body"><h3>'+safe(a.title)+'</h3><div class="art-bottom"><strong class="price">'+money(a.price)+'</strong><span class="meta">One price · split on the listing</span></div></div></div></article>'}
function soundReleasePage(id){let rel=soundReleaseById(id);if(!rel)return notFound();
 let k=StudioDB.myKey();
 let coverArt=(rel.coverArt&&rel.coverArt.kind==='paired'&&rel.coverArt.artworkId)?(all().find(function(x){return String(x.id)===String(rel.coverArt.artworkId)})||null):null;
 let coverImg=releaseCoverImg(rel);
 let held=rel.status==='held-for-review';
 let rows=rel.tracks.map(function(t,ix){let acc=trackAccess(k,rel,ix);return '<div class="list-row track-row"><div class="list-info"><strong>'+(ix+1)+'. '+safe(t.title)+'</strong><small>'+fmtDur(t.durationSec)+' · master '+safe(t.masterRef)+'</small></div><span class="badge preview-badge">PREVIEW '+fmtDur(t.previewDurSec)+' · FROM '+fmtDur(t.previewStartSec)+'</span>'+(acc==='full'?'<span class="badge" style="background:#1d5c38;color:#b8ffd2">FULL TRACK — ON YOUR SHELF</span>':'<span class="meta">Full track unlocks with purchase</span>')+'</div>'}).join('');
 let bundles=soundBundlesAll().filter(function(b){return b.musicReleaseId===rel.id&&bundleIsLive(b)});
 let bundleHtml=bundles.length?'<div class="panel" style="margin-top:18px"><h3 style="margin-bottom:8px">THE PAIR — BUNDLED WITH ART</h3>'+bundles.map(function(b){let p=all().find(function(x){return String(x.id)===String(b.visualArtworkId)});return '<div class="list-row"><div class="list-info"><strong>'+safe(rel.title)+' × '+safe(p?p.title:'')+'</strong><small>'+money(b.price)+' · split '+b.split.musicPct+'/'+b.split.visualPct+' (music/visual), recorded on the listing</small></div><a class="mini-btn" href="#/sound/bundle/'+b.id+'">OPEN THE BUNDLE</a></div>'}).join('')+'</div>':'';
 let sugg=coverArt?[]:pairSuggestionsForRelease(rel);
 let suggHtml=sugg.length?'<div class="panel" style="margin-top:18px"><h3 style="margin-bottom:8px">PAIR THIS WITH ART</h3><p class="sub" style="margin-bottom:10px">Suggestions, never assignments — a bundle publishes only when both artists confirm, and the cover pairing is credited on every surface.</p><div class="chips">'+sugg.map(function(a){return '<a class="chip" href="#/art/'+a.id+'">✦ '+safe(a.title)+' — '+safe(a.artist)+'</a>'}).join('')+'</div></div>':'';
 return '<section class="section" style="padding-top:26px"><div class="shell two-col"><div class="detail-art" style="background:linear-gradient(135deg,#241047,#7a1e6e 55%,#0d5a6e)">'+(coverImg?'<img class="art-photo" src="'+safe(coverImg)+'" alt="Cover art for '+safe(rel.title)+'">':'<span aria-hidden="true">♪</span>')+'</div><div class="detail-side"><div class="eyebrow">Music / '+safe(rel.type)+' · '+safe(rel.genre)+(rel.explicit?' · EXPLICIT':'')+'</div><h1>'+safe(rel.title)+'</h1><div class="meta">A release by <strong style="color:#fff">'+safe(rel.artistName)+'</strong></div>'+(coverArt?'<p class="meta" style="margin-top:8px">Cover pairing: <a class="text-link" href="#/art/'+coverArt.id+'">'+safe(coverArt.title)+'</a> by '+safe(coverArt.artist)+' — credited on every surface this release appears.</p>':'')+'<div class="detail-price paint">'+money(rel.price)+'</div><div class="chips"><span class="chip">♪ '+plural(releaseTrackCount(rel),'track')+'</span><span class="chip">◉ Human-made — declaration on file</span><span class="chip">↗ Sales '+(SOUND_SALES[String(rel.id)]?'live':'dormant — prepared, not purchasable')+'</span></div>'+(held?'<div class="notice">HELD FOR RIGHTS REVIEW — originals-only at launch: covers, samples and remixes are reviewed release by release, evidence first. This release does not publish further or sell until the review clears it.</div>':musicBuyBlock(rel))+'<h3 style="margin:26px 0 6px">TRACKLIST — PREVIEW CLIPS</h3><p class="form-note" style="margin-bottom:8px">Browsing plays each artist-set PREVIEW clip, labeled PREVIEW everywhere it plays. The full songs are the product — purchase unlocks full playback and the master download on your Music Shelf.</p><div class="panel">'+rows+'</div>'+bundleHtml+suggHtml+'</div></div></section>'}
function soundBundlePage(id){let b=soundBundleById(id);if(!b)return notFound();let rel=soundReleaseById(b.musicReleaseId);let piece=all().find(function(x){return String(x.id)===String(b.visualArtworkId)});if(!rel||!piece)return notFound();let m=bundleMath(b);let link=SOUND_SALES[String(b.id)]||'';
 return '<section class="section" style="padding-top:26px"><div class="shell"><div class="eyebrow">The Pair — bundle listing</div><h1 class="page-title" style="font-size:clamp(30px,4vw,52px)">'+safe(rel.title)+' <span class="paint">×</span> '+safe(piece.title)+'</h1><p class="sub">One listing, one price, two creators: the digital release by <strong style="color:#fff">'+safe(rel.artistName)+'</strong> with the original work by <strong style="color:#fff">'+safe(piece.artist)+'</strong>. This bundle published only when BOTH artists confirmed it.</p><div class="detail-price paint">'+money(b.price)+'</div><div class="panel" style="margin:18px 0"><h3 style="margin-bottom:8px">THE SPLIT, ON THE LISTING</h3><p style="line-height:1.8">Music '+b.split.musicPct+'% · Visual '+b.split.visualPct+'% — recorded at creation and printed on both artists\u2019 order records. No guaranteed placement is ever sold; this listing earned its place by confirmation, not by fee.</p><p class="form-note">'+safe(m.audit)+'</p><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><a class="outline" href="#/sound/release/'+rel.id+'">OPEN THE RELEASE →</a><a class="outline" href="#/art/'+piece.id+'">OPEN THE ARTWORK →</a></div></div>'+(link?'<div class="panel buy-block"><a class="primary buy-cta" href="'+safe(link)+'" target="_blank" rel="noopener">BUY THE BUNDLE ↗</a><p class="buy-disclosure">Your card statement will show APEX GRID ENG. Payments are processed by Apex Grid Engineering PLLC (interim, until Paired\u2019s own entity stands).</p></div>':'<div class="panel buy-block"><button class="primary buy-cta" data-action="sound-buy" data-rid="'+b.id+'" disabled aria-disabled="true">MUSIC SALES ARE DORMANT</button><p class="buy-disclosure">Bundle sales ride the same Sound dormancy — prepared in full, purchasable only after the Sound rehearsal purchase passes.</p></div>')+'</div></section>'}
function studioMusicSection(su,k){
 let mine=soundReleasesOf(k);let tierName=soundTierName(k);let caps=MUSIC_CAPS[tierName]||MUSIC_CAPS.Solo;
 let pub=mine.filter(function(r){return r.status==='published'});
 let usedT=pub.reduce(function(s,r){return s+releaseTrackCount(r)},0),usedA=pub.filter(function(r){return isAlbumType(r.type)}).length,usedMB=pub.reduce(function(s,r){return s+releaseStorageMB(r)},0);
 let capRows=Object.keys(MUSIC_CAPS).map(function(tn){let c=MUSIC_CAPS[tn];return '<tr><th scope="row">'+tn+(tn===tierName?' — YOUR TIER':'')+'</th><td>'+c.label+'</td></tr>'}).join('');
 let relRows=mine.length?mine.map(function(r){let badge=r.status==='published'?'<span class="badge" style="background:#1d5c38;color:#b8ffd2">PUBLISHED — SALES DORMANT</span>':r.status==='held-for-review'?'<span class="badge held-badge">HELD FOR RIGHTS REVIEW</span>':'<span class="badge" style="background:#4d3d12;color:#ffd76a">DRAFT</span>';
  return '<div class="list-row"><div class="list-info"><strong>'+safe(r.title)+'</strong><small>'+safe(r.type)+' · '+safe(r.genre)+' · '+plural(releaseTrackCount(r),'track')+' · '+money(r.price)+(r.rightsDeclaration?' · declaration on file':' · NO DECLARATION ON FILE')+'</small>'+(r.gateReasons&&r.gateReasons.length?'<p class="track-line" style="color:#FF8FA3">'+safe(r.gateReasons[0])+'</p>':'')+'<p class="track-line">Pair this with art: '+pairSuggestionsForRelease(r).map(function(a){return safe(a.title)+' ('+safe(a.artist)+')'}).join(' · ')+'</p></div>'+badge+'<span class="row-actions">'+(r.status==='published'?'<a class="mini-btn" href="#/sound/release/'+r.id+'">OPEN</a>':'<button class="mini-btn" data-action="release-publish" data-rid="'+r.id+'">PUBLISH</button>')+'</span></div>'}).join(''):'<div class="empty">No releases yet. Your first release starts in the upload form below — the caps print before the form, never after.</div>';
 let myBundles=soundBundlesAll().filter(function(b){return !!bundleSideFor(b,k)});
 let bundleRows=myBundles.length?myBundles.map(function(b){let rel=soundReleaseById(b.musicReleaseId);let piece=all().find(function(x){return String(x.id)===String(b.visualArtworkId)});let side=bundleSideFor(b,k);let mineConfirmed=side==='musician'?b.confirmations.musician:b.confirmations.visualArtist;let live=bundleIsLive(b);
  return '<div class="list-row"><div class="list-info"><strong>'+safe(rel?rel.title:'Release')+' × '+safe(piece?piece.title:'Artwork')+'</strong><small>'+money(b.price)+' · split '+b.split.musicPct+'/'+b.split.visualPct+' · your side confirmed: '+(mineConfirmed?'YES':'NOT YET')+' · both confirmed: '+(live?'YES — LIVE IN THE CATALOG':'NO')+'</small></div>'+(live?'<a class="mini-btn" href="#/sound/bundle/'+b.id+'">OPEN</a>':(mineConfirmed?'<span class="badge" style="background:#4d3d12;color:#ffd76a">WAITING ON THE OTHER ARTIST</span>':'<button class="mini-btn" data-action="bundle-confirm" data-bid="'+b.id+'">CONFIRM YOUR SIDE</button>'))+'</div>'}).join(''):'<div class="empty">No bundle offers yet. Propose one below — it publishes only when both artists confirm.</div>';
 let artOpts=all().filter(function(a){return !a.releaseId&&!a.bundleId}).map(function(a){return '<option value="'+a.id+'">'+safe(a.title)+' — '+safe(a.artist)+' ('+money(a.price)+')</option>'}).join('');
 let myRelOpts=mine.map(function(r){return '<option value="'+r.id+'">'+safe(r.title)+' ('+safe(r.status)+')</option>'}).join('');
 let pieceSugg=(StudioDB.artworksOf(k)||[]).filter(function(a){return a.status==='published'}).map(function(a){let rs=pairSuggestionsForArtwork(a);return rs.length?'<p class="track-line">Pair “'+safe(a.title)+'” with a track: '+rs.map(function(r){return safe(r.title)+' ('+safe(r.artistName)+')'}).join(' · ')+'</p>':''}).join('');
 return '<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Paired Sound — your music, your shelf</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">MY <span class="paint">RELEASES.</span></h2></div></div>'
 +'<div class="panel studio-panel"><div class="cap-meter"><div class="eyebrow" style="color:var(--gold)">Your capacity — '+tierName+' tier</div><p class="sub" style="margin:8px 0">Tracks live: <b style="color:#fff">'+usedT+' / '+(caps.tracks===Infinity?'unlimited':caps.tracks)+'</b> · Albums live: <b style="color:#fff">'+usedA+' / '+(caps.albums===Infinity?'unlimited':caps.albums)+'</b> · Master storage: <b style="color:#fff">'+(Math.round(usedMB/102.4)/10)+' GB / '+caps.storageGB+' GB</b>. Music commission is 0% at every tier — the tier buys capacity and surface, never a better cut, because there is no cut. No guaranteed placement is ever sold; editorial discovery is merit-based and any paid promotion is labeled as promotion.</p><table class="compare cap-table"><tr><th scope="col">Tier</th><th scope="col">Music capacity + storage — printed before work begins</th></tr>'+capRows+'</table></div>'
 +relRows+pieceSugg
 +'<h3 class="pipe-head" style="margin-top:22px">UPLOAD A RELEASE</h3><p class="form-note" style="margin-bottom:12px">Masters are addressed by storage key now and move to object storage at the engine phase — one line per track: <b>Title | duration seconds | master size MB | preview start seconds</b>. Every clip is labeled PREVIEW everywhere it plays; the full songs are the product.</p>'
 +'<form id="releaseForm" class="form-grid">'
 +'<div class="form-group"><label for="rTitle">RELEASE TITLE *</label><input id="rTitle" class="field" name="rTitle" required maxlength="100"></div>'
 +'<div class="form-group"><label for="rCredit">ARTIST NAME AS CREDITED *</label><input id="rCredit" class="field" name="rCredit" value="'+safe(StudioDB.displayName()||su.username)+'" required maxlength="70"></div>'
 +'<div class="form-group"><label for="rType">TYPE *</label><select id="rType" name="rType" class="field"><option value="single">Single</option><option value="ep">EP</option><option value="album">Album</option></select></div>'
 +'<div class="form-group"><label for="rGenre">GENRE *</label><select id="rGenre" name="rGenre" class="field"><option>Soul</option><option>Gospel</option><option>Rock</option><option>Hip-Hop</option><option>Electronic</option><option>Folk</option><option>Jazz</option><option>Ambient</option></select></div>'
 +'<div class="form-group"><label for="rPrice">PRICE (USD) *</label><input id="rPrice" class="field" name="rPrice" type="number" min="1" max="100000" step="0.01" required></div>'
 +'<div class="form-group"><label for="rDate">RELEASE DATE</label><input id="rDate" class="field" name="rDate" type="date"></div>'
 +'<div class="form-group"><label for="rCoverKind">COVER ART *</label><select id="rCoverKind" name="rCoverKind" class="field"><option value="own">My own art</option><option value="licensed">Licensed — evidence reference below</option><option value="paired">A PAIRED pairing — a visual artist\u2019s work, credited</option></select></div>'
 +'<div class="form-group"><label for="rCoverArt">PAIRED COVER ARTWORK (WHEN PAIRED)</label><select id="rCoverArt" name="rCoverArt" class="field"><option value="">—</option>'+artOpts+'</select></div>'
 +'<div class="form-group"><label for="rLicenseRef">COVER LICENSE REFERENCE (WHEN LICENSED)</label><input id="rLicenseRef" class="field" name="rLicenseRef" maxlength="120"></div>'
 +'<div class="form-group"><label for="rContentKind">CONTENT *</label><select id="rContentKind" name="rContentKind" class="field"><option value="original">Original — my own recording and composition</option><option value="cover">Cover</option><option value="sample">Contains samples</option><option value="remix">Remix</option></select></div>'
 +'<div class="form-group full"><label for="rTracks">TRACKS — ONE PER LINE: TITLE | SECONDS | MB | PREVIEW START *</label><textarea id="rTracks" class="field" name="rTracks" required placeholder="Midnight Verse | 214 | 9.5 | 0"></textarea></div>'
 +'<div class="form-group full"><label class="id-check" for="declRec"><input type="checkbox" id="declRec" name="declRec"><span>RIGHTS DECLARATION — RECORDING: I own or am authorized for the master recording of every track on this release.</span></label><label class="id-check" for="declComp"><input type="checkbox" id="declComp" name="declComp"><span>RIGHTS DECLARATION — COMPOSITION: I own or am authorized for the composition of every track on this release.</span></label><p class="form-note">The declaration is per-release, mandatory to publish, and retained for the life of the account. Authorship line: no AI-generated music, and no AI-generated cover art, is sold on PAIRED as human work; AI-assisted production tools inside an otherwise human performance are your disclosure call in the credits. A false declaration is a removal-and-account matter under the policy. ORIGINALS-ONLY AT LAUNCH: covers, samples and remixes HOLD for per-release rights review even with a declaration — they never flow straight through.</p></div>'
 +'<div class="form-group"><label class="id-check" for="rExplicit"><input type="checkbox" id="rExplicit" name="rExplicit"><span>EXPLICIT CONTENT</span></label></div>'
 +'<div class="full"><button class="primary" type="submit">CREATE + PUBLISH TO THE CATALOG ↗</button><p class="form-note" id="releaseMsg">Publishing puts the release in the catalog with PREVIEW clips live. Sales stay dormant behind the Sound config until the lane\u2019s rehearsal purchase passes — a published release here is fully prepared, never falsely purchasable.</p></div></form>'
 +'<h3 class="pipe-head" style="margin-top:22px">BUNDLES — THE PAIR AS A PRODUCT</h3>'+bundleRows
 +'<form id="bundleForm" class="form-grid" style="margin-top:14px"><div class="form-group"><label for="bRelease">YOUR PUBLISHED RELEASE *</label><select id="bRelease" name="bRelease" class="field">'+myRelOpts+'</select></div><div class="form-group"><label for="bArt">VISUAL ARTWORK *</label><select id="bArt" name="bArt" class="field">'+artOpts+'</select></div><div class="form-group"><label for="bPrice">BUNDLE PRICE (USD) *</label><input id="bPrice" class="field" name="bPrice" type="number" min="1" max="100000" step="0.01" required></div><div class="form-group"><label for="bMusicPct">MUSIC SHARE % (THE VISUAL SIDE GETS THE REST) *</label><input id="bMusicPct" class="field" name="bMusicPct" type="number" min="1" max="99" step="1" value="50" required></div><div class="full"><button class="primary" type="submit">PROPOSE THE BUNDLE ↗</button><p class="form-note" id="bundleMsg">A bundle publishes only when BOTH artists confirm. The split is recorded on the listing: the music share rides the 0% music commission, the visual share rides the visual artist\u2019s tier fee — one audit line per order.</p></div></form>'
 +'</div>'}
function studioShelfSection(k){
 let ents=soundEntitlementsOf(k);
 let relIds=[];ents.forEach(function(e){if(!relIds.some(function(x){return String(x)===String(e.releaseId)}))relIds.push(e.releaseId)});
 let rels=relIds.map(function(id){return soundReleaseById(id)}).filter(Boolean);
 let html=rels.length?rels.map(function(rel){return '<div class="pipe-group"><h3 class="pipe-head">'+safe(rel.title)+' — '+safe(rel.artistName)+'</h3>'+rel.tracks.map(function(t,ix){return '<div class="list-row shelf-track"><div class="list-info"><strong>'+safe(t.title)+'</strong><small>'+fmtDur(t.durationSec)+' · FULL TRACK — in-account playback unlocked by your purchase</small></div><span class="badge" style="background:#1d5c38;color:#b8ffd2">OWNED</span><button class="mini-btn" data-action="shelf-download" data-rid="'+rel.id+'" data-ix="'+ix+'">DOWNLOAD</button></div>'}).join('')+'<p class="form-note">'+safe(STORAGE.resolveDownload(rel,0).note)+'</p></div>'}).join(''):'<div class="empty">Your Music Shelf is empty. When you buy a release, the full songs wait for you here — owned, not just saved: full playback and downloads inside your account, for the life of the account.</div>';
 return '<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Paired Sound — owned, not just saved</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">MY MUSIC <span class="paint">SHELF.</span></h2></div></div><div class="panel studio-panel">'+html+'<p class="form-note" style="margin-top:12px">The shelf keys to your purchase record (the F1 pattern): buy as a guest and the release is waiting the moment you sign in with the purchase email. Downloads resolve through signed, expiring links at the engine phase, re-issued from this shelf on demand.</p></div>'}

/* ═══ ACCOUNTS (v61 seam · v63 CLERK LIVE) — identity behind ONE adapter ═══
   Clerk is the production auth (founder direction 2026-10-31): hosted
   sign-up / sign-in, social login, MFA. PAIRED stores NO passwords — true
   by construction: the password fields exist only on the Clerk-bound
   forms and are handed straight to Clerk's frontend API; a password is
   never written to any PAIRED store.
   THE SEAM: every surface talks to PairedAuth (currentUser / role /
   homeFor / setRole / signOut). Behind it:
   — CLERK (the ONLY path, v87): ClerkJS — frontend SDK only; the SECRET
     key never enters this file, the site, or the repo — holds the
     session on the instance domain. PairedAuth MIRRORS the Clerk
     identity into the device stores (STORE.signup + the account
     record, both tagged clerkId) so the Studio's data layer keys off
     the real Clerk user id. The mirror is a CACHE, never a credential:
     currentUser() trusts it only while a live Clerk session exists
     whose user id exactly matches the mirror's clerkId.
   — NO LOCAL AUTH (v87, Edit 1/6): the v61 device-local adapter —
     passwordless signup/login forms, the one-tap account switch, the
     device-preview branch — is DELETED, not dormant. If the Clerk key
     were missing or ClerkJS failed to load, status() reports 'down'
     and every account surface fails CLOSED: no device record, however
     it was created, mints or substitutes a session. A pre-v87 device
     record without a clerkId is anonymous device data, nothing more.
   — NO SILENT ATTACH (v87, Edit 3): binding a Clerk session binds the
     IDENTITY only (StudioDB.bindIdentity). Anonymous device data —
     guest saves, orders, likes, drafts — is never re-keyed to the
     account by signing in; it stays device data until an explicit
     import exists.
   ROLE (v87, Edit 4): the authoritative role is issued by the ENGINE
   — GET /v1/me returns the account's server-side roles ('artist' is
   granted server-side; every account starts as 'buyer', the engine's
   collector-equivalent). PairedAuth.role() reads ONLY that answer.
   The role a person picks at sign-up rides on the Clerk user's
   unsafeMetadata as an ONBOARDING PREFERENCE (rolePreference()): it
   may pre-pick a home door, it never overrides the engine and never
   gates anything. When /v1/me has not answered, there is NO role —
   and no default artist privilege. */
const CLERK_PK='pk_live_Y2xlcmsucGFpcmVkYXJ0LmNvbSQ'; /* PRODUCTION instance publishable key — publishable BY DESIGN (it ships in the client). Issued by ops 2026-11-15. */
const CLERK_JS_URL='https://clerk.pairedart.com/npm/@clerk/clerk-js@5.128.0/dist/clerk.browser.js'; /* pinned clerk-js build, served by the instance itself */
const PENDING_PROFILE_KEY='slither-pending-profile-v1'; /* LEGACY (pre-v87) localStorage staging key — v87 never writes it; it is referenced ONLY by the boot purge that moves an interrupted onboarding's facts to session staging once, then deletes the persistent copy (Edit 5) */
const PENDING_PROFILE_SS_KEY='slither-pending-profile-ss-v1'; /* v87 staging for profile facts (username / age band / pronouns / role intent \u2014 v96: the band, never the raw date) across the Clerk email-code and OAuth round trips: transient memory first, sessionStorage only because the OAuth redirect reloads the page — cleared the moment the session sync consumes it (Edit 5) */
function authFail(t){state.authError=t;let m=document.getElementById('signupMsg')||document.getElementById('loginMsg');if(m){m.textContent=t;m.style.color='#FF8FA3'}}
const PairedAuth={
 _mode:'idle', /* clerk lifecycle when a key is set: idle → loading → ready | down ('local' while the key is empty) */
 _ticketState:'none',_ticketVal:null,_ticketFlight:null, /* v88 (C-13): sign-in/invitation ticket lifecycle — none → processing → done | failed; the value lives in memory ONLY */
 _clerk:null,_clerkUser:null,_bootPromise:null,_listenerOn:false,
 status(){if(!CLERK_PK)return 'down';if(this._mode==='ready')return 'ready';if(this._mode==='down')return 'down';return 'loading'},
 /* currentUser — the ONE identity read every surface shares (v87,
    Edit 2). A device mirror confers identity ONLY when ALL of these
    hold: the mirror carries a clerkId, Clerk has finished loading
    ('ready'), and a live Clerk user exists whose id EXACTLY matches
    the mirror's clerkId. Anything else — no clerkId, a mismatched
    clerkId, Clerk still loading, Clerk down — is signed OUT. During
    'loading' the gates render a checking state, never the account
    and never a false sign-out (Edit 1). */
 currentUser(){let su=get(STORE.signup,null);if(!su||!su.username||!su.clerkId)return null;
  if(this._mode!=='ready'||!this._clerkUser||this._clerkUser.id!==su.clerkId)return null;
  return{id:su.clerkId,username:su.username,displayName:StudioDB.displayName()||su.username,role:this.engineRole()}},
 /* engineRole — the authoritative role (v87, Edit 4): the engine's
    /v1/me answer, cached on window.__pairedMe by pairedRefreshMe.
    'artist' is granted server-side; 'buyer' is the engine's
    collector-equivalent and maps to the client word 'collector'.
    No engine answer → no role. unsafeMetadata NEVER feeds this. */
 engineRole(){try{let m=(typeof window!=='undefined'&&window.__pairedMe)||null;if(!m||!m.roles)return null;if(m.roles.indexOf('artist')>=0)return 'artist';if(m.roles.indexOf('buyer')>=0)return 'collector';return null}catch(e){return null}},
 role(){return this.engineRole()},
 /* rolePreference — the door a person picked at sign-up (unsafeMetadata
    / the mirror record). Onboarding preference ONLY: it pre-picks a
    home door when the engine has not spoken; it is never authority. */
 rolePreference(){try{if(this._clerkUser){let mr=this._clerkUser.unsafeMetadata&&this._clerkUser.unsafeMetadata.role;if(mr==='artist'||mr==='collector')return mr}let su=get(STORE.signup,null);if(su&&su.username){let rec=getAccounts().find(function(x){return low(x.username)===low(su.username)});if(rec&&(rec.role==='artist'||rec.role==='collector'))return rec.role}let pend=this._pendingProfile();if(pend&&(pend.role==='artist'||pend.role==='collector'))return pend.role}catch(e){}return null},
 homeFor(role){return role==='collector'?'/studio/buy':'/studio'},
 /* afterAuth — the binding door, kept for the surfaces that bind an
    already-verified session. v87: it binds ONLY when the record's
    clerkId matches the LIVE Clerk user, and binding means the
    identity record alone (StudioDB.bindIdentity) — no device data is
    re-keyed, attached or imported (Edit 3). Anything else is refused. */
 afterAuth(rec){if(!rec||!rec.clerkId||!this._clerkUser||this._clerkUser.id!==rec.clerkId)return null;try{return StudioDB.bindIdentity({clerkUserId:rec.clerkId,role:this.engineRole(),displayName:rec.username})}catch(e){return null}},
 /* setRole — records the home-door PREFERENCE ONLY (v87 Edit 4;
    narrowed by v88, C-17). The pick lives in ONE place: the device
    account record, which rolePreference() reads back. v88 REMOVED the
    two extra writes the v87 shape carried — the Clerk unsafeMetadata
    write (a door pick must never write Clerk metadata) and the
    StudioDB identity-role write (a dead field: StudioDB.identity()
    has no readers, and a preference must not sit in a field named
    role). It does NOT change the authoritative role — that is the
    engine's /v1/me answer, and an artist grant happens server-side. */
 setRole(role){let su=get(STORE.signup,null);if(!su||!su.username)return null;if(role!=='artist'&&role!=='collector')return null;let rec=getAccounts().find(function(x){return low(x.username)===low(su.username)});if(rec)upsertAccount(Object.assign({},rec,{role:role}));
  return role},
 /* — v88 (C-13): Clerk tickets (__clerk_ticket) —
    A ticket arrives in the URL (Clerk sign-in-token links, invitation
    links). Pre-v88 the app never consumed it: the login form rendered,
    and the unconsumed param in the URL was left for Clerk-side
    handling that dropped it (audit C-13). Now the app consumes it
    itself, at boot, through the loaded ClerkJS SDK (pinned
    @clerk/clerk-js@5.128.0, window.Clerk):
      sign-in ticket   → client.signIn.create({strategy:'ticket', ticket})
      invitation ticket → client.signUp.create({strategy:'ticket', ticket})
    The two are distinguished by Clerk's answer: a ticket of the other
    kind does not complete the sign-in create, so the sign-up create
    is attempted next; whichever completes yields createdSessionId,
    activated with Clerk.setActive — the same shape signInStart uses.
    SECURITY (verdict): the value is held in memory only — never
    logged, never written to localStorage/sessionStorage/any store —
    and is stripped from the visible URL via history.replaceState the
    moment it is captured, BEFORE Clerk loads, so no Clerk-side URL
    handling (handleRedirectCallback, portal bounce) can see or drop
    it. A module-level flight guard makes re-render/refresh unable to
    consume twice. No ticket → every path below is inert and boot is
    byte-for-byte the v87 behavior.
    v89 (C-18): on FAILURE the visitor is routed to #/login (once, from
    consumeTicket's rejection handler) — the verdict failure state
    renders in place of the login form, and a ticket landing on any
    other route (e.g. the root) must surface it too, not strand the
    visitor on a silent signed-out page. The state renders once;
    ticket-dismiss returns to the normal login form. Success never
    navigates — it signs in on the landing route, as v88 proved live. */
 ticketState(){return this._ticketState},
 captureTicket(){if(this._ticketState!=='none')return this._ticketState;
  let val=null,cleanSearch=null,cleanHash=null;
  try{
   let sp=new URLSearchParams(location.search||'');if(sp.has('__clerk_ticket')){val=sp.get('__clerk_ticket');sp.delete('__clerk_ticket');cleanSearch=sp.toString()}
   let h=location.hash||'';let qi=h.indexOf('?');if(qi>=0){let hp=new URLSearchParams(h.slice(qi+1));if(hp.has('__clerk_ticket')){if(!val)val=hp.get('__clerk_ticket');hp.delete('__clerk_ticket');let rest=hp.toString();cleanHash=h.slice(0,qi)+(rest?'?'+rest:'')}}
  }catch(e){}
  if(!val)return 'none';
  this._ticketVal=val;this._ticketState='processing';
  try{let url=(location.pathname||'')+(cleanSearch!=null?(cleanSearch?'?'+cleanSearch:''):(location.search||''))+(cleanHash!=null?cleanHash:(location.hash||''));history.replaceState(null,'',url)}catch(e){}
  return 'processing'},
 consumeTicket(){let self=this;if(this._ticketState!=='processing')return Promise.resolve(this._ticketState);if(this._ticketFlight)return this._ticketFlight;
  let ticket=this._ticketVal;
  this._ticketFlight=this.ready().then(function(){
   let C=self._clerk;let client=C&&C.client;if(!client||!client.signIn||!client.signUp)throw new Error('ticket: clerk client unavailable');
   let attempt=function(flow){return flow.create({strategy:'ticket',ticket:ticket}).then(function(res){if(res&&res.status==='complete'&&res.createdSessionId)return C.setActive({session:res.createdSessionId});throw new Error('ticket: flow did not complete')})};
   return attempt(client.signIn).catch(function(){return attempt(client.signUp)});
  }).then(function(){self._ticketVal=null;self._ticketState='done';self._syncSession();try{render()}catch(e){}return 'done'},function(){self._ticketVal=null;self._ticketState='failed';try{let h=location.hash||'';if(h!=='#/login'&&h.indexOf('#/login?')!==0)location.hash='#/login'}catch(e){}try{render()}catch(e){}return 'failed'});
  return this._ticketFlight},
 ticketDismiss(){if(this._ticketState==='failed'){this._ticketState='none';this._ticketFlight=null}try{render()}catch(e){}},
 /* — Clerk lifecycle — */
 ready(){if(!CLERK_PK)return Promise.reject(new Error('Sign-in is unavailable right now — the account service is not answering.'));if(this._mode==='ready')return Promise.resolve('ready');if(this._mode==='down')return Promise.reject(new Error('Sign-in is unavailable right now — the account service is not answering.'));return this.boot().then(function(st){if(st!=='ready')throw new Error('Sign-in is unavailable right now — the account service is not answering.');return st})},
 boot(){let self=this;
  try{this.captureTicket()}catch(e){} /* v88 (C-13): capture + strip any ticket before Clerk loads — see captureTicket */
  /* v87 (Edit 5): purge the pre-v87 localStorage staging exactly once —
     an interrupted onboarding's facts move to session staging so the
     flow can still finish, then the persistent copy (with its DOB)
     is deleted. v87 never writes that key again. */
  try{let legacy=localStorage.getItem(PENDING_PROFILE_KEY);if(legacy){try{if(!sessionStorage.getItem(PENDING_PROFILE_SS_KEY))sessionStorage.setItem(PENDING_PROFILE_SS_KEY,legacy)}catch(e){}localStorage.removeItem(PENDING_PROFILE_KEY)}}catch(e){}
  try{scrubDobStores()}catch(e){} /* v96 (D-46): boot migration — legacy raw dates in the four local stores become bands and are deleted */
  try{ageBlockRestore()}catch(e){} /* v97 (D46-3b): boot initialization of the under-13 block from its persisted content-free marker */
  if(!CLERK_PK){this._mode='down';this._onDown();return Promise.resolve('down')} /* missing config fails CLOSED — no local substitute exists (Edit 1) */
  if(this._bootPromise)return this._bootPromise;
  this._mode='loading';
  this._bootPromise=new Promise(function(resolve){
   let settled=false;let finish=function(){if(settled)return;settled=true;resolve(self.status())};
   let timer=setTimeout(function(){if(self._mode==='loading'){self._mode='down';self._onDown()}finish()},12000);if(timer&&timer.unref)timer.unref();
   let attach=function(C){
    if(!C||typeof C.load!=='function'){if(timer)clearTimeout(timer);self._mode='down';self._onDown();finish();return}
    self._attachClerk(C);
    let p;try{p=C.load()}catch(e){p=null}
    Promise.resolve(p).then(function(){if(timer)clearTimeout(timer);if(self._mode!=='down')self._mode='ready';self._afterLoad();finish()},function(){if(timer)clearTimeout(timer);self._mode='down';self._onDown();finish()})};
   try{
    if(typeof window!=='undefined'&&window.Clerk){attach(window.Clerk);return}
    if(typeof document==='undefined'||!document.createElement||!(document.head||document.body)||!((document.head||document.body).appendChild)){/* no DOM that can load a script (test harness, exotic embed): stay 'loading' — account surfaces resolve against the mirror, and a real browser never takes this path */finish();return}
    let s=document.createElement('script');s.async=true;s.src=CLERK_JS_URL;s.setAttribute('data-clerk-publishable-key',CLERK_PK);
    s.onload=function(){attach(typeof window!=='undefined'?window.Clerk:null)};
    s.onerror=function(){if(timer)clearTimeout(timer);self._mode='down';self._onDown();finish()};
    (document.head||document.body).appendChild(s);
   }catch(e){finish()}
  });
  return this._bootPromise},
 _attachClerk(C){this._clerk=C;if(this._listenerOn)return;this._listenerOn=true;let self=this;try{C.addListener(function(ch){self._clerkUser=(ch&&ch.user)||C.user||null;if(self._mode==='ready'){self._syncSession();try{render()}catch(e){}}})}catch(e){}},
 _afterLoad(){this._clerkUser=(this._clerk&&this._clerk.user)||null;
  /* OAuth return: if the URL carries a Clerk handshake, let Clerk finish
     it before the sync reads session state. */
  try{let q='';try{q=(location.search||'')+' '+(location.hash||'')}catch(e){}if(this._clerk&&/(__clerk|rotating_token)/.test(q)&&typeof this._clerk.handleRedirectCallback==='function'){try{let h=this._clerk.handleRedirectCallback({});if(h&&h.catch)h.catch(function(){})}catch(e){}}}catch(e){}
  if(this._ticketState==='processing'){try{this.consumeTicket()}catch(e){}} /* v88 (C-13): a captured ticket is consumed before the normal sync settles */
  this._syncSession();try{render()}catch(e){}},
 _onDown(){/* Clerk is configured but unreachable: a Clerk-mirrored
    session can no longer be verified, so it stops being trusted — the
    mirror is cleared (every record underneath survives in the Studio
    store, and the session re-mints itself when Clerk answers again).
    A legacy device record (no clerkId) is NOT touched: it never
    claimed to be a Clerk session. */
  try{let su=get(STORE.signup,null);if(su&&su.clerkId){localStorage.removeItem(STORE.signup);try{StudioDB.clearIdentity()}catch(e){}}}catch(e){}
  try{render()}catch(e){}},
 /* — the mirror: Clerk session → device stores — */
 _pendingMem:null,
 _stageProfile(p){this._pendingMem=p||null;try{if(p)sessionStorage.setItem(PENDING_PROFILE_SS_KEY,JSON.stringify(p));else sessionStorage.removeItem(PENDING_PROFILE_SS_KEY)}catch(e){}},
 _pendingProfile(){if(this._pendingMem)return this._pendingMem;try{let raw=sessionStorage.getItem(PENDING_PROFILE_SS_KEY);if(raw){let p=JSON.parse(raw);if(p&&typeof p==='object'){this._pendingMem=p;return p}}}catch(e){}return{}},
 _clearPendingProfile(){this._pendingMem=null;try{sessionStorage.removeItem(PENDING_PROFILE_SS_KEY)}catch(e){}try{localStorage.removeItem(PENDING_PROFILE_KEY)}catch(e){}},
 _deriveUsername(user,email,pending){let self=this;let taken=function(name){let r=getAccounts().find(function(x){return low(x.username)===low(name)});return !!r&&r.clerkId!==user.id};
  let cand=String((pending&&pending.username)||user.username||'').trim();
  if(!cand){let base=email?String(email).split('@')[0]:String((user.firstName||'')+(user.lastName||''));cand=base.toLowerCase().replace(/[^a-z0-9._]+/g,'.').replace(/^\.+|\.+$/g,'');if(cand&&!/^[a-z]/.test(cand))cand='art.'+cand;if(!cand)cand='paired.artist'}
  if(cand.length>20)cand=cand.slice(0,20);
  let name=cand,n=2;while(taken(name)){let suf=String(n++);name=cand.slice(0,20-suf.length)+suf}
  return name},
 _syncSession(){let C=this._clerk;if(!C)return null;let user=C.user||null;this._clerkUser=user;
  if(!user){try{let su=get(STORE.signup,null);if(su&&su.clerkId){localStorage.removeItem(STORE.signup);try{StudioDB.clearIdentity()}catch(e){}}}catch(e){}try{window.__pairedMe=null;window.__pairedFounding=null}catch(e){}return null}
  let email='';try{email=(user.primaryEmailAddress&&user.primaryEmailAddress.emailAddress)||(user.emailAddresses&&user.emailAddresses[0]&&user.emailAddresses[0].emailAddress)||''}catch(e){}
  let pending=this._pendingProfile();
  let rec=getAccounts().find(function(x){return x.clerkId===user.id});
  /* v87 (Edit 3): NO continuity adoption. A pre-v87 device record that
     merely shares this email is NOT this account: it is never adopted,
     never re-keyed, never merged. The Clerk account gets its own
     record; the legacy record stays anonymous device data. */
  let username=rec?rec.username:this._deriveUsername(user,email,pending);
  let metaRole=user.unsafeMetadata&&user.unsafeMetadata.role;
  let role=(metaRole==='artist'||metaRole==='collector')?metaRole:((rec&&rec.role)||pending.role||null);
  if(role!=='artist'&&role!=='collector')role=null;
  let newRec={username:username,email:email||(rec&&rec.email)||'',pronouns:(rec&&rec.pronouns)||pending.pronouns||'',ageBand:(rec&&rec.ageBand)||pending.ageBand||bandFromLegacy(rec)||bandFromLegacy(pending),bio:(rec&&rec.bio)||'',avatar:(rec&&rec.avatar)||null,role:role,clerkId:user.id};
  upsertAccount(newRec);activateAccount(newRec);
  let bound=null;try{bound=StudioDB.bindIdentity({clerkUserId:user.id,role:role,displayName:username})}catch(e){}
  try{if(pending&&(pending.username||pending.role||pending.dob||pending.ageBand))this._clearPendingProfile()}catch(e){}
  try{pairedRefreshMe()}catch(e){}
  return{user:user,rec:newRec,identity:bound}},
 /* — Clerk flows (called by the form handlers) — */
 _err(e){let m=e&&e.errors&&e.errors[0]&&(e.errors[0].longMessage||e.errors[0].message);return m||(e&&e.message)||'Something interrupted that — try again.'},
 signUpStart(email,password){let self=this;return this.ready().then(function(){let C=self._clerk;return C.client.signUp.create({emailAddress:email,password:password}).then(function(){return C.client.signUp.prepareEmailAddressVerification({strategy:'email_code'})})}).catch(function(e){throw new Error(self._err(e))})},
 signUpVerify(code,profile){let self=this;return this.ready().then(function(){let C=self._clerk;return C.client.signUp.attemptEmailAddressVerification({code:code}).then(function(res){if(!res||res.status!=='complete'){let miss=res?[].concat(res.missingFields||[],res.unverifiedFields||[]).join(', '):'';throw new Error('Sign-up paused at status "'+(res?res.status:'no response')+'"'+(miss?' — still needed: '+miss:'')+'. If a verification challenge appeared above, complete it and try once more.')}return C.setActive({session:res.createdSessionId}).then(function(){
   /* role PREFERENCE + the Paired username ride on unsafeMetadata —
      the client-writable store. v87 (Edit 4): the preference only;
      the authoritative role is the engine's /v1/me answer. */
   let u=C.user;let done=function(){self._syncSession();try{render()}catch(e){}};if(u&&typeof u.update==='function'){let meta=Object.assign({},u.unsafeMetadata||{},{role:profile.role,pairedUsername:profile.username});return u.update({unsafeMetadata:meta}).then(done,done)}done()})})}).catch(function(e){throw new Error(self._err(e))})},
 signInStart(email,password){let self=this;return this.ready().then(function(){let C=self._clerk;return C.client.signIn.create({identifier:email,password:password}).then(function(res){if(res&&res.status==='complete')return C.setActive({session:res.createdSessionId}).then(function(){self._syncSession();try{render()}catch(e){};return{done:true}});
   /* v80 (v79 fold): a second factor is a step, not a dead end. When
      Clerk asks for one and an email-code factor is on offer, prepare
      it (Clerk sends the code) and hand the flow back to the login
      page, which renders the code-entry step; signInSecondFactor
      finishes it. Any other status keeps the graceful refusal. */
   if(res&&res.status==='needs_second_factor'){let facs=[].concat(res.supportedSecondFactors||[]);let em=facs.find(function(f){return f&&f.strategy==='email_code'});if(em)return C.client.signIn.prepareSecondFactor({strategy:'email_code'}).then(function(){return{needsSecondFactor:true}})}
   throw new Error('This sign-in needs another step ('+((res&&res.status)||'unknown')+') that this door cannot finish yet — try the Google door, or reach us through the Sell page and we will walk you in.')})}).catch(function(e){throw new Error(self._err(e))})},
 signInSecondFactor(code){let self=this;return this.ready().then(function(){let C=self._clerk;return C.client.signIn.attemptSecondFactor({strategy:'email_code',code:String(code||'').trim()}).then(function(res){if(res&&res.status==='complete')return C.setActive({session:res.createdSessionId}).then(function(){self._syncSession();try{render()}catch(e){};return{done:true}});throw new Error('That code did not finish the sign-in (status "'+((res&&res.status)||'unknown')+'") — request a fresh code and try once more.')})}).catch(function(e){throw new Error(self._err(e))})},
 signInResendSecondFactor(){let self=this;return this.ready().then(function(){let C=self._clerk;return C.client.signIn.prepareSecondFactor({strategy:'email_code'})}).catch(function(e){throw new Error(self._err(e))})},
 oauth(mode){let self=this;return this.ready().then(function(){let C=self._clerk;let base='';try{base=location.origin+location.pathname}catch(e){}
   let dest=mode==='signup'?self.homeFor(state.signupRole||'artist'):'/studio';
   let flow=mode==='signup'?C.client.signUp:C.client.signIn;
   return flow.authenticateWithRedirect({strategy:'oauth_google',redirectUrl:base,redirectUrlComplete:base+'#'+dest})}).catch(function(e){throw new Error(self._err(e))})},
 signOut(){let self=this;let clear=function(){try{localStorage.removeItem(STORE.signup)}catch(e){}try{StudioDB.clearIdentity()}catch(e){}self._clerkUser=null};
  if(this._clerk&&this._mode==='ready'&&typeof this._clerk.signOut==='function'){let p;try{p=this._clerk.signOut()}catch(e){p=null}return Promise.resolve(p).then(function(){clear();self._syncSession()},function(){clear()})}
  clear();return Promise.resolve()}
};
/* ═══ PAIRED ENGINE — the production API client (v77) ═══
   The engine is the server of record for accounts, membership and the
   founding cohort. This client is a read-through layer only: every call
   is best-effort, every failure resolves to null, and every surface
   falls back to the device stores exactly as before — the engine can
   confirm or correct, never block. Responses cache on window.__pairedMe
   and window.__pairedFounding; renderers read the caches synchronously
   and re-render when a fetch lands a change. */
const PAIRED_API='https://paired-engine-api.onrender.com';
let _pairedMeFlight=null,_pairedMeAt=0,_pairedFoundingFlight=null;
function pairedSignedIn(){try{let C=(typeof window!=='undefined'&&window.Clerk)||null;return !!(C&&C.session&&C.user)}catch(e){return false}}
async function pairedApi(path,opts){
 opts=opts||{};
 if(typeof fetch!=='function')return null;
 /* M7-D4: GETs are reads — when the engine is cold (first load after it
    sleeps), a failed attempt retries with backoff instead of surfacing
    a dead surface. Writes are NEVER auto-retried: a retried POST could
    double-apply, so they keep the single-attempt contract. A retry runs
    only when an attempt fails outright (the null path below); an HTTP
    answer, even an error status, is an answer and returns at once. */
 let isGet=!opts.method||String(opts.method).toUpperCase()==='GET';
 let delays=[2000,5000,10000];
 for(let attempt=0;;attempt++){
  try{
   let headers={};
   /* M7-D1: the JSON content type is claimed only when a body is
      actually sent — the engine rightly rejects an empty body riding
      under a JSON content type, which broke every bodyless action. */
   if(opts.body!=null)headers['Content-Type']='application/json';
   try{let C=(typeof window!=='undefined'&&window.Clerk)||null;
    if(C&&C.session&&typeof C.session.getToken==='function'){let tok=await C.session.getToken();if(tok)headers['Authorization']='Bearer '+tok}
   }catch(e){}
   let ctl=(typeof AbortController!=='undefined')?new AbortController():null;
   let timer=ctl?setTimeout(function(){try{ctl.abort()}catch(e){}},opts.timeoutMs||5000):null;
   let res=await fetch(PAIRED_API+path,{method:opts.method||'GET',headers:headers,body:opts.body!=null?JSON.stringify(opts.body):undefined,signal:ctl?ctl.signal:undefined});
   if(timer)clearTimeout(timer);
   let data=null;try{data=await res.json()}catch(e){}
   return{status:res.status,ok:res.ok,data:data};
  }catch(e){
   if(!isGet||attempt>=delays.length)return null;
   await new Promise(function(resolve){setTimeout(resolve,delays[attempt])});
  }
 }
}
function pairedRefreshMe(force){
 if(!pairedSignedIn())return;
 if(_pairedMeFlight)return;
 if(!force&&Date.now()-_pairedMeAt<15000)return;
 _pairedMeFlight=pairedApi('/v1/me').then(function(r){
  _pairedMeFlight=null;_pairedMeAt=Date.now();
  try{srvMarkDown('me',!(r&&r.ok))}catch(e){}
  if(r&&r.ok&&r.data&&typeof r.data==='object'){
   let changed=JSON.stringify(window.__pairedMe||null)!==JSON.stringify(r.data);
   window.__pairedMe=r.data;
   if(changed){try{render()}catch(e){}}
  }
 });
}
function pairedFoundingNorm(d){
 if(!d||typeof d!=='object')return null;
 let st=d.status||d.state||(d.application&&d.application.status)||null;
 st=st?String(st).toLowerCase():null;
 if(['none','pending','approved','rejected'].indexOf(st)<0)st=null;
 let seats=null;let cands=[d.seatsClaimed,d.seats_claimed,d.claimedSeats,d.claimed,(d.cohort&&d.cohort.claimed),(d.seats&&d.seats.claimed)];
 for(let i=0;i<cands.length;i++){if(typeof cands[i]==='number'&&isFinite(cands[i])){seats=cands[i];break}}
 if(st===null&&seats===null)return null;
 return{status:st,seatsClaimed:seats};
}
function pairedRefreshFounding(){
 if(!pairedSignedIn())return;
 if(_pairedFoundingFlight)return;
 _pairedFoundingFlight=pairedApi('/v1/founding/status').then(function(r){
  _pairedFoundingFlight=null;
  try{srvMarkDown('founding',!(r&&r.ok))}catch(e){}
  if(r&&r.ok){let norm=pairedFoundingNorm(r.data);
   if(norm){let changed=JSON.stringify(window.__pairedFounding||null)!==JSON.stringify(norm);window.__pairedFounding=norm;
    if(changed){try{if((location.hash||'').indexOf('#/founding100')===0)render()}catch(e){}}}}
 });
}
/* ═══ v97 (C-26, verdict REVIEW-VERDICT-V97-2026-12-09): retire the local
   founding draft once the ENGINE holds the application. The v96 defect:
   submitFoundingApplication always writes a local draft + a persistent
   "PAIRED has not received it" alert, and no success path ever retired
   either — so the stale note outlived the engine record on
   #/founding100 and #/account. Retirement is engine-confirmed only,
   idempotent, and scoped to the matching draft: unrelated drafts and
   their alerts are never touched, and a draft with NO engine record
   keeps its honest private-draft wording verbatim. */
function pairedVerifiedEmail(){
 /* The account's verified email from the authoritative identity source:
    the live Clerk user's primary email — the same extraction
    _syncSession performs. currentUser() has already bound that Clerk
    user to the device mirror by id, so this is a verified identity
    relationship, never a typed string that happens to match. */
 try{
  if(!PairedAuth.currentUser())return '';
  let u=PairedAuth._clerkUser||null;if(!u)return '';
  let email=(u.primaryEmailAddress&&u.primaryEmailAddress.emailAddress)||(u.emailAddresses&&u.emailAddresses[0]&&u.emailAddresses[0].emailAddress)||'';
  return low(String(email||'').trim());
 }catch(e){return ''}
}
function retireFoundingDraft(matchEmail,matchName){
 let em=low(String(matchEmail||'').trim()),nm=matchName?foundingNorm(matchName):'';
 if(!em&&!nm)return false;
 let apps=foundingApps(),retired=[];
 let kept=apps.filter(function(a){let hit=(em&&low(a.email)===em)||(nm&&foundingNorm(a.name)===nm);if(hit)retired.push(a);return !hit});
 if(!retired.length)return false;
 set(STORE.founding,kept);
 let alerts=getAlerts();
 let keptAlerts=alerts.filter(function(al){
  if(!al||al.type!=='founding')return true;
  let t=String(al.text||'');
  if(t.indexOf('private draft saved')<0)return true;
  return !retired.some(function(a){return t.indexOf('private draft saved — '+a.name+' · ')>=0});
 });
 if(keptAlerts.length!==alerts.length)set(STORE.alerts,keptAlerts);
 return true;
}
function reconcileFoundingDrafts(applications){
 /* K2: ALL five verdict conditions — (1) an authenticated account;
    (2) its verified email from the authoritative identity source;
    (3) a founding application returned by the engine for that account;
    (4) a local draft whose normalized email matches that verified
    email; (5) a successful engine response (this runs only inside
    pairedRefreshIntake's ok branch). No dependence on the in-memory
    __pairedFoundingSubmitted signal: the engine record is the source
    of truth across sessions and devices. */
 if(!Array.isArray(applications))return false;
 let has=false;for(let i=0;i<applications.length;i++){if(applications[i]&&applications[i].type==='founding'){has=true;break}}
 if(!has)return false;
 let ve=pairedVerifiedEmail();
 if(!ve)return false;
 let mine=foundingApps().find(function(a){return low(a.email)===ve});
 if(!mine)return false;
 return retireFoundingDraft(ve,mine.name);
}
function pairedFoundingApply(app){
 if(!pairedSignedIn())return;
 pairedApi('/v1/founding/apply',{method:'POST',body:{note:(app&&app.why)||''}}).then(function(r){
  /* A created application and a 409 (already applied) are both success:
     the engine holds the application either way. Refresh the founding
     status so the counter and the application state correct themselves. */
  if(r&&(r.ok||r.status===409)){try{window.__pairedFoundingSubmitted=true}catch(e){}
   /* v97 (C-26, K1): engine confirmation retires the matching local
      draft and its draft-saved alert. A 409 is a confirmation that an
      application already exists, not a failed application outcome.
      Retirement fires ONLY on this confirmation (or the K2 intake
      reconcile) — never on a click, a pending request, a network
      timeout, a failed submission, or a local validation result. */
   try{retireFoundingDraft(app&&app.email,app&&app.name)}catch(e){}
   pairedRefreshFounding();try{pairedRefreshIntake(true)}catch(e){}}
 });
}

/* ── V91 INTAKE (ChatGPT verdict REVIEW-VERDICT-V91-2026-11-26) ─────────
   The doors, the brief builder and the proposal builder now submit to
   the engine's unified intake layer. A confirmation renders ONLY from
   the server's committed submission — reference, received timestamp
   with timezone, and the verdict's customer status labels. */
const INTAKE_STATUS_LABELS={RECEIVED:'Received by PAIRED',UNDER_REVIEW:'Under review',ACTION_REQUIRED:'Your response is needed',APPROVED:'Approved',DECLINED:'Not approved',VISIBLE:'Published on the Commission Board',PROPOSALS_RECEIVED:'Artist proposals received',IN_DISCUSSION:'In discussion',ACCEPTED:'Proposal accepted',IN_PROGRESS:'Work in progress',DELIVERED:'Marked delivered',CLOSED:'Closed'};
const INTAKE_PROPOSAL_LABELS={RECEIVED:'Received',SHARED_WITH_BUYER:'Shared with buyer',ACCEPTED:'Accepted',DECLINED:'Not selected',WITHDRAWN:'Withdrawn'};
function intakeLabel(type,status){if(type==='proposal')return INTAKE_PROPOSAL_LABELS[status]||'Received';return INTAKE_STATUS_LABELS[status]||status}
function intakeWhen(iso){try{return new Date(iso).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short',timeZoneName:'short'})}catch(e){return String(iso||'')}}
function intakeConfirmation(kind,sub){
 if(!sub||!sub.reference)return '';
 let ref='Submission reference: '+sub.reference,when='Received: '+intakeWhen(sub.receivedAt),status='Current status: '+intakeLabel(sub.type,sub.status);
 let head='',lines=[];
 if(kind==='artist'){head='ARTIST APPLICATION RECEIVED';lines=['Your application has been successfully received by PAIRED.','Our team can now review your submission. You can return to your account to check its status.','PAIRED will contact you at the email address provided if additional information is needed or when a decision has been made.','Submitting an application does not guarantee acceptance, membership, a seller account, or a founding seat.',ref,when,status,'You can view the current status of this application in your PAIRED account.']}
 else if(kind==='collector'){head='COLLECTOR SUBMISSION RECEIVED';lines=['Your information has been successfully received by PAIRED.','Your submission is recorded. You can use your submission reference and email address to check its status.','PAIRED may contact you at the email address provided about the type of art, collaboration, or collecting opportunity you described.',ref,when,status];if(pairedSignedIn())lines.push('You can view the current status of this submission in your PAIRED account.');else lines.push('Save your submission reference and use the email address you submitted with if you need to check the status of this submission.','To check your status, use the TRACK A SUBMISSION panel on the Commission Board and enter your reference and the email address you submitted with.')}
 else if(kind==='collaboration'){head='COLLABORATION PROPOSAL RECEIVED';lines=['Your collaboration proposal has been successfully received by PAIRED.','Our team can now review the information and determine the appropriate next steps.','PAIRED will contact you at the email address provided if additional information is needed or when a decision has been made.','Submitting a proposal does not create a partnership, booking, commission, or other business commitment.',ref,when,status,'You can view the current status of this proposal in your PAIRED account.']}
 else if(kind==='brief'){head='YOUR COMMISSION BRIEF HAS BEEN RECEIVED';lines=['Your commission brief has been received by PAIRED. It is not yet assigned to an artist.','PAIRED has recorded your brief under the submission reference below.',ref,when,status,'You can view the current status of this brief in your PAIRED account.']}
 else if(kind==='proposal'){head='YOUR ARTIST PROPOSAL HAS BEEN RECEIVED';lines=['Your proposal has been received and attached to the commission brief. It has not yet been accepted by the buyer.','Submitting a proposal does not guarantee that it will be selected.',ref,when,status,'You can view the current status of this proposal in your PAIRED account.']}
 return '<span class="intake-receipt" style="display:block;text-align:left"><b>'+head+'</b><br>'+lines.map(function(l){return safe(l)}).join('<br>')+'</span>';
}
function intakeIdemKey(scope){try{let a=new Uint8Array(12);crypto.getRandomValues(a);return scope+'-'+Array.from(a).map(function(x){return x.toString(16).padStart(2,'0')}).join('')}catch(e){return scope+'-'+Date.now()+'-'+Math.random().toString(36).slice(2)}}
function doorIdemKey(f,scope){try{if(!f.dataset)return intakeIdemKey(scope);if(!f.dataset.intakeKey)f.dataset.intakeKey=intakeIdemKey(scope);return f.dataset.intakeKey}catch(e){return intakeIdemKey(scope)}}
let _pairedIntakeFlight=null,_pairedIntakeAt=0;
function pairedRefreshIntake(force){
 if(!pairedSignedIn())return;
 if(_pairedIntakeFlight)return;
 if(!force&&Date.now()-_pairedIntakeAt<15000)return;
 _pairedIntakeFlight=Promise.all([pairedApi('/v1/me/applications'),pairedApi('/v1/me/commission-briefs')]).then(function(rs){
  _pairedIntakeFlight=null;_pairedIntakeAt=Date.now();
  let a=rs[0],b=rs[1];
  if(a&&a.ok&&b&&b.ok){let next={applications:(a.data&&a.data.applications)||[],briefs:(b.data&&b.data.briefs)||[]};
   let changed=JSON.stringify(window.__pairedIntake||null)!==JSON.stringify(next);window.__pairedIntake=next;
   /* v97 (C-26, K2): with the engine's answer in hand, reconcile local
      founding drafts against it — a draft the engine record disproves
      is retired here. This covers the paths K1 cannot: drafts saved
      while SIGNED OUT (pairedFoundingApply early-returns signed-out)
      that reach the engine later via the door flow, and any apply-call
      failure the intake record later disproves. */
   let retired=false;try{retired=reconcileFoundingDrafts(next.applications)}catch(e){}
   if(changed||retired){try{let _h=location.hash||'';if(_h.indexOf('#/account')===0||_h.indexOf('#/founding100')===0)render()}catch(e){}}}
 });
}
function intakeLookupPanel(){
 return '<div class="panel" style="margin-top:16px"><h3>TRACK A SUBMISSION</h3><p class="sub" style="margin:8px 0 12px">Submitted as a guest? Enter your submission reference and the email address you submitted with.</p><form id="intakeLookupForm" class="form-grid"><div class="form-group"><label for="ilRef">SUBMISSION REFERENCE</label><input id="ilRef" class="field" name="reference" placeholder="PAIRED-…" required maxlength="40"></div><div class="form-group"><label for="ilEmail">EMAIL ADDRESS</label><input id="ilEmail" class="field" name="email" type="email" placeholder="you@example.com" required maxlength="120"></div><div class="full"><button class="primary" type="submit">Check status</button><p id="intakeLookupMsg" style="margin-top:10px;line-height:1.6" role="alert"></p></div></form></div>';
}
/* C-23 (v93 verdict): ONE closure outcome for a closed brief, rendered
   identically on the Studio MY BRIEFS card and the account MY
   COMMISSION BRIEFS panel, driven by the canonical brief's own closure
   record (closed_by / closed_at, engine migration 0010). */
function briefClosureHtml(closedBy,closedAt){
 let when='';try{if(closedAt)when=new Date(closedAt).toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'})}catch(e){}
 let line;
 if(closedBy==='buyer')line='You closed this commission brief. New artist proposals are no longer being accepted.';
 else if(closedBy==='desk'&&when)line='PAIRED closed this brief on '+when+'. New artist proposals are no longer being accepted.';
 else line='New artist proposals are no longer being accepted.';
 return '<p class="track-line" style="margin-top:6px"><b>CLOSED</b><br>Your commission brief is closed.<br>'+line+'</p>';
}
function intakePanelsHtml(){
 let d=(typeof window!=='undefined'&&window.__pairedIntake)||null;
 let typeName=function(t){return t==='founding'?'Founding artist application':t==='collector'?'Collector submission':t==='collaboration'?'Collaboration proposal':'Artist application'};
 let row=function(s,title,extra){return '<div style="padding:10px 0;border-top:1px solid #2c2c35"><b>'+safe(title||typeName(s.type))+'</b> · <span class="gold">'+safe(s.reference||'—')+'</span><br><span class="fine">Received '+safe(intakeWhen(s.receivedAt))+' · Status: '+safe(intakeLabel(s.type,s.status))+'</span>'+(s.status==='ACTION_REQUIRED'&&s.actionNote?'<p class="gold" style="margin-top:6px">Action needed: '+safe(s.actionNote)+'</p>':'')+(extra||'')+'</div>'};
 let apps=d?(d.applications.length?d.applications.map(function(s){return row(s)}).join(''):'<p class="sub" style="margin-top:8px">No applications yet. When you submit through a PAIRED door, your reference and status will live here.</p>'):'<p class="sub" style="margin-top:8px">Loading your submissions from PAIRED…</p>';
 let briefs=d?(d.briefs.length?d.briefs.map(function(s){return row(s,s.title||'Commission brief',s.briefStatus==='canceled'?briefClosureHtml(s.briefClosedBy,s.briefClosedAt):'')}).join(''):'<p class="sub" style="margin-top:8px">No commission briefs yet. Briefs you submit on the Commission Board will be tracked here by reference.</p>'):'<p class="sub" style="margin-top:8px">Loading your briefs from PAIRED…</p>';
 return '<div class="panel" id="acct-intake-apps" style="margin-bottom:16px"><h3>MY APPLICATIONS</h3>'+apps+'</div><div class="panel" id="acct-intake-briefs" style="margin-bottom:16px"><h3>MY COMMISSION BRIEFS</h3>'+briefs+'</div>';
}


/* C-22 (v93 verdict): the door pick is a landing preference, never a
   role change — its toast states the ENGINE role as it stands and
   points at the workspace the role actually renders. The
   collector-with-a-seller-record wording is the verdict's, verbatim. */
function doorPickToast(nr){
 let role=null;try{role=PairedAuth.engineRole()}catch(e){}
 let sellerRec=false;try{sellerRec=!!(typeof window!=='undefined'&&window.__pairedStudioSeller)}catch(e){}
 if(!role)return nr==='artist'?'You are an artist here — your Studio is home ✦':'You are a collector here — your collection is home ✦';
 if(nr==='artist'&&role==='collector'&&sellerRec)return 'Artist view selected. Your PAIRED account role remains COLLECTOR. Your seller workspace is available under SELL — YOUR STUDIO.';
 if(nr==='artist'&&role==='collector')return 'Artist view selected. Your PAIRED account role remains COLLECTOR.';
 if(nr==='artist')return 'Artist view selected — your Studio is home ✦';
 if(nr==='collector'&&role==='artist'&&sellerRec)return 'Collector view selected. Your PAIRED account role remains ARTIST. Your seller workspace is available under SELL — YOUR STUDIO.';
 if(nr==='collector'&&role==='artist')return 'Collector view selected. Your PAIRED account role remains ARTIST.';
 return 'You are a collector here — your collection is home ✦';
}
/* C-21 (v93 verdict): the founding door's feedback contract. Every
   terminal state renders an explanation; the form NEVER clears on a
   non-success outcome; ONE idempotency key is kept per submission
   series and preserved across retries, so a retry after an ambiguous
   timeout resolves against the same submission instead of creating a
   second one. (The engine dedupes a founding application per account:
   a retry that finds the first attempt committed lands on the 409
   panel below, which shows the existing record's reference + status.
   Outcome panels are written to the LIVE msg element, re-read after
   the await — a mid-flight re-render can replace the form, and the
   visitor's entries are restored into it from _doorArtistVals.) */
let _doorArtistKey=null,_doorArtistVals=null;
function doorArtistMsgEl(){return document.getElementById('doorArtistMsg')}
function doorArtistRestore(vals){
 let f=document.getElementById('doorArtistForm');if(!f||!vals)return;
 ['name','email','category','commissions','work','why'].forEach(function(k){let el=f.elements[k];if(el&&vals[k]!=null&&!el.value)el.value=vals[k]});
}
function intakeDupPanel(existing){
 let ref=existing&&existing.reference?existing.reference:'—';
 let st=existing?(existing.statusLabel||intakeLabel(existing.type,existing.status)||existing.status||'—'):'—';
 return '<span style="display:block;text-align:left"><b>APPLICATION ALREADY ON FILE</b><br>'
  +'PAIRED already has an application on file for your account. No second application was created.<br>'
  +'Your existing application:<br>'
  +'Reference: '+safe(ref)+'<br>'
  +'Status: '+safe(st)+'<br>'
  +'You can view your application and its latest status under MY APPLICATIONS.<br>'
  +'<a class="mini-btn" href="#/account" style="text-decoration:none;display:inline-block;margin-top:8px">VIEW MY APPLICATIONS →</a></span>';
}
function intakeFailPanel(){
 return '<span style="display:block;text-align:left"><b>WE COULDN\'T SUBMIT YOUR APPLICATION</b><br>'
  +'Your application was not confirmed as received by PAIRED. Your entries have been preserved so you can retry.<br>'
  +'Please check your connection and retry. If the problem continues, contact PAIRED support.<br>'
  +'<button class="mini-btn" type="button" id="doorRetryBtn" data-door-retry="1" style="margin-top:8px">RETRY SUBMISSION</button></span>';
}
function submitDoorArtistReal(vals){
 let msg=doorArtistMsgEl();
 let name=String(vals.name||'').trim(),work=String(vals.work||'').trim();
 if(name.length<2||work.length<3){if(msg){msg.textContent='Tell us your artist name and show us your work — PAIRED reviews people, not blanks.';msg.style.color='#FF8FA3'}return}
 _doorArtistVals=vals;
 if(!_doorArtistKey)_doorArtistKey=intakeIdemKey('founding-door');
 if(msg){msg.textContent='Sending your application to PAIRED…';msg.style.color=''}
 let note=['Founding artist application','Name: '+name,'Category: '+(vals.category||''),'Commissions: '+(vals.commissions||''),'Work: '+work,'Why PAIRED: '+(vals.why||'')].join('\n');
 pairedApi('/v1/founding/apply',{method:'POST',timeoutMs:20000,body:{note:note,idempotencyKey:_doorArtistKey}}).then(async function(r){
  let live=doorArtistMsgEl()||msg;
  if(r&&r.ok&&r.data&&r.data.submission){_doorArtistKey=null;_doorArtistVals=null;if(live){live.style.color='';live.innerHTML=intakeConfirmation('artist',r.data.submission)}toast('Application received — reference '+r.data.submission.reference);try{window.__pairedFoundingSubmitted=true}catch(e){}pairedRefreshFounding();pairedRefreshIntake(true);return}
  if(r&&r.status===409){_doorArtistKey=null;
   let existing=null;
   try{let m=await pairedApi('/v1/me/applications');if(m&&m.ok&&m.data&&m.data.applications)existing=m.data.applications.find(function(a){return a.type==='founding'})||null}catch(e){}
   live=doorArtistMsgEl()||live;
   if(live){live.style.color='';live.innerHTML=intakeDupPanel(existing)}
   doorArtistRestore(vals);return}
  if(r&&r.status>=400&&r.status<500){let em=(r.data&&r.data.error&&r.data.error.message)||'';
   if(live){live.style.color='#FF8FA3';live.textContent='PAIRED could not accept that application yet'+(em?' — '+em:'')+'. Check your entries above and submit again — nothing was recorded.'}
   doorArtistRestore(vals);return}
  if(live){live.style.color='';live.innerHTML=intakeFailPanel()}
  doorArtistRestore(vals);
 }).catch(function(){
  let live=doorArtistMsgEl()||msg;
  if(live){live.style.color='';live.innerHTML=intakeFailPanel()}
  doorArtistRestore(vals);
 });
}
function submitDoorCollectorReal(f,vals){
 let msg=document.getElementById('doorBuyerMsg');
 if(msg){msg.textContent='Sending to PAIRED…';msg.style.color=''}
 pairedApi('/v1/applications/collectors',{method:'POST',timeoutMs:20000,body:{name:String(vals.name||'').trim(),email:String(vals.email||'').trim(),interest:String(vals.interest||''),idempotencyKey:doorIdemKey(f,'collector')}}).then(function(r){
  if(r&&r.ok&&r.data&&r.data.submission){try{delete f.dataset.intakeKey}catch(e){} if(msg){msg.style.color='';msg.innerHTML=intakeConfirmation('collector',r.data.submission)}toast('Submission received — reference '+r.data.submission.reference);pairedRefreshIntake(true);return}
  if(msg){msg.textContent='PAIRED could not record that just now — nothing was sent. Your entries are still here; try again, or save a private draft instead.';msg.style.color='#FF8FA3'}
 });
}
function submitDoorCollabReal(f,vals){
 let msg=document.getElementById('doorCollabMsg');
 if(msg){msg.textContent='Sending your proposal to PAIRED…';msg.style.color=''}
 pairedApi('/v1/applications/collaborations',{method:'POST',timeoutMs:20000,body:{name:String(vals.name||'').trim(),craft:String(vals.craft||''),pairWith:String(vals.pair||''),idempotencyKey:doorIdemKey(f,'collaboration')}}).then(function(r){
  if(r&&r.ok&&r.data&&r.data.submission){try{delete f.dataset.intakeKey}catch(e){} if(msg){msg.style.color='';msg.innerHTML=intakeConfirmation('collaboration',r.data.submission)}toast('Proposal received — reference '+r.data.submission.reference);pairedRefreshIntake(true);return}
  if(msg){msg.textContent='PAIRED could not record that just now — nothing was sent. Your entries are still here; try again, or save a private draft instead.';msg.style.color='#FF8FA3'}
 });
}

function pairedServerTier(){
 try{let m=(typeof window!=='undefined'&&window.__pairedMe&&window.__pairedMe.membership)||null;
  if(!m||!m.tier)return null;
  let st=String(m.status||'').toLowerCase();
  if(st==='cancelled'||st==='canceled'||st==='inactive'||st==='none')return null;
  let want=String(m.tier).toLowerCase();
  for(let k in TIER_FEES){if(k.toLowerCase()===want)return k}
  return null;
 }catch(e){return null}
}
function foundingDisplayState(){
 /* v96 (C-25, verdict REVIEW-VERDICT-V96-2026-12-06): ONE display status
    for the founding application, derived from the SAME intake record
    the account page renders (the founding entry of GET
    /v1/me/applications, cached on window.__pairedIntake). The
    /v1/founding/status cache is demoted to seats-count duty only
    (foundingSeatsClaimed) and survives here solely as the
    pre-intake fallback, so pre-submission and engine-dark states keep
    their honest wording. The badge map is the verdict's, verbatim. */
 try{if(pairedSignedIn()&&srvIsDown('founding'))return{engine:true,status:null,badge:'● ENGINE UNAVAILABLE — YOUR APPLICATION RECORD IS SAFE ON THE SERVER; IT SHOWS HERE AGAIN WHEN THE ENGINE RESPONDS',heading:null,record:null}}catch(e){}
 let fApp=null;
 try{let d=(typeof window!=='undefined'&&window.__pairedIntake)||null;if(d&&d.applications)fApp=d.applications.find(function(a){return a.type==='founding'})||null}catch(e){}
 if(fApp){
  let st=fApp.status;
  let map={
   RECEIVED:{badge:'APPLICATION RECEIVED — CONFIRMED BY THE PAIRED ENGINE',heading:'YOUR APPLICATION IS IN.'},
   UNDER_REVIEW:{badge:'APPLICATION RECEIVED — UNDER REVIEW · CONFIRMED BY THE PAIRED ENGINE',heading:'YOUR APPLICATION IS IN — UNDER REVIEW.'},
   ACTION_REQUIRED:{badge:'ACTION NEEDED — CHECK YOUR ACCOUNT FOR THE NEXT STEP',heading:'YOUR APPLICATION NEEDS YOUR RESPONSE.'},
   APPROVED:{badge:'APPLICATION APPROVED — FOUNDING SEAT CONFIRMED BY THE PAIRED ENGINE',heading:'YOUR FOUNDING SEAT IS CONFIRMED.'},
   DECLINED:{badge:'APPLICATION REVIEWED — NOT SELECTED FOR THIS COHORT',heading:'YOUR APPLICATION WAS REVIEWED.'},
   CLOSED:{badge:'APPLICATION CLOSED — CONFIRMED BY THE PAIRED ENGINE',heading:'YOUR APPLICATION IS CLOSED.'}};
  if(map[st])return{engine:true,status:st,badge:map[st].badge,heading:map[st].heading,record:fApp};
  return{engine:true,status:st,badge:'APPLICATION ON THE ENGINE RECORD — STATUS: '+intakeLabel(fApp.type,fApp.status),heading:'YOUR APPLICATION — ON THE ENGINE RECORD.',record:fApp};
 }
 try{let f=(typeof window!=='undefined'&&window.__pairedFounding)||null;
  if(f&&f.status==='pending')return{engine:true,status:'UNDER_REVIEW',badge:'APPLICATION RECEIVED — UNDER REVIEW · CONFIRMED BY THE PAIRED ENGINE',heading:'YOUR APPLICATION IS IN — UNDER REVIEW.',record:null};
  if(f&&f.status==='approved')return{engine:true,status:'APPROVED',badge:'APPLICATION APPROVED — FOUNDING SEAT CONFIRMED BY THE PAIRED ENGINE',heading:'YOUR FOUNDING SEAT IS CONFIRMED.',record:null};
  if(f&&f.status==='rejected')return{engine:true,status:'DECLINED',badge:'APPLICATION REVIEWED — NOT SELECTED FOR THIS COHORT',heading:'YOUR APPLICATION WAS REVIEWED.',record:null};
 }catch(e){}
 try{if(window.__pairedFoundingSubmitted)return{engine:false,status:null,badge:'APPLICATION RECEIVED — UNDER REVIEW BY THE PAIRED TEAM',heading:null,record:null}}catch(e){}
 return{engine:false,status:null,badge:'PRIVATE DRAFT — SAVED ON THIS DEVICE ONLY · NOT SENT TO PAIRED',heading:null,record:null};
}
function foundingBadgeText(){return foundingDisplayState().badge}
/* Earnings derive from completed activity only: simulated orders recorded at
   demo checkout + proposals carried to COMPLETE. Gross, platform fee,
   processing, refunds, net and payout status are separate lines, always. */
function payoutText(o){let p=(o&&o.payout)||'';if(!p||/SIMULATED|ENGINE LAUNCH/.test(p))return 'NOT YET ACTIVE — ARTIST PAYOUTS ARE NOT YET AVAILABLE';if(/PAYOUT FOLLOWS THE ACCOUNT SCHEDULE/.test(p))return 'PAID VIA STRIPE — ARTIST PAYOUTS ARE NOT YET ACTIVE';return p}
function studioEarnings(names){
 let rows=[];let gross=0,fee=0,proc=0,ref=0;
 StudioDB.salesOf(names).filter(function(o){return o.source!=='stripe-intake'}).forEach(function(o){gross+=o.gross;fee+=o.fee;proc+=o.processing;ref+=o.refund||0;rows.push({label:'Order — '+o.title+' · bought by '+o.buyerName,gross:o.gross,fee:o.fee,processing:o.processing,refund:o.refund||0,net:o.net,kind:'ORDER'})});
 studioProposals(names).sent.forEach(function(p){if(propStageOf(p)!=='COMPLETE')return;let m=proposalMath(p.items,p.offered,p.selected,p.mult,p.tier);let pr=StudioDB.procFor(m.total);gross+=m.total;fee+=m.fee;proc+=pr;rows.push({label:'Commission complete — '+p.briefTitle,gross:m.total,fee:m.fee,processing:pr,refund:0,net:Math.round((m.total-m.fee-pr)*100)/100,kind:'COMMISSION'})});
 let r2=function(x){return Math.round(x*100)/100};
 return{rows:rows,gross:r2(gross),fee:r2(fee),processing:r2(proc),refunds:r2(ref),net:r2(gross-fee-proc-ref)}}
/* Progression is earned from completed activity — never bought, never a rank.
   The membership tier renders beside it, labeled as the plan it is. */
function studioProgression(ctx){
 let items=[
  {label:'First piece published to the preview',done:ctx.pieces>0,hint:'Post a piece and it hangs on the wall the same minute.'},
  {label:'First save from a collector',done:ctx.saves>0,hint:'A save is a collector raising a hand. Share your piece and earn one.'},
  {label:'First buyer inquiry answered',done:ctx.answered>0,hint:'When a buyer opens a conversation, answering it is the move.'},
  {label:'First commission completed',done:ctx.completed>0,hint:'Carry a proposal to COMPLETE and it counts here — and in your earnings.'},
  {label:'First order in the preview ledger',done:ctx.orders>0,hint:'Orders land when a collector checks out (simulated in the preview).'}];
 return '<div class="prog-list">'+items.map(function(it){return '<div class="prog-row'+(it.done?' done':'')+'"><span class="prog-mark">'+(it.done?'✓':'○')+'</span><div><b>'+it.label+'</b><p>'+(it.done?'Earned — counted from your records.':it.hint)+'</p></div></div>'}).join('')+'</div>'}
/* NEXT BEST MOVE — exactly one prompt, computed from stored state only.
   Priority: answer a waiting buyer → finish a draft → review an incoming
   proposal → post the first piece → follow up → feed the pipeline. */
function studioNextMove(ctx){
 if(ctx.inquiries>0)return{key:'answer-inquiry',title:'ANSWER YOUR BUYERS.',body:ctx.inquiries+(ctx.inquiries===1?' buyer is':' buyers are')+' waiting on an answer from you. An inquiry is not a sale — but an unanswered inquiry is a sale walking away.',href:'#/messages',cta:'RESPOND TO BUYERS →',action:'studio-respond'};
 if(ctx.draft)return{key:'finish-listing',title:'FINISH YOUR LISTING.',body:'A half-hung piece sells nothing. Your draft is saved exactly where you left it — destinations, preview, publish: about a minute from the wall.',href:'#/studio/post',cta:'FINISH THE LISTING →'};
 if(ctx.receivedOpen>0)return{key:'review-proposal',title:'REVIEW THE PROPOSAL.',body:ctx.receivedOpen+(ctx.receivedOpen===1?' proposal is':' proposals are')+' waiting on your answer. Proposals move when the person moves — open the thread and answer while the idea is still warm.',href:'#/messages',cta:'REVIEW IN THE THREAD →'};
 if(!ctx.pieces)return{key:'first-listing',title:'POST YOUR FIRST PIECE.',body:'Your stage is empty — and an empty stage sells nothing. Post a piece with its photo and your human-made declaration, choose where it shows, and everything else in this room wakes up behind it.',href:'#/studio/post',cta:'POST A PIECE →'};
 if(ctx.byStage['PROPOSED'])return{key:'follow-up',title:'FOLLOW UP IN THE THREAD.',body:ctx.byStage['PROPOSED']+(ctx.byStage['PROPOSED']===1?' proposal is':' proposals are')+' waiting at PROPOSED. Proposals move when the artist moves — open the thread and answer while the idea is still warm.',href:'#/messages',cta:'OPEN YOUR THREADS →'};
 if(ctx.slots&&ctx.slots.open===0)return{key:'queue-full',title:'YOU’RE BOOKED SOLID.',body:'Every one of your '+ctx.slots.total+' commission slots is spoken for — the queue is full because buyers said yes. Work the pipeline, deliver loud, and let the waitlist want you.',href:'#/messages',cta:'WORK THE PIPELINE →'};
 if(!ctx.props.length){let m=ctx.matched;return{key:'first-pitch',title:'PREPARE YOUR FIRST PROPOSAL DRAFT.',body:m>0?('Your pieces are live but the pipeline is empty — and '+m+' brief'+(m===1?'':'s')+' in your categories '+(m===1?'is':'are')+' already on the wall. Prepare a private proposal draft for the one that grabs you.'):'Your pieces are live but the pipeline is empty. The Commission Board is the demand wall — go read it and prepare a private draft for the brief that grabs you.',href:'#/board',cta:'OPEN THE BOARD →'}}
 return{key:'keep-feeding',title:'KEEP THE PIPELINE FED.',body:'Your commissions are already moving. The next brief in your world is on the Board — prepare its draft while your current work is moving, and the pipeline never runs dry.',href:'#/board',cta:'FIND THE NEXT BRIEF →'}}
function studioDoor(){
 if(PairedAuth.status()==='down')return `<div class="page-hero" style="--ph:#FFD166"><div class="shell"><div class="eyebrow">The Studio · preview</div><h1 class="page-title">YOUR CREATIVE <span class="paint">BUSINESS.</span></h1></div></div><section class="section fill"><div class="shell"><div class="panel studio-door">${authDownHtml()}</div></div></section>`;
 if(PairedAuth.status()==='loading')return `<div class="page-hero" style="--ph:#FFD166"><div class="shell"><div class="eyebrow">The Studio · preview</div><h1 class="page-title">YOUR CREATIVE <span class="paint">BUSINESS.</span></h1></div></div><section class="section fill"><div class="shell"><div class="panel studio-door">${authLoadingHtml()}</div></div></section>`;
 if(hasLegacyRecord())return `<div class="page-hero" style="--ph:#FFD166"><div class="shell"><div class="eyebrow">The Studio · preview</div><h1 class="page-title">YOUR CREATIVE <span class="paint">BUSINESS.</span></h1></div></div><section class="section fill"><div class="shell"><div class="panel studio-door">${legacyGateHtml()}</div></div></section>`;
 return `<div class="page-hero" style="--ph:#FFD166"><div class="shell"><div class="eyebrow">The Studio · preview</div><h1 class="page-title">YOUR CREATIVE <span class="paint">BUSINESS.</span></h1><p class="sub">Everything you create. Everywhere it goes. Sign in and the room is already yours — pieces, interest, commissions and earnings, counted from your own records.</p></div></div><section class="section fill"><div class="shell"><div class="panel studio-door"><div class="eyebrow">Members only</div><h2 style="font-size:28px;margin:8px 0">THIS ROOM OPENS WHEN YOU SIGN IN.</h2><p class="sub" style="margin-bottom:16px">The studio is personal: it counts YOUR pieces, YOUR buyers, YOUR pipeline. Step into your account and it is already yours.</p><div class="actions"><a class="primary" href="#/login" style="text-decoration:none">LOG IN ✦</a><button class="outline" data-action="join-role" data-role="artist">CREATE ACCOUNT — I'M AN ARTIST →</button><button class="outline" data-action="join-role" data-role="collector">I'M A COLLECTOR →</button></div></div></div></section>`}

function studioFaceTabs(active){
 return '<div class="face-tabs" role="navigation" aria-label="Studio faces"><a class="face-tab'+(active==='sell'?' active':'')+'" href="#/studio/sell">SELL — YOUR STUDIO</a><a class="face-tab'+(active==='buy'?' active':'')+'" href="#/studio/buy">BUY — YOUR COLLECTION</a><a class="face-tab'+(active==='post'?' active':'')+'" href="#/studio/post">+ POST A PIECE</a></div>'}
function studioHero(active,su){
 return `<div class="page-hero" style="--ph:#FFD166"><div class="shell"><div class="eyebrow">The Studio · <span class="preview-badge">PREVIEW</span></div><h1 class="page-title">YOUR CREATIVE <span class="paint">BUSINESS.</span></h1><p class="sub">Everything you create. Everywhere it goes.</p><p class="sub" style="margin-top:8px">Activity in your local demo workspace — every figure in this room traces to a record stored in this browser. Nothing here claims the wider platform.</p></div></div><section class="section fill" style="padding-top:34px"><div class="shell">${studioFaceTabs(active)}${(su&&!PairedAuth.rolePreference())?'<div class="panel role-strip" style="margin:0 0 18px;border:2px solid #7a3cff"><div class="eyebrow" style="color:var(--gold)">✦ One last thing — pick your door</div><p class="sub" style="margin:6px 0 12px">You haven\'t picked your home door yet. Your account role is already set by PAIRED\'s engine — this choice only picks which dashboard opens first.</p><p class="sub" style="margin:6px 0 12px">You can switch it any time in your account. Nothing you own ever moves.</p><div class="actions"><button class="primary" data-action="set-role" data-role="artist">I’M AN ARTIST →</button><button class="outline" data-action="set-role" data-role="collector">I’M A COLLECTOR →</button></div></div>':''}`}
function placeChips(art,editable){
 let defs=[['marketplace','MARKETPLACE'],['sound','SOUND PAIR'],['drop','DROP']];
 return '<span class="place-chips">'+defs.map(function(d){let on=!!(art.placements&&art.placements[d[0]]);
  return editable?'<button class="place-chip'+(on?' on':'')+'" data-action="studio-place" data-place="'+d[0]+'" data-id="'+art.id+'" aria-pressed="'+(on?'true':'false')+'" title="Toggle this destination">'+d[1]+(on?' ✓':'')+'</button>':'<span class="place-chip'+(on?' on':'')+'">'+d[1]+(on?' ✓':' — off')+'</span>'}).join('')+'</span>'}
function studioPieceRow(art){
 let statusBadge=art.status==='published'?'<span class="badge" style="background:#1d5c38;color:#b8ffd2">● LIVE IN PREVIEW</span>':art.status==='archived'?'<span class="badge" style="background:#4a2c2c;color:#ffb3b3">ARCHIVED</span>':'<span class="badge" style="background:#4d3d12;color:#ffd76a">'+safe(art.status.toUpperCase())+'</span>';
 return '<div class="list-row"><div class="list-thumb" style="'+artLook(art)+'">'+(art.img?'<img src="'+safe(art.img)+'" alt="">':noImgArt(art))+'</div><div class="list-info"><strong>'+safe(art.title)+'</strong><small>'+money(art.price)+' · '+safe(art.category)+' · '+safe(art.edition||'')+(idSummary(art)?' · '+safe(idSummary(art)):'')+'</small><p class="track-line">Views '+StudioDB.viewsOf(art.id)+' · Saves '+StudioDB.saveCount(art.id)+' · Collectors interested '+StudioDB.saveBuyers(art.id)+'</p><p class="track-line">Posted to: '+placeChips(art,true)+'</p><p class="track-line">'+shippingLine(art)+'</p></div>'+statusBadge+'<span class="row-actions">'+(art.status==='published'&&art.placements&&art.placements.marketplace?'<a class="mini-btn" href="#/art/'+art.id+'">OPEN</a>':'')+'<a class="mini-btn" href="#/studio/edit/'+art.id+'">EDIT</a><button class="mini-btn" data-action="studio-publish-toggle" data-id="'+art.id+'">'+(art.status==='published'?'UNPUBLISH':'PUBLISH')+'</button>'+(art.status!=='archived'?'<button class="mini-btn" data-action="studio-archive" data-id="'+art.id+'">ARCHIVE</button>':'')+'<button class="mini-btn" data-action="studio-delete" data-id="'+art.id+'">DELETE</button></span></div>'}
function studio(){
 if(!PairedAuth.currentUser())return studioDoor();
 let su=get(STORE.signup,null);
 StudioDB.adoptPersona(su.username);
 try{pairedRefreshStudio()}catch(e){}
 let srvSeller=(typeof window!=='undefined'&&window.__pairedStudioSeller)||null;
 if(srvSeller&&pairedSignedIn())return studioServerFace(srvSeller,su);
 if(pairedSignedIn()&&srvIsDown('studio'))return srvStudioHero('sell',su)+srvDownInner()+'</div></section>';
 let k=StudioDB.myKey();let names=studioNames(su);
 let arts=StudioDB.artworksOf(k);
 let legacy=get(STORE.listings,[]).filter(function(l){return !StudioDB.artworkById(l.id)});
 let ownLegacy=legacy.filter(function(l){return names.some(function(n){return low(n)===low(l.artist)})});
 let pr=studioProposals(names);let props=pr.all;
 let byStage={};props.forEach(function(p){let s=propStageOf(p);byStage[s]=(byStage[s]||0)+1});
 let slots=studioSlots(names);
 let cats=memberCategories();
 let matched=cats.length?wallBriefs().filter(function(b){return cats.indexOf(b.category)>=0}).length:0;
 let inq=StudioDB.openInquiries(names);
 let inqAll=StudioDB.inquiriesFor(names);let answered=inqAll.filter(function(e){return e.answered}).length;
 let savesTotal=StudioDB.totalSavesFor(names);
 let buyersSeen={};StudioDB.load().saves.forEach(function(s){let a=StudioDB.artworkById(s.art);if(a&&a.ownerKey===k)buyersSeen[s.buyer]=1});
 ownLegacy.forEach(function(l){StudioDB.load().saves.forEach(function(s){if(String(s.art)===String(l.id))buyersSeen[s.buyer]=1})});
 let followers=StudioDB.followersOf(names);
 let earn=studioEarnings(names);
 let salesList=StudioDB.salesOf(names);
 let msgInq=StudioDB.inquiriesFor(names).slice().sort(function(a,b){return (b.at||0)-(a.at||0)});
 let salesRows=salesList.length?salesList.map(function(o){return '<div class="list-row"><div class="list-info"><strong>'+safe(o.title)+'</strong><small>Order '+safe(o.number||'')+' · Bought by '+safe(o.buyerName||'a collector')+' · gross '+money(o.gross)+' · you keep '+money(o.net)+' after fee + processing</small><p class="track-line">Payout: '+safe(payoutText(o))+'</p></div>'+(o.source==='stripe-intake'?'<span class="badge" style="background:#1d5c38;color:#b8ffd2">STRIPE INTAKE — REAL ORDER</span>':'<span class="badge">IN PREVIEW LEDGER</span>')+'</div>'}).join(''):'<div class="empty">No sales yet — when a collector checks out (simulated in the preview), the order lands here with its status, line by line.</div>';
 let payoutTrio='<div class="studio-stats"><div class="stat" data-payout="earned"><b>'+money(earn.net)+'</b><span>EARNED — COMPLETED ACTIVITY, PREVIEW LEDGER</span></div><div class="stat" data-payout="pending"><b>'+money(earn.net)+'</b><span>PENDING PAYOUT — PAYOUTS NOT YET ACTIVE</span></div><div class="stat" data-payout="paid"><b>$0</b><span>PAID OUT — NO REAL PAYMENT HAS MOVED</span></div></div>';
 let msgRows=msgInq.length?msgInq.slice(0,6).map(function(e){return '<div class="list-row"><div class="list-info"><strong>@'+safe(e.actor||'a collector')+'</strong><small>Opened a conversation about your work'+(e.answered?' · answered':' · waiting for your answer')+'</small></div>'+(e.answered?'<a class="mini-btn" href="#/messages">OPEN THREAD</a>':'<button class="mini-btn" data-action="studio-respond">RESPOND</button>')+'</div>'}).join(''):'<div class="empty">No buyer messages yet. When a collector opens a conversation from one of your pieces, it lands here — and in Messages — the same minute.</div>';
 let completed=props.filter(function(p){return p.dir==='SENT'&&propStageOf(p)==='COMPLETE'}).length;
 let draft=StudioDB.load().drafts[k]||null;
 let receivedOpen=pr.received.filter(function(p){return propStageOf(p)==='PROPOSED'}).length;
 let move=studioNextMove({pieces:arts.length+ownLegacy.length,props:props,byStage:byStage,slots:slots,matched:matched,inquiries:inq,draft:draft,receivedOpen:receivedOpen});
 let tierName=currentArtistTier();let tier=TIER_DATA.find(function(t){return t.name===tierName})||TIER_DATA[0];
 let fnd=studioFounding(su);
 let myBriefs=get(STORE.briefs,[]).filter(function(b){return b.mine||low(b.buyer||'')===k});
 /* — My Pieces rows: sandbox artworks first, then legacy listings — */
 let pieceRows='';
 if(arts.length)pieceRows+=arts.map(studioPieceRow).join('');
 if(ownLegacy.length)pieceRows+=ownLegacy.map(function(a){return '<div class="list-row"><div class="list-thumb" style="'+artLook(a)+'">'+(a.img?'<img src="'+safe(a.img)+'" alt="">':noImgArt(a))+'</div><div class="list-info"><strong>'+safe(a.title)+'</strong><small>'+money(a.price)+' · '+safe(a.category)+' · '+safe(a.tag||'Just listed')+(idSummary(a)?' · '+safe(idSummary(a)):'')+'</small><p class="track-line">Saves '+StudioDB.saveCount(a.id)+' · Collectors interested '+StudioDB.saveBuyers(a.id)+'</p><p class="track-line">Posted to: <span class="place-chips"><span class="place-chip on">MARKETPLACE ✓</span></span> <span class="meta">· listed via the Sell page</span></p><p class="track-line">'+shippingLine(a)+'</p></div><span class="badge" style="background:#1d5c38;color:#b8ffd2">● LIVE</span><span class="row-actions"><a class="mini-btn" href="#/art/'+a.id+'">OPEN</a><button class="mini-btn" data-action="delete" data-id="'+a.id+'">DELETE</button></span></div>'}).join('');
 if(!arts.length&&!ownLegacy.length)pieceRows='<div class="empty">Your stage is empty — post your first piece and it hangs here, with every destination it travels to.<div class="actions" style="justify-content:center;margin-top:14px"><a class="primary" href="#/studio/post" style="text-decoration:none">POST YOUR FIRST PIECE →</a></div></div>';
 /* — Interest: aggregates only — */
 let interestRows='';
 let interestPieces=arts.concat(ownLegacy);
 if(interestPieces.length){interestRows=interestPieces.map(function(a){return '<div class="list-row"><div class="list-info"><strong>'+safe(a.title)+'</strong><small>Saves '+StudioDB.saveCount(a.id)+' · Unique collectors '+StudioDB.saveBuyers(a.id)+'</small></div><a class="mini-btn" href="#/messages">OPEN THREADS</a></div>'}).join('')}
 else interestRows='<div class="empty">No interest yet — interest is born the first time a collector saves your work.</div>';
 /* — Commissions pipeline (kept traceable: stage groups + fee lines) — */
 let pipeHtml='';
 if(!props.length){pipeHtml='<div class="empty">No proposals in your pipeline yet. Proposal drafts are prepared on the Commission Board — open a thread and build one privately.<div class="actions" style="justify-content:center;margin-top:14px"><a class="primary" href="#/board" style="text-decoration:none">SEE THE WALL →</a></div></div>'}
 else{let order=['DRAFT','PROPOSED','ACCEPTED','IN PROGRESS','DELIVERED','COMPLETE','DECLINED'];
  pipeHtml=order.filter(function(s){return byStage[s]}).map(function(s){
   let rows=props.filter(function(p){return propStageOf(p)===s}).map(function(p){
    let m=proposalMath(p.items,p.offered,p.selected,p.mult,p.tier);let other=p.dir==='SENT'?p.contact:p.artist;
    return '<div class="list-row"><div class="list-info"><strong>'+safe(p.briefTitle)+'</strong><small>'+(s==='DRAFT'?'Private draft — not sent':(p.dir==='SENT'?'Sent by you':'Received'))+' · with '+safe(other)+' · total '+money(m.total)+'</small><p class="prop-fee">artist keeps '+money(m.keep)+' '+FEE_LABEL+'</p></div><span class="badge">'+(s==='DRAFT'?'PRIVATE DRAFT':s)+'</span><a class="mini-btn" href="#/messages">OPEN THE THREAD</a></div>'}).join('');
   return '<div class="pipe-group" data-stage="'+s+'" data-count="'+byStage[s]+'"><h3 class="pipe-head">'+(s==='DRAFT'?'PRIVATE DRAFTS — NOT SENT':s)+' <span class="meta">· '+byStage[s]+' proposal'+(byStage[s]===1?'':'s')+'</span></h3>'+rows+'</div>'}).join('')}
 let briefRows=myBriefs.length?myBriefs.map(function(b){return '<div class="list-row"><div class="list-info"><strong>'+safe(b.title)+'</strong><small>Your brief draft · '+safe(b.category)+' · '+briefBudgetLine(b)+' · saved on this device only</small></div><a class="mini-btn" href="#/board">VIEW DRAFT</a></div>'}).join(''):'';
 /* — Earnings lines — */
 let earnRows=earn.rows.length?earn.rows.map(function(r){return '<div class="earn-row"><span>'+safe(r.label)+'</span><span>'+money(r.gross)+'</span></div>'}).join(''):'<div class="empty">Nothing earned yet — completed commissions and preview orders land here, line by line.</div>';
 let earnLines='<div class="earn-lines">'
  +'<div class="earn-row"><span>Gross (completed activity)</span><b data-earn="gross">'+money(earn.gross)+'</b></div>'
  +'<div class="earn-row"><span>Platform fee ('+tier.fee+'% at your '+safe(tier.name)+' tier, per record)</span><b data-earn="fee">−'+money(earn.fee)+'</b></div>'
  +'<div class="earn-row"><span>Processing (simulated at 2.9% + 30¢ — the standard card rate)</span><b data-earn="processing">−'+money(earn.processing)+'</b></div>'
  +'<div class="earn-row"><span>Refunds</span><b data-earn="refunds">'+money(earn.refunds)+'</b></div>'
  +'<div class="earn-row total"><span>Net</span><b data-earn="net">'+money(earn.net)+'</b></div>'
  +'<div class="earn-row"><span>Payout status</span><b data-earn="payout">NOT YET ACTIVE — ARTIST PAYOUTS ARE NOT YET AVAILABLE</b></div></div>';
 return studioHero('sell',su)+`
<div class="panel studio-move" data-move="${move.key}"><div class="eyebrow" style="color:var(--gold)">✦ Your next move</div><h2 style="font-size:30px;margin:8px 0">${move.title}</h2><p class="sub" style="margin-bottom:14px">${move.body}</p>${move.action?'<button class="primary" data-action="'+move.action+'">'+move.cta+'</button>':'<a class="primary" href="'+move.href+'" style="text-decoration:none;display:inline-flex;align-items:center">'+move.cta+'</a>'}</div>
<div class="panel first-number" style="margin-top:22px"><div class="eyebrow" style="color:var(--gold)">✦ The one number first</div><div class="first-num"><b data-stat="inquiries">${inq}</b><span>OPEN BUYER INQUIRIES</span></div><p class="sub" style="margin:6px 0 12px">Buyers who opened a conversation with you and still wait for an answer.</p><button class="primary" data-action="studio-respond">RESPOND TO BUYERS →</button><p class="honesty-line">An inquiry is not a sale; a save is not a buyer commitment.</p></div>
<div class="studio-stats" style="margin-top:22px">
<div class="stat" data-stat="saves"><b>${savesTotal}</b><span>SAVES ON YOUR WORK — EARLY DEMAND</span></div>
<div class="stat" data-stat="buyers"><b>${Object.keys(buyersSeen).length}</b><span>UNIQUE COLLECTORS INTERESTED</span></div>
<div class="stat" data-stat="pieces"><b>${arts.length+ownLegacy.length}</b><span>YOUR PIECES</span></div>
<div class="stat" data-stat="followers"><b>${followers}</b><span>FOLLOWERS</span></div>
<div class="stat" data-stat="proposals"><b>${props.length}</b><span>PROPOSALS IN YOUR PIPELINE</span></div>
<div class="stat" data-stat="alerts"><b>${unreadAlerts()}</b><span>UNREAD ALERTS</span></div>
</div>
<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">On your shelves</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">MY <span class="paint">PIECES.</span></h2></div><a class="primary" href="#/studio/post" style="text-decoration:none">+ POST A PIECE</a></div>
<div class="panel studio-panel">${pieceRows}</div>
<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Demand, counted</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">INTEREST <span class="paint">IN YOUR WORK.</span></h2></div></div>
<div class="panel studio-panel">${interestRows}<p class="form-note" style="margin-top:12px">Aggregates only, on purpose: you see how many collectors saved a piece, never who holds what. Buyer collections stay private — yours would want the same.</p></div>
<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Commissions in motion</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">MY <span class="paint">COMMISSIONS.</span></h2></div><a class="text-link" href="#/messages">ALL THREADS →</a></div>
<div class="panel studio-panel">${pipeHtml}${briefRows?'<div class="pipe-group"><h3 class="pipe-head">YOUR BRIEF DRAFTS</h3>'+briefRows+'</div>':''}</div>
<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">The money, line by line</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">SALES &amp; <span class="paint">EARNINGS.</span></h2></div></div>
<div class="panel sim-zone"><div class="eyebrow" style="color:var(--gold)">Simulated — preview ledger</div><p class="sub" style="margin:8px 0 14px">Every figure below derives from completed activity in this workspace and is labeled simulated, because it is. <b style="color:#fff">Real revenue: $0</b> — no real payment exists in the preview, and none is claimed.</p>${earnRows}${earnLines}</div>
<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Every sale, its state</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">SALES &amp; <span class="paint">ORDER STATUS.</span></h2></div></div>
<div class="panel studio-panel">${salesRows}<p class="form-note" style="margin-top:10px">Shipping an order? Pack it to <a class="text-link" href="#/packaging">THE PAIRED PACK &amp; SHIP STANDARD →</a> — the one standard every PAIRED parcel travels under.</p></div>
<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Earned · pending · paid</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">PAYOUTS.</h2></div></div>
${payoutTrio}<p class="honesty-line" style="margin-top:10px">Earned and pending are the same dollars at two moments in this preview ledger. Artist payouts are not yet active, and Stripe Connect onboarding is not yet available — nothing here is pending, held, or on its way. Paid out stays $0 until a real payment exists — it is never dressed up.</p>
<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Inquiries, as threads</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">BUYER <span class="paint">MESSAGES.</span></h2></div><a class="text-link" href="#/messages">ALL THREADS →</a></div>
<div class="panel studio-panel">${msgRows}</div>
<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Where you stand</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">MY <span class="paint">PROGRESSION.</span></h2></div></div>
<div class="steps"><div class="step"><span class="eyebrow">Earned, not bought</span><h3 style="margin-top:8px">YOUR PROGRESS</h3>${studioProgression({pieces:arts.length+ownLegacy.length,saves:savesTotal,answered:answered,completed:completed,orders:StudioDB.salesOf(names).length})}</div>
<div class="step"><span class="eyebrow">Membership — a plan, not a rank</span><h3 style="margin-top:8px">${safe(tier.name.toUpperCase())}</h3><div style="margin-top:10px"><p style="line-height:1.7"><b style="color:#fff">YOUR PAIRED MEMBERSHIP</b><br>Membership billing is LIVE. Your current membership and its applicable platform fee are shown below.</p><p style="line-height:1.7;margin-top:8px"><b style="color:#fff">ARTWORK SALES</b><br>Not yet active. Buyer checkout will open after the first artist payout proof is complete.</p><p style="line-height:1.7;margin-top:8px"><b style="color:#fff">ARTIST PAYOUTS</b><br>Not yet active. Stripe Connect onboarding and payout processing are not yet available.</p><p style="line-height:1.7;margin-top:8px"><b style="color:#fff">PAYOUT METHOD</b><br>Stripe Connect — the only supported artist payout rail when payouts open.</p></div><p>${tier.monthly?tier.price+'/mo — ':'Free — '}${feeLine(tier)}. Your tier is the plan on your account record; it is not a rank and it is never earned or lost. Progression above is.</p><div class="actions" style="margin-top:12px"><a class="outline" href="#/membership" style="text-decoration:none;padding:11px 16px;border-radius:12px">${tierName==='Ensemble'?'SEE MEMBERSHIP':'UPGRADE'} →</a></div></div>
${fnd?'<div class="step"><span class="eyebrow">Founding 100</span><h3 style="margin-top:8px">SEAT #'+fnd.seat+' OF 100</h3><p>Application in under <b style="color:#fff">'+safe(fnd.app.name)+'</b> · '+safe(fnd.app.category)+' — your seat is counted from the applications stored on this device, never padded.</p><div class="actions" style="margin-top:12px"><a class="outline" href="#/founding100" style="text-decoration:none;padding:11px 16px;border-radius:12px">SEE THE FOUNDING 100 →</a></div></div>':'<div class="step"><span class="eyebrow">Founding 100</span><h3 style="margin-top:8px">NO APPLICATION — YET</h3><p>No Founding 100 application under your name on this device. The counter only counts real applications — yours could be the next real one.</p><div class="actions" style="margin-top:12px"><a class="outline" href="#/founding100" style="text-decoration:none;padding:11px 16px;border-radius:12px">APPLY FOR A SEAT →</a></div></div>'}
</div>
${studioMusicSection(su,k)}<div class="notice">Demo honesty: this studio reads only this browser's stored records — your pieces, saves, proposals, orders and applications. The production build connects the real platform; until then, this room prints no total it cannot trace, and neither should anyone.</div>
</div></section>`}
/* ═══ BUYER FACE — the same identity, collecting ═══ */
function studioBuy(){
 if(!PairedAuth.currentUser())return studioDoor();
 let su=get(STORE.signup,null);
 StudioDB.adoptPersona(su.username);
 try{pairedRefreshStudio()}catch(e){}
 let srvBuyer=(typeof window!=='undefined'&&window.__pairedStudioBuyer)||null;
 if(srvBuyer&&pairedSignedIn())return studioServerBuyFace(srvBuyer,su);
 if(pairedSignedIn()&&srvIsDown('studio'))return srvStudioHero('buy',su)+srvDownInner()+'</div></section>';
 let k=StudioDB.myKey();let names=studioNames(su);
 let saves=StudioDB.savesOf(k).slice().sort(function(a,b){return b.at-a.at});
 let sortMode=state.studioSavedSort||'Recent';
 let resolved=saves.map(function(s){let piece=all().find(function(a){return String(a.id)===String(s.art)})||StudioDB.artworkById(s.art);return{save:s,piece:piece,art:StudioDB.artworkById(s.art)}});
 let avail=resolved.filter(function(r){return r.piece&&(!r.art||r.art.status==='published')});
 let gone=resolved.filter(function(r){return !r.piece||(r.art&&r.art.status!=='published')});
 let sorted=avail.slice();
 if(sortMode==='Artist')sorted.sort(function(a,b){return String(a.piece.artist)<String(b.piece.artist)?-1:1});
 if(sortMode==='Price: low to high')sorted.sort(function(a,b){return a.piece.price-b.piece.price});
 if(sortMode==='Price: high to low')sorted.sort(function(a,b){return b.piece.price-a.piece.price});
 if(sortMode==='Availability')sorted.sort(function(a,b){return (b.art&&b.art.status==='published'?1:0)-(a.art&&a.art.status==='published'?1:0)});
 let sortBtns=['Recent','Artist','Price: low to high','Price: high to low','Availability'].map(function(m){return '<button class="pill'+(m===sortMode?' active':'')+'" data-action="studio-sort" data-sort="'+m+'">'+m+'</button>'}).join('');
 let savedHtml=sorted.length?'<div class="art-grid">'+sorted.map(function(r){return artCard(r.piece)}).join('')+'</div>':'<div class="empty">Nothing saved yet. When a piece stops you mid-scroll, tap the heart — it waits for you here, and the artist sees the count (never your name).</div>';
 let goneHtml=gone.length?'<div class="section-top" style="margin-top:30px"><div><div class="eyebrow">Honest state</div><h3 style="font-family:\'Syne\',serif;letter-spacing:1px">NO LONGER ON THE WALL</h3></div></div><div class="panel studio-panel">'+gone.map(function(r){return '<div class="list-row"><div class="list-info"><strong>'+safe(r.art?r.art.title:(r.piece?r.piece.title:'A saved piece'))+'</strong><small>'+(r.art&&r.art.status==='archived'?'The artist archived this piece. Your save stays on record — the piece is not currently buyable.':r.art?'The artist unpublished this piece. Your save stays on record — the piece is not currently buyable.':'This piece has left the catalog. Your save stays on record.')+'</small></div><button class="mini-btn" data-action="like" data-id="'+r.save.art+'">UNSAVE</button></div>'}).join('')+'</div>':'';
 let fl=follows();
 let followHtml=fl.length?fl.map(function(n){let handle=USERNAMES[n];return '<div class="list-row"><div class="artist-avatar avatar-mono" style="width:46px;height:46px;font-size:17px;flex:none">'+safe(monogram(n))+'</div><div class="list-info"><strong>'+safe(n)+'</strong><small>'+(handle?'@'+handle+' · ':'')+'New pieces surface first in your Daily Edit</small></div>'+followBtn(n)+'<a class="mini-btn" href="'+(handle?'#/artist/'+handle:'#/artists')+'">STUDIO</a></div>'}).join(''):'<div class="empty">You follow nobody yet. Follow an artist and their next piece finds you first.</div>';
 let pr=studioProposals(names);
 let myBriefs=get(STORE.briefs,[]).filter(function(b){return b.mine||low(b.buyer||'')===k});
 let commHtml='';
 if(myBriefs.length)commHtml+='<div class="pipe-group"><h3 class="pipe-head">YOUR BRIEF DRAFTS</h3>'+myBriefs.map(function(b){return '<div class="list-row"><div class="list-info"><strong>'+safe(b.title)+'</strong><small>'+safe(b.category)+' · '+briefBudgetLine(b)+' · saved on this device only</small></div><a class="mini-btn" href="#/board">VIEW DRAFT</a></div>'}).join('')+'</div>';
 if(pr.received.length){let byStage={};pr.received.forEach(function(p){let s=propStageOf(p);byStage[s]=(byStage[s]||0)+1});
  commHtml+=['DRAFT','PROPOSED','ACCEPTED','IN PROGRESS','DELIVERED','COMPLETE','DECLINED'].filter(function(s){return byStage[s]}).map(function(s){return '<div class="pipe-group" data-stage="'+s+'" data-count="'+byStage[s]+'"><h3 class="pipe-head">'+(s==='DRAFT'?'PRIVATE DRAFTS — NOT SENT':s)+' <span class="meta">· '+byStage[s]+'</span></h3>'+pr.received.filter(function(p){return propStageOf(p)===s}).map(function(p){let m=proposalMath(p.items,p.offered,p.selected,p.mult,p.tier);return '<div class="list-row"><div class="list-info"><strong>'+safe(p.briefTitle)+'</strong><small>'+(s==='DRAFT'?'Private draft — not sent · from ':'From ')+safe(p.artist)+' · total '+money(m.total)+'</small></div><span class="badge">'+(s==='DRAFT'?'PRIVATE DRAFT':s)+'</span><a class="mini-btn" href="#/messages">OPEN THE THREAD</a></div>'}).join('')+'</div>'}).join('')}
 if(!commHtml)commHtml='<div class="empty">No commissions in motion. Save a brief draft on the Board, or message an artist and prepare a proposal draft in the thread.<div class="actions" style="justify-content:center;margin-top:14px"><a class="primary" href="#/board" style="text-decoration:none">PREPARE A BRIEF →</a></div></div>';
 let orders=StudioDB.ordersOf(k);
 let ownedPieces=orders.map(function(o){return StudioDB.artworkById(o.art)||all().find(function(a){return String(a.id)===String(o.art)})}).filter(Boolean);
 let collectionHtml=ownedPieces.length?'<div class="art-grid">'+ownedPieces.map(artCard).join('')+'</div>':'<div class="empty">Your collection is empty — pieces you own land here the moment an order completes. Saves are interest; this room is ownership.</div>';
 let orderHtml=orders.length?orders.map(function(o){let intake=o.source==='stripe-intake';return '<div class="list-row"><div class="list-info"><strong>'+safe(o.title)+'</strong><small>Order '+safe(o.number||'')+' · From '+safe(o.seller)+' · '+money(o.gross)+' · '+(intake?'Paid via Stripe — recorded by PAIRED intake':'Simulated order — no real payment moved')+'</small></div>'+(intake?'<span class="badge" style="background:#1d5c38;color:#b8ffd2">STRIPE INTAKE</span>':'<span class="badge">IN PREVIEW LEDGER</span>')+'</div>'}).join(''):'<div class="empty">No orders yet. When you check out (simulated in the preview), the order lands here with its full record.</div>';
 return studioHero('buy',su)+`
<div class="section-top buy-head" style="margin-top:6px"><div><div class="eyebrow">Your collection</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">SAVED <span class="paint">PIECES.</span></h2></div><div class="stat" style="min-width:150px" data-stat="saved"><b>${saves.length}</b><span>SAVED BY YOU</span></div></div>
<div class="pills scroll" style="margin-bottom:18px">${sortBtns}</div>
${savedHtml}${goneHtml}
<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Your people</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">FOLLOWING.</h2></div></div>
<div class="panel studio-panel">${followHtml}</div>
<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Messages &amp; offers — work you commissioned</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">MY <span class="paint">COMMISSIONS.</span></h2></div><a class="text-link" href="#/messages">ALL THREADS →</a></div>
<div class="panel studio-panel">${commHtml}</div>
<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">What you collected</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">MY <span class="paint">ORDERS.</span></h2></div></div>
<div class="panel studio-panel">${orderHtml}<p class="form-note" style="margin-top:12px">Sound orders live in their own room: <a class="text-link" href="#/sound/orders">YOUR SOUND ORDERS →</a></p></div>
<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Owned, not just saved</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">MY <span class="paint">COLLECTION.</span></h2></div></div>
<div class="panel studio-panel">${collectionHtml}<p class="form-note" style="margin-top:12px">Derived from your orders above — a piece joins your collection when its order completes. Saved pieces stay saves until then; the two never blur here.</p></div>
${studioShelfSection(k)}<div class="notice">Demo honesty: your collection is yours — artists see save counts on their work, never who saved it. Everything here traces to records in this browser.</div>
</div></section>`}
/* ═══ POSTING JOURNEY — Add → Destinations → Preview → Published to Preview ═══
   The draft rides the sandbox store per persona, so the journey survives a
   refresh and never leaks across accounts. Publishing writes the Artwork
   record through the adapter and mirrors it into the catalog only when the
   Marketplace destination is on — no dead ends: what you publish is what
   My Pieces manages. */
function studioDraftGet(){let k=StudioDB.myKey();if(!k)return null;return StudioDB.load().drafts[k]||null}
function studioDraftSet(patch){let k=StudioDB.myKey();if(!k)return null;let d=StudioDB.load();let cur=d.drafts[k]||{step:1};d.drafts[k]=Object.assign({},cur,patch);StudioDB.save(d);return d.drafts[k]}
function studioDraftClear(){let k=StudioDB.myKey();if(!k)return;let d=StudioDB.load();delete d.drafts[k];StudioDB.save(d)}
function studioPublish(){
 let k=StudioDB.myKey();let dr=studioDraftGet();if(!k||!dr||!dr.title)return null;
 let su=StudioDB.su();
 let art={id:StudioDB.newId(),ownerKey:k,artist:StudioDB.displayName(),title:String(dr.title).trim(),description:dr.description||'',medium:dr.medium||'Artist original',dimensions:dr.dimensions||'',price:Math.round(Number(dr.price)*100)/100,edition:dr.edition||'One of one',kind:dr.kind==='PRINT'?'PRINT':'ORIGINAL',category:dr.category||'Painting',img:dr.img||null,bg:dr.bg||catBg(dr.category||'Painting'),symbol:'✦',tag:'Just listed',year:new Date().getFullYear(),condition:'New',shipCost:null,shipDays:'',shipping:'Ships from the artist’s studio — timing agreed in your message thread before purchase.',returns:'Returns agreed directly with the artist in your message thread before purchase — ask first, buy sure.',attest:dr.attest||'',attested:true,humanMade:true,status:'published',placements:{marketplace:!!dr.destMarketplace,sound:!!dr.destSound,drop:!!dr.destDrop},createdAt:Date.now(),updatedAt:Date.now()};
 StudioDB.upsertArtwork(art);
 StudioDB.record('publish',{actor:k,art:art.id,artist:art.artist});
 studioDraftClear();
 return art}
function studioUpdateArtwork(id,fields){
 let art=StudioDB.artworkById(id);if(!art||art.ownerKey!==StudioDB.myKey())return null;
 Object.assign(art,fields,{updatedAt:Date.now()});
 StudioDB.upsertArtwork(art);return art}
function studioStepsBar(step){
 let steps=['1 · ADD THE PIECE','2 · CHOOSE DESTINATIONS','3 · PREVIEW','4 · PUBLISHED TO PREVIEW'];
 return '<div class="steps-bar">'+steps.map(function(s,i){return '<span class="step-dot'+(i+1===step?' now':i+1<step?' done':'')+'">'+(i+1<step?'✓ ':'')+s+'</span>'}).join('<span class="step-arrow">→</span>')+'</div>'}
function studioPost(){
 if(!PairedAuth.currentUser())return studioDoor();
 let su=get(STORE.signup,null);
 StudioDB.adoptPersona(su.username);
 try{pairedRefreshStudio()}catch(e){}
 if(pairedSignedIn()&&(typeof window!=='undefined'&&window.__pairedStudioSeller))return studioServerPost(su);
 if(pairedSignedIn()&&srvIsDown('studio'))return srvStudioHero('post',su)+srvDownInner()+'</div></section>';
 let dr=studioDraftGet()||{step:1};
 let step=dr.step||1;
 let body='';
 if(step===1){
  body=`<div class="panel"><h2 style="font-size:26px;margin-bottom:6px">ADD THE PIECE.</h2><p class="sub" style="margin-bottom:16px">A real photo of your work, its facts, and your word that human hands made it. The declaration is required — it rides on the listing exactly as recorded.</p>
<form id="studioPostForm" class="form-grid">
<div class="form-group full"><label for="spPhoto">PHOTO OF THE PIECE *</label><input id="spPhoto" class="field" type="file" accept="image/*"><p class="form-note" style="margin-top:6px">JPG or PNG, up to 8 MB. ${dr.img?'✓ Photo attached — it will hang exactly as shown in the preview.':'Pick the photo buyers will fall for.'}</p>${dr.img?'<div class="draft-photo"><img src="'+safe(dr.img)+'" alt="Your piece, attached"></div>':''}</div>
<div class="form-group"><label for="spTitle">TITLE *</label><input id="spTitle" class="field" name="title" value="${safe(dr.title||'')}" maxlength="100" required placeholder="Name your artwork"></div>
<div class="form-group"><label for="spPrice">PRICE (USD) *</label><input id="spPrice" class="field" name="price" type="number" min="1" max="100000" step="0.01" value="${dr.price||''}" required placeholder="250"></div>
<div class="form-group"><label for="spCategory">CATEGORY *</label><select id="spCategory" class="field" name="category">${CATEGORIES.map(function(c){return '<option'+(dr.category===c?' selected':'')+'>'+c+'</option>'}).join('')}</select></div>
<div class="form-group"><label for="spMedium">MEDIUM / MATERIALS *</label><input id="spMedium" class="field" name="medium" value="${safe(dr.medium||'')}" maxlength="90" required placeholder="Acrylic on canvas"></div>
<div class="form-group"><label for="spDims">DIMENSIONS *</label><input id="spDims" class="field" name="dimensions" value="${safe(dr.dimensions||'')}" maxlength="60" required placeholder="24 × 36 in"></div>
<div class="form-group"><label for="spEdition">EDITION *</label><select id="spEdition" class="field" name="edition">${['One of one','Edition of 5','Edition of 10','Edition of 25','Open edition'].map(function(e){return '<option'+(dr.edition===e?' selected':'')+'>'+e+'</option>'}).join('')}</select></div>
<div class="form-group"><label for="spKind">KIND *</label><select id="spKind" class="field" name="kind"><option value="ORIGINAL"${dr.kind==='ORIGINAL'?' selected':''}>Original — one of one</option><option value="PRINT"${dr.kind==='PRINT'?' selected':''}>Authorized print — printed by me, the artist</option></select></div>
<div class="form-group full"><label for="spDesc">TELL THE STORY</label><textarea id="spDesc" class="field" name="description" maxlength="900" placeholder="What inspired this piece? What should a buyer know?">${safe(dr.description||'')}</textarea></div>
<div class="form-group full"><label for="spAttest">YOUR ATTESTATION — YOUR OWN WORDS (OPTIONAL)</label><input id="spAttest" class="field" name="attest" value="${safe(dr.attest||'')}" maxlength="220" placeholder="I made this piece by hand, start to finish…">
<label class="id-check" for="spHuman"><input type="checkbox" id="spHuman" name="humanmade" required><span>I declare this work is human-made by me — no AI generation. This declaration rides on my listing exactly as recorded; PAIRED records it and does not independently verify it.</span></label></div>
<div class="full"><button class="primary" type="submit">CHOOSE DESTINATIONS →</button><p id="spMsg" style="margin-top:10px;line-height:1.6" role="alert"></p></div>
</form></div>`}
 else if(step===2){
  body=`<div class="panel"><h2 style="font-size:26px;margin-bottom:6px">CHOOSE DESTINATIONS.</h2><p class="sub" style="margin-bottom:16px">Publication is one switch; destinations are three more, and they move independently. A piece can hang in the Marketplace, pair with music in Sound, and enter drop events — any mix, changeable any time from My Pieces.</p>
<form id="studioDestForm"><div class="dest-grid">
<label class="dest-card"><input type="checkbox" name="destMarketplace" ${dr.destMarketplace===false?'':'checked'}><b>MARKETPLACE</b><span>The wall itself — your piece lists in Explore, searchable and saveable by every collector.</span></label>
<label class="dest-card"><input type="checkbox" name="destSound" ${dr.destSound?'checked':''}><b>SOUND PAIR</b><span>Offer this piece for pairing with a musician's track in PAIRED Sound — THE PAIR, two makers, one work. (The preview pairings themselves run on the demo catalog.)</span></label>
<label class="dest-card"><input type="checkbox" name="destDrop" ${dr.destDrop?'checked':''}><b>DROP EVENTS</b><span>Enter the piece for PAIRED's live drop rotation. Your entry is recorded on the piece and travels with it. (The preview rotation itself runs on the demo catalog.)</span></label>
</div><div class="actions" style="margin-top:18px"><button class="outline" type="button" data-action="studio-step" data-step="1">← BACK TO THE PIECE</button><button class="primary" type="submit">PREVIEW THE LISTING →</button></div></form></div>`}
 else if(step===3){
  let pv={id:'draft',artist:StudioDB.displayName(),title:dr.title||'Untitled',price:Number(dr.price)||0,category:dr.category||'Painting',medium:dr.medium||'',dimensions:dr.dimensions||'',edition:dr.edition||'One of one',kind:dr.kind||'ORIGINAL',description:dr.description||'',img:dr.img||null,bg:dr.bg||catBg(dr.category||'Painting'),attest:dr.attest||'',attested:true,artist2:''};
  body=`<div class="panel"><h2 style="font-size:26px;margin-bottom:6px">PREVIEW — AS BUYERS SEE IT.</h2><p class="sub" style="margin-bottom:16px">This is the listing, framed at phone width, before anyone else can see it. If it does not stop your own scroll, edit it until it does.</p>
<div class="phone-frame"><div class="detail-art" style="${pv.img?('background:'+catBg(pv.category)):artLook(pv)};height:340px">${pv.img?'<img class="art-photo" src="'+safe(pv.img)+'" alt="'+safe(pv.title)+'">':noImgArt(pv)}</div><div class="eyebrow" style="margin-top:16px">${safe(pv.category)} / Just listed</div><h1 style="font-family:'Syne',serif;font-size:34px;text-transform:uppercase;line-height:.98;margin:10px 0">${safe(pv.title)}</h1><div class="meta">An artwork by <strong style="color:#fff">${safe(pv.artist)}</strong></div><div class="detail-price paint" style="font-size:32px">${money(pv.price)}</div><p style="color:var(--muted);line-height:1.7">${safe(pv.description||'')}</p>${identityPanel(Object.assign({},pv,{artist:pv.artist}))}${buyBlock(pv)}</div>
<p class="track-line" style="text-align:center;margin-top:14px">Destinations: ${placeChips({placements:{marketplace:!!dr.destMarketplace,sound:!!dr.destSound,drop:!!dr.destDrop}},false)}</p>
<div class="actions" style="justify-content:center;margin-top:16px"><button class="outline" data-action="studio-step" data-step="2">← BACK TO DESTINATIONS</button><button class="primary" data-action="studio-publish">PUBLISH TO PREVIEW ✦</button></div>
<p class="form-note" style="text-align:center;margin-top:10px">Publishing here makes the piece live in this preview workspace — never a claim about the production platform.</p></div>`}
 else{
  body=`<div class="panel" style="text-align:center"><div class="eyebrow" style="color:var(--gold)">✦ On the wall</div><h2 style="font-size:30px;margin:10px 0">PUBLISHED TO PREVIEW.</h2><p class="sub" style="margin:0 auto 16px">Your piece is live in this workspace, in every destination you chose. Track its views, saves and inquiries from My Pieces — and manage it there any time.</p><div class="actions" style="justify-content:center"><a class="primary" href="#/studio" style="text-decoration:none">OPEN MY PIECES →</a><a class="outline" href="#/explore" style="text-decoration:none;display:inline-flex;align-items:center">SEE IT ON THE WALL</a><button class="outline" data-action="studio-draft-new">POST ANOTHER</button></div></div>`}
 return studioHero('post',su)+studioStepsBar(step)+body+'</div></section>'}
function studioEditPage(id){
 if(!PairedAuth.currentUser())return studioDoor();
 let su=get(STORE.signup,null);
 StudioDB.adoptPersona(su.username);
 let art=StudioDB.artworkById(id);
 if(!art||art.ownerKey!==StudioDB.myKey()){
  return studioHero('sell',su)+'<div class="panel"><h2 style="font-size:26px;margin-bottom:8px">NOT YOUR PIECE.</h2><p class="sub" style="margin-bottom:14px">This room edits only your own work — and this one is not in your studio. Transaction records are never touched by edits in any case: orders and saves keep their own history.</p><a class="primary" href="#/studio" style="text-decoration:none">BACK TO MY PIECES →</a></div></div></section>'}
 let dest=art.placements||{};
 return studioHero('sell',su)+`<div class="panel"><div class="eyebrow" style="color:var(--gold)">Manage</div><h2 style="font-size:28px;margin:8px 0">EDIT — ${safe(art.title.toUpperCase())}</h2><p class="sub" style="margin-bottom:16px">Edits move the listing, never its history: saves, orders and proposals that reference this piece keep their records exactly as they happened.</p>
<form id="studioEditForm" class="form-grid" data-id="${art.id}">
<div class="form-group"><label for="seTitle">TITLE *</label><input id="seTitle" class="field" name="title" value="${safe(art.title)}" maxlength="100" required></div>
<div class="form-group"><label for="sePrice">PRICE (USD) *</label><input id="sePrice" class="field" name="price" type="number" min="1" max="100000" step="0.01" value="${art.price}" required></div>
<div class="form-group"><label for="seMedium">MEDIUM / MATERIALS</label><input id="seMedium" class="field" name="medium" value="${safe(art.medium||'')}" maxlength="90"></div>
<div class="form-group"><label for="seDims">DIMENSIONS</label><input id="seDims" class="field" name="dimensions" value="${safe(art.dimensions||'')}" maxlength="60"></div>
<div class="form-group"><label for="seEdition">EDITION</label><select id="seEdition" class="field" name="edition">${['One of one','Edition of 5','Edition of 10','Edition of 25','Open edition'].map(function(e){return '<option'+(art.edition===e?' selected':'')+'>'+e+'</option>'}).join('')}</select></div>
<div class="form-group"><label for="seStatus">STATUS</label><select id="seStatus" class="field" name="status"><option value="published"${art.status==='published'?' selected':''}>Published to Preview</option><option value="unpublished"${art.status==='unpublished'?' selected':''}>Unpublished — off the wall, still yours</option><option value="archived"${art.status==='archived'?' selected':''}>Archived — saved copies keep an honest state</option></select></div>
<div class="form-group full"><label for="seDesc">THE STORY</label><textarea id="seDesc" class="field" name="description" maxlength="900">${safe(art.description||'')}</textarea></div>
<div class="form-group full"><span style="display:block;font-size:12px;font-weight:900;margin-bottom:8px;color:#dfd5ea">DESTINATIONS — INDEPENDENT OF STATUS</span><div class="dest-grid">
<label class="dest-card"><input type="checkbox" name="destMarketplace" ${dest.marketplace?'checked':''}><b>MARKETPLACE</b><span>Lists on the wall while published.</span></label>
<label class="dest-card"><input type="checkbox" name="destSound" ${dest.sound?'checked':''}><b>SOUND PAIR</b><span>Offered for pairing in PAIRED Sound.</span></label>
<label class="dest-card"><input type="checkbox" name="destDrop" ${dest.drop?'checked':''}><b>DROP EVENTS</b><span>Entered for live drop rotation.</span></label>
</div></div>
<div class="form-group full"><p class="form-note">✦ Human-made declaration on record for this piece — given when it was posted, carried verbatim: ${art.attest?'“'+safe(art.attest)+'”':'the standard declaration.'}</p></div>
<div class="full"><button class="primary" type="submit">SAVE CHANGES ✦</button> <a class="outline" href="#/studio" style="text-decoration:none;display:inline-flex;align-items:center;padding:15px 24px">BACK TO MY PIECES</a><p id="seMsg" style="margin-top:10px;line-height:1.6" role="alert"></p></div>
</form></div></div></section>`}
function artists(){let names=[...new Set(all().map(a=>a.artist))];let aq=(state.artistQuery||'').toLowerCase().replace('@','');let mem=get(STORE.directory,[]).filter(m=>(m.username||'').toLowerCase().replace('@','').includes(aq)||(m.bio||'').toLowerCase().includes(aq));let memHtml=mem.map(memberCard).join('');let shown=names.filter(n=>n.toLowerCase().includes(aq)||(USERNAMES[n]||'').includes(aq)||all().some(a=>a.artist===n&&a.category.toLowerCase().includes(aq)));return `<div class="page-hero" style="--ph:#FF5C8A"><div class="shell"><div class="eyebrow">Meet the humans behind the art</div><h1 class="page-title">CREATORS WITH <span class="paint">NO LIMITS.</span></h1><p class="sub" style="margin-top:12px">The paired artist network, person by person — every maker human, every name on the frame.</p></div></div><section class="section"><div class="shell"><div class="filters"><input class="field" id="searchArtist" value="${safe(state.artistQuery||'')}" placeholder="Search artists by name or @username…" aria-label="Search artists"></div>${(shown.length||mem.length)?'':'<div class="empty">No artists or members match that search yet — try another name.</div>'}<div class="art-grid">${shown.map((n,i)=>`<div class="panel">${USERNAMES[n]?'<a href="#/artist/'+USERNAMES[n]+'" aria-label="Meet '+safe(n)+'">'+avatarMono(n,'margin-bottom:15px')+'</a>':avatarMono(n,'margin-bottom:15px')}<h3>${USERNAMES[n]?'<a href="#/artist/'+USERNAMES[n]+'" style="color:inherit;text-decoration:none">'+safe(n)+'</a>':safe(n)}</h3>${USERNAMES[n]?'<p class="meta" style="color:var(--cyan);font-weight:700">@' + USERNAMES[n] + '</p>':''}<p class="meta">Independent artist · ${plural(all().filter(a=>a.artist===n).length,'artwork')}</p><div style="margin-top:6px">${ageBadge(AGES[n])}</div>${slotsChip(n)?'<div style="margin-top:8px">'+slotsChip(n)+'</div>':''}<div class="actions"><button class="outline" data-action="contact" data-artist="${safe(n)}">OPEN DEMO CHAT ✉</button><span class="meta" style="display:block;margin-top:6px">Local demonstration only. Messages are saved in this browser and are not delivered to the artist.</span>${followBtn(n)}<button class="outline" data-action="share-artist" data-artist="${safe(n)}">SHARE CARD ↗</button></div></div>`).join('')}${memHtml}</div></div></section>`}
/* FOUNDER (PAIRED, 2026-10-30) — one accountable human founder and one AI
   operations partner. Factual only. */
function founders(){return `<div class="page-hero founders-hero"><div class="shell"><div class="eyebrow">✦ The founder</div><h1 class="page-title">FOUNDER</h1><p class="sub">Founded by Jeremy “Chico” Mills, Founder &amp; CEO.</p></div></div><section class="section"><div class="shell"><div class="founders-grid"><div class="panel founder-card"><img class="founder-photo" src="assets/jeremy-mills.webp" alt="Jeremy Mills, Founder and CEO of PAIRED"><h3><a href="https://apexgrideng.com/about" target="_blank" rel="noopener" style="color:inherit;text-decoration:none">Jeremy “Chico” Mills</a></h3><p class="founder-role">Founder &amp; CEO</p><p style="font-style:italic;margin:2px 0 0">Serial entrepreneur · USAF veteran</p><p>Jeremy Mills is the founder and owner of 10+ companies, led by Apex Grid Engineering.</p><p>The accountable founder — he runs the business, the money, and the mission behind the marketplace, so artists can just make art. Painters, photographers, sculptors, illustrators, printmakers, fiber and digital artists all belong here: every piece human-made.</p></div><div class="panel ops-panel"><span class="founder-mark ops-medallion"><img src="assets/paired-mark.svg" alt="The PAIRED interlock — a brushstroke and a soundwave, locked together"></span><div><div class="eyebrow">The House Mark</div><h3>The Interlock</h3><p>The interlock is the house mark: a brushstroke and a soundwave — art and its pair, locked together. Every piece on this wall is human-made, and every artist here is met by a person, not a feed.</p></div></div></div><div class="panel" style="margin-top:22px;padding:34px;text-align:center"><h2 class="section-title" style="font-size:30px">ONE FOUNDER. <span class="paint">ONE STANDARD.</span></h2><p class="sub" style="max-width:640px;margin:10px auto 0">A founder and his machine. Nothing between artists and the people who love their work.</p><p style="margin:16px 0 0;font-size:17px"><b style="color:#fff">Human creativity. Human ownership. Intelligent operations.</b></p><p class="craft-sig" style="margin:18px 0 0;font-size:15px">Pairing people to the new world of art. ✦</p><p class="meta" style="margin-top:14px">Founded as Painted Python. The name grew up; the standard did not change.</p></div></div></section>`}
function noTrapPromise(){return `<div class="promise-bar"><span class="promise-mark">✦ THE NO-TRAP PROMISE</span><p>Join in a tap. <b>Cancel in two taps</b> — from your account, any time. No emails, no phone calls, no guilt trips. Stated up front, because that is where a promise belongs.</p></div>`}
function etsyComparePanel(){return `<div class="panel etsy-panel"><div class="eyebrow">Why not Etsy</div><h3 style="margin-bottom:8px">RUN A $200 SALE THROUGH BOTH STACKS.</h3><p class="sub" style="margin-bottom:14px">One honest fee, or a stack of separate ones. These are the published components on their side and the whole story on ours — the math does the talking.</p><div class="stack-cols"><div class="stack-col"><h4>ETSY — FEE BY FEE</h4><ul><li><b>6.5% transaction fee</b> on every sale</li><li><b>Payment processing</b> charged on every order</li><li><b>A listing fee</b> for every item you post</li><li><b>Offsite Ads fees</b> where they apply, on top of the rest</li></ul><p class="meta">Separate fees, each leaving the artist’s pocket on its own schedule.</p></div><div class="stack-col ours"><h4>PAIRED — ONE FEE</h4><ul><li><b>One platform fee:</b> ${TIER_DATA.map(function(t){return t.fee+'%'}).join(' / ')} by tier — nothing stacked on it</li><li>You keep <b>${TIER_DATA.map(function(t){return '$'+t.keep200}).join(' / ')}</b> on a $200 sale, after platform fee</li><li>Processing shown at checkout, before it costs you anything</li><li>No listing fees — and no ad program you are forced to buy</li></ul><p class="meta">The founder set these fees low on purpose, and printed them where everyone can read them.</p></div></div></div>`}
function feeQuestionPanel(){return `<div class="panel" style="margin-top:20px"><div class="eyebrow">Fee scenarios · one $200 sale</div><h3 style="margin-bottom:8px">THE $200 QUESTION</h3><p class="sub" style="margin-bottom:14px">You sold your art for $200. How much actually stays with you?</p><div class="stack-cols"><div class="stack-col ours"><h4>PAIRED — ONE PLATFORM FEE</h4><ul>${TIER_DATA.map(t=>'<li>PAIRED '+t.name+' — you keep <b>$'+t.keep200+'</b> ('+t.fee+'% platform fee)</li>').join('')}</ul><p class="meta">One fee per sale, set by tier — the whole story, printed up front.</p></div><div class="stack-col"><h4>ETSY — FEE SCENARIOS</h4><ul><li>Etsy, standard US sale — <b>$180.55</b> stays (9.73% in stated fees)</li><li>Etsy, if the sale is attributed to Offsite Ads at the mandatory 12% tier — <b>$156.55</b> stays</li><li>Etsy, Offsite Ads at the 15% tier — <b>$150.55</b> stays</li></ul><p class="meta">Three stated-fee scenarios for the same $200 sale — the basis for each is printed below.</p></div></div><p class="meta" style="margin-top:12px">Comparison basis: the Etsy figures include Etsy's stated US transaction fee (6.5%), payment processing (3% + $0.25), and one $0.20 listing fee on a $200 item. PAIRED figures deduct only the stated platform percentage. Payment processing, membership charges, taxes, shipping, and refunds are excluded and will change actual proceeds. Offsite Ads fees apply only to attributed sales; the 12% tier is mandatory for shops over $10,000 in prior-365-day Etsy sales.</p></div>`}
function membership(){return `<div class="page-hero grotto-hero"><div class="shell"><div class="eyebrow">Grow on your own terms</div><h1 class="page-title">CLAIM YOUR <span class="paint">CREATIVE SPACE.</span></h1><p class="sub">Collectors: Inner Circle — ${SERPENT_CIRCLE.price}/mo for early drops, first commission slots, and the collection vault.</p></div></div><section class="section"><div class="shell">${noTrapPromise()}<div class="why-block">${whyInner()}</div><div class="membership">${TIER_DATA.map(t=>tierCard(t,true)).join('')}</div><p class="meta" style="margin:14px 0 0">Every keep figure on this page is after platform fee · processing shown at checkout — no surprises, ever.</p><div class="panel compare-panel"><div class="eyebrow">Side by side</div><h3 style="margin-bottom:10px">THE SAME HOUSE, THREE DOORS.</h3>${compareTable()}<p class="meta" style="margin-top:10px">Fees are the founder’s, locked 2026-10-23. Monthly, or pay in full for a year at about 10% less — every plan runs through the same secure checkout, in our name only.</p></div><div class="panel" style="margin:20px 0 0;border:2px solid #7a3cff"><div class="eyebrow">✦ The Founding 100</div><h3 style="margin-bottom:6px">FOUNDING ARTISTS LOCK PAIRED AT $${FOUNDING_PRICE}/MO — FOR ${FOUNDING_MONTHS} MONTHS.</h3><p class="sub" style="margin-bottom:12px">The first 100 artists to build this house keep Paired at $${FOUNDING_PRICE}/month locked for two years (standard ${TIER_DATA[1].price}), wear the Founding Paired badge forever, and save ${money(FOUNDING_LOCK_SAVE)} across the lock. ${foundingMembershipLine()}</p><a class="primary" href="#/founding100" style="text-decoration:none;display:inline-flex;align-items:center">SEE THE FOUNDING 100 →</a></div></div></section><section class="section alt"><div class="shell two-col" style="align-items:start"><div><div class="eyebrow">✦ For collectors</div><h2 class="section-title">THE INNER <span class="paint">CIRCLE.</span></h2><p class="sub" style="margin-bottom:12px">For the collectors who want to be in the room before the door opens. The Circle is how you collect first, commission first, and keep everything you gather in one beautiful room.</p><p class="sub" style="margin-bottom:16px">Buying and messaging stay <b style="color:#fff">free for everyone, always</b> — the Circle never sells the basics. It sells first looks.</p><div class="amount" style="font-size:42px;font-weight:900">${SERPENT_CIRCLE.price}<span style="font-size:14px;font-weight:500;color:var(--muted)"> / month</span></div><div class="actions" style="margin-top:14px">${MEMBER_LINKS['Inner Circle']?`<a class="primary" href="${safe(MEMBER_LINKS['Inner Circle'])}" target="_blank" rel="noopener">JOIN THE CIRCLE ↗</a><p class="buy-disclosure">Your card statement will show APEX GRID ENG. Payments are processed by Apex Grid Engineering PLLC (interim, until Paired’s own entity stands).</p><p style="margin-top:8px"><a class="text-link" href="${safe(MEMBER_LINKS_ANNUAL['Inner Circle'])}" target="_blank" rel="noopener">OR PAY IN FULL — $86.29/YEAR (SAVE ~10%) ↗</a></p>`:`<button class="primary" data-action="tier" data-tier="Inner Circle">JOIN THE CIRCLE ↗</button>`}</div><p class="meta" style="margin-top:10px">Cancel in two taps — the same promise as every tier in this house.</p></div><div class="panel circle-panel"><div class="eyebrow">What the Circle holds</div><ul class="circle-list"><li><b>Early drop access</b><span>Circle collectors walk into every drop before the public line forms.</span><em class="launch-tag">Arrives when drops open</em></li><li><b>First shot at commission slots</b><span>When an artist opens commission slots, the Circle is asked first — before the slot ever reaches the wall.</span><em class="launch-tag">Not yet live</em></li><li><b>The Collection Vault</b><span>Every piece you collect, gathered in one room with its artist and its story — your collection, telling its story back to you.</span><em class="launch-tag">Not yet live</em><a class="text-link" href="#/saved">YOUR SAVED PIECES LIVE HERE TODAY →</a></li></ul><p class="meta" style="margin-top:6px">The vault opens with the production launch. Until then, everything you save waits for you under Saved — nothing is lost, nothing is promised early.</p></div></div></section><section class="section"><div class="shell">${etsyComparePanel()}<div class="notice">Memberships are live — joining takes you to secure checkout. Art purchases open artist by artist as listings activate; the pieces shown today are examples, and examples never sell. Keep figures are after platform fee — processing shown at checkout — no surprises, ever.</div></div></section>`}
function messages(){if(!PairedAuth.currentUser())return signInGate('messages');let inbox=get(STORE.messages,{});let contacts=[...new Set([...all().map(a=>a.artist),...Object.keys(inbox)])];if(!contacts.includes(state.chatTo))state.chatTo=contacts[0]||'Artist';let msgs=inbox[state.chatTo]||[];let propNow=latestProposal(state.chatTo);let propZone='<div class="prop-zone">'+(propNow?proposalCard(propNow):'')+proposalBuilder(!!propNow)+'</div>';let minorChat=isMinorArtist(state.chatTo);let chatBody=minorChat?guardPanel(state.chatTo):(propZone+`<div class="chat-history">${msgs.length?msgs.map(m=>`<div class="bubble mine">${safe(m.text)}</div>`).join(''):'<div class="empty">Start a conversation about an artwork, a commission, or the creative process.</div>'}</div><form id="chatForm" class="chat-compose"><input class="field" name="text" placeholder="Ask about artwork or a commission…" required maxlength="1000"><button class="primary" type="submit">SEND ↗</button></form>`);return `<div class="page-hero" style="--ph:#39D0C4"><div class="shell"><div class="eyebrow">Art starts the conversation</div><h1 class="page-title">TALK TO THE <span class="paint">CREATOR.</span></h1><p class="sub">Local demonstration inbox. Messages are stored only in your browser and are not delivered to real artists.</p></div></div><section class="section"><div class="shell"><div class="chat-layout"><aside class="chat-list"><p class="eyebrow">ARTIST CONVERSATIONS</p><div class="chat-rail">${contacts.map(n=>`<button class="chat-contact ${n===state.chatTo?'active':''}" data-action="chat" data-artist="${safe(n)}">◉ &nbsp; ${safe(n)}</button>`).join('')}</div></aside><div class="chat-main"><div style="padding:19px;border-bottom:1px solid #43364f;font-weight:900">✉ ${safe(state.chatTo)} <small class="meta"> · DEMO CHAT</small></div>${minorChat?'':'<div class="notice" style="margin:14px 19px 0">You\'re opening a demonstration conversation. Anything you write stays in this browser and will not be sent to the artist.</div>'}${chatBody}</div></div></div></section>`}
function basket(){let ids=cart();let legacyPanel='';let trackIds=ids.filter(function(id){return TRACKS.some(function(t){return String(t.id)===String(id)})});if(trackIds.length){ids=ids.filter(function(id){return trackIds.indexOf(id)<0});set(STORE.cart,ids);legacyPanel=soundLegacyPanel()}let items=ids.map(id=>all().find(a=>a.id===id)).filter(Boolean);return `<div class="page-hero" style="--ph:#FFB84D"><div class="shell"><div class="eyebrow">Your next discoveries</div><h1 class="page-title">YOUR <span class="paint">CART.</span></h1></div></div><section class="section fill"><div class="shell checkout-rows">${legacyPanel}<div class="panel">${items.length?items.map(a=>`<div class="list-row"><div class="list-thumb" style="${artLook(a)}">${a.img?'<img src="'+safe(a.img)+'" alt="">':noImgArt(a)}</div><div class="list-info"><strong>${safe(a.title)}</strong><small>${safe(a.artist)} · ${money(a.price)}</small></div><button class="mini-btn" data-action="remove" data-id="${a.id}">REMOVE</button></div>`).join(''):'<div class="empty">Your cart is empty — and ready for a little creative chaos. <a href="#/explore" class="text-link">Discover art →</a></div>'}</div>${items.length?`<div class="checkout-total"><span>Estimated subtotal</span><span>${money(items.reduce((s,a)=>s+a.price,0))}</span></div><div class="notice">Shipping, taxes, stock verification, fees, and real payment processing are not implemented.</div><button class="primary" data-action="checkout">CHECKOUT DEMO ↗</button>`:''}</div></section>`}
function notFound(){let p=all()[7]||SEED[0];return `<div class="page-hero" style="--ph:#8B7CFF"><div class="shell"><div class="eyebrow">Off the map</div><h1 class="page-title">NOT FOUND.</h1><p class="sub">This trail ends here — but the wall does not. Start from a real piece, or put the piece you want on the Board and let the artists come to you.</p><div class="actions" style="margin-top:16px"><a class="primary" href="#/explore" style="text-decoration:none">EXPLORE ART ↗</a><a class="outline" href="#/board" style="text-decoration:none;display:inline-flex;align-items:center">COMMISSION BOARD ↗</a><a class="outline" href="#/" style="text-decoration:none;display:inline-flex;align-items:center">BACK TO PAIRED</a></div></div></div><section class="section"><div class="shell"><div class="section-top"><div><div class="eyebrow">Start here</div><h2 class="section-title">ONE REAL <span class="paint">PIECE.</span></h2></div></div><div class="art-grid">${artCard(p)}</div></div></section>`}

const AGES={'Nova Reyes':24,'Sam Rivera':31,'River Quinn':28,'Kai Santos':17,'Ari Moon':22,'Jules Carter':26,'Milo Banks':35,'Eli Morgan':29};
const VERIFIED_ARTISTS=['Nova Reyes','Eli Morgan','Jules Carter','Kai Santos','Ari Moon','Milo Banks','Sam Rivera','River Quinn'];
function artistVerified(n){if(VERIFIED_ARTISTS.indexOf(n)>=0)return true;try{return (get('paired-verified-artists',[])||[]).indexOf(n)>=0}catch(e){return false}}
function hmMark(a){return artistVerified(a.artist)?'<span class="hm-mark">\u2714 VERIFIED HUMAN-MADE</span>':''}
function studioSlot(a){let p=a&&a.process;if(!p||!p.length)return '';let items=p.map(function(x){return typeof x==='string'?'<p class="studio-note">'+safe(x)+'</p>':'<img class="studio-photo" src="'+safe(x.img||'')+'" alt="In the studio \u2014 process evidence shared by the artist" loading="lazy">'}).join('');return '<div class="studio-slot"><div class="eyebrow" style="margin-bottom:10px">From the studio</div>'+items+'<p class="id-attest-note">Process evidence shared by the artist and kept on this listing\u2019s record.</p></div>'}
const USERNAMES={'Nova Reyes':'novareyes','Sam Rivera':'samrivera','River Quinn':'riverquinn','Kai Santos':'kaisantos','Ari Moon':'arimoon','Jules Carter':'julescarter','Milo Banks':'milobanks','Eli Morgan':'elimorgan'};
function ageBadge(age,big){if(age===null||age===undefined||isNaN(age))return '';let extra=big?'font-size:13px;padding:7px 13px;':'';if(age<18)return '<span class="badge" style="background:#14507a;color:#bfe3ff;'+extra+'">🛡 MINOR · 13–17</span>';return '<span class="badge" style="background:#3a3f4a;color:#e6ebf2;'+extra+'">🛡 ADULT · 18+</span>'}
function foundingArtists(){let names=[...new Set(all().map(a=>a.artist))].sort((a,b)=>a.localeCompare(b));let cards=names.map((n)=>{let pieces=all().filter(a=>a.artist===n);return '<div class="panel">'+(USERNAMES[n]?'<a href="#/artist/'+USERNAMES[n]+'" aria-label="Meet '+safe(n)+'">'+avatarMono(n,'margin-bottom:15px')+'</a>':avatarMono(n,'margin-bottom:15px'))+'<h3>'+(USERNAMES[n]?'<a href="#/artist/'+USERNAMES[n]+'" style="color:inherit;text-decoration:none">'+safe(n)+'</a>':safe(n))+'</h3>'+(USERNAMES[n]?'<p class="meta" style="color:var(--cyan);font-weight:700">@'+safe(USERNAMES[n])+'</p>':'')+'<p class="meta">Founding artist \u00b7 '+plural(pieces.length,'artwork')+' in the demo catalog</p><div style="margin-top:6px">'+ageBadge(AGES[n])+'</div>'+(slotsChip(n)?'<div style="margin-top:8px">'+slotsChip(n)+'</div>':'')+'<div class="actions"><button class="outline" data-action="contact" data-artist="'+safe(n)+'">OPEN DEMO CHAT \u2709</button><span class="meta" style="display:block;margin-top:6px">Local demonstration only. Messages are saved in this browser and are not delivered to the artist.</span>'+followBtn(n)+'</div></div>'}).join('');return '<div class="page-hero" style="--ph:#FFD166"><div class="shell" style="display:flex;gap:26px;align-items:center;flex-wrap:wrap"><div style="flex:1;min-width:270px"><div class="eyebrow">The founding artists</div><h1 class="page-title">FOUNDING <span class="paint">ARTISTS</span></h1><p class="sub">A curated introduction to PAIRED\'s founding artists.</p><p class="sub" style="margin-top:10px">No artwork sales have occurred yet. No seller performance data exists. These are founding artists.</p></div><img class="hero-mark" src="assets/paired-mark.svg" alt="The PAIRED interlock mark"></div></div><section class="section" style="padding-top:26px"><div class="shell"><div class="art-grid">'+cards+'</div></div></section>'}

const CATEGORIES=['Painting','Digital Art','Illustration','Drawing & Sketch','Photography','Sculpture','Mixed Media','Collage','Printmaking','Prints & Posters','Ceramics','Textile & Fiber Art','Glass Art','Wood Art','Metal Art','Resin Art','Paper Art','Calligraphy & Lettering','Street Art & Murals','Tattoo Flash','Custom Portraits','Pet Portraits','Anime & Manga Style','3D & CGI Art','Cosplay','Pottery','Character Design','Commissions','Outfit Design'];
/* E3 brief-field audit fix (v61): a real commission brief carries four
   things — subject, size, budget band, deadline. Bands are how buyers
   actually think; each band's representative figure keeps every existing
   Budget display working, and briefBudgetLine prefers the band label. */
const BUDGET_BANDS=[{label:'Under $150',rep:120},{label:'$150 – $300',rep:225},{label:'$300 – $600',rep:450},{label:'$600 – $1,200',rep:900},{label:'$1,200 and up',rep:1500}];
function briefBudgetLine(b){if(!b)return'';return b.budgetBand?('Budget band '+b.budgetBand):('Budget '+money(b.budget))}
const BRIEF_SEED=[
{id:'ex1',title:"A portrait of my sister, mid-laugh",buyer:'Maya R.',category:'Custom Portraits',budget:300,timeline:'By early December — it is a birthday gift',details:"My sister never sits still, so this would be painted from photos I will share in our thread. I want the joy to be the whole point — bright, warm, unmistakably her.",pitches:3},
{id:'ex2',title:'A desert night piece for my studio wall',buyer:'Jordan T.',category:'Painting',budget:450,timeline:'Within a month',details:"One large canvas for the wall behind my desk. Saguaro silhouettes, a huge moon, deep blues. I will send photos of the room and the light so it fits the space.",pitches:5},
{id:'ex3',title:'My senior dog, dignified and slightly grumpy',buyer:'Priya K.',category:'Pet Portraits',budget:180,timeline:'No rush — when it is right',details:"Biscuit is fourteen, half-blind, and entirely convinced he owns the house. I want a portrait that keeps the grump and the sweetness in equal measure.",pitches:7},
{id:'ex4',title:'Album cover for an indie EP',buyer:'Alex M.',category:'Digital Art',budget:250,timeline:'Three weeks',details:"Five songs about leaving a small town. I need cover art that feels like a bus window at dawn — hopeful, a little lonely. Square format, text-free so I can add the title.",pitches:4},
{id:'ex5',title:'A flash sheet of moths and moons',buyer:'Lee C.',category:'Tattoo Flash',budget:150,timeline:'Within a month',details:"Six to eight designs: death's-head moths, crescent moons, tiny stars. Clean lines, black ink, palm-sized. It is my first flash sheet request — be kind and be bold.",pitches:2},
{id:'ex6',title:'Four mugs that feel like river stones',buyer:'Robin D.',category:'Ceramics',budget:220,timeline:'1–3 months',details:"A set of four handmade mugs, smooth and weighty like stones from a riverbed. Earth tones, no two exactly alike. They are a gift for my sister's coffee ritual.",pitches:1},
{id:'ex7',title:'A mural for a community garden fence',buyer:'Kit A.',category:'Street Art & Murals',budget:900,timeline:'Spring, weather permitting',details:"Thirty feet of fence at our neighborhood garden. Vegetables, bees, and one enormous sunflower. The garden committee pays — I am the messenger and the tomato grower.",pitches:6},
{id:'ex8',title:'Spot illustrations for a children’s poem book',buyer:'Jo F.',category:'Illustration',budget:600,timeline:'Two months',details:"Twelve small spot illustrations for a book of gentle poems — a fox, a kettle, a very small boat. Whimsical but never saccharine. I will share the poems in our thread.",pitches:0}
];
function briefPitches(b){return b.pitches||0} /* v89: the count is what the record says. The old pitchbonus term let a visitor's own PITCH tap inflate the number shown on a brief — removed; nothing is pitched through the Board yet. */
function allBriefs(){return [...get(STORE.briefs,[]),...BRIEF_SEED]}
function wallBriefs(){return BRIEF_SEED} /* v89: the public wall carries the labeled example briefs only. A visitor's own briefs are private drafts (STORE.briefs) and render in the board's drafts section — never as public listings. Live engine briefs render through boardServer(). allBriefs() still feeds the proposal builder's brief picker, where referencing a draft is honest. */
function openThread(name){let box=get(STORE.messages,{});if(!box[name]){box[name]=[];set(STORE.messages,box)}state.chatTo=name}
function pitchBrief(bid,buyer){state.propBriefId=bid;state.propDraft=null;openThread(buyer)} /* v89: opening a brief prepares a private proposal draft in the thread — no count moves and no pitch "lands" anywhere. */
const TIER_FEES=Object.fromEntries(TIER_DATA.map(t=>[t.name,t.fee]));
const FEE_LABEL='after platform fee · processing shown at checkout';
function currentArtistTier(){let srv=pairedServerTier();if(srv)return srv;let su=get(STORE.signup,{});return (su&&TIER_FEES[su.tier]!=null)?su.tier:'Solo'}
function proposalMath(items,offered,selected,mult,tier){let base=(items||[]).reduce((s,i)=>s+(Number(i.price)||0),0);let sel=selected||{};let off=offered||{};let m=Number(mult)||2;let rush=(off.rush&&sel.rush)?base:0;let privacy=(off.privacy&&sel.privacy)?Math.round(base*50)/100:0;let commercial=(off.commercial&&sel.commercial)?Math.round(base*(m-1)*100)/100:0;let total=Math.round((base+rush+privacy+commercial)*100)/100;let rate=TIER_FEES[tier]!=null?TIER_FEES[tier]:8;let fee=Math.round(total*rate)/100;let keep=Math.round((total-fee)*100)/100;return{base:base,rush:rush,privacy:privacy,commercial:commercial,total:total,rate:rate,fee:fee,keep:keep,mult:m}}
function getProposals(contact){let allP=get(STORE.proposals,{});return allP[contact]||[]}
function latestProposal(contact){let l=getProposals(contact);return l.length?l[l.length-1]:null}
function saveProposal(p){let allP=get(STORE.proposals,{});let l=allP[p.contact]||[];let ix=l.findIndex(x=>x.id===p.id);if(ix>=0)l[ix]=p;else l.push(p);allP[p.contact]=l;set(STORE.proposals,allP)}
function allProposalsFlat(){let allP=get(STORE.proposals,{});let out=[];Object.keys(allP).forEach(k=>{(allP[k]||[]).forEach(p=>out.push(p))});return out}
const STAGES=['PROPOSED','ACCEPTED','IN PROGRESS','DELIVERED','COMPLETE'];
function stageRail(p){if(!p)return '';if(p.status==='DECLINED')return '<div class="stage-rail"><span class="stage closed">✕ DECLINED — COMMISSION CLOSED</span></div>';let cur=p.status==='COUNTERED'?'PROPOSED':p.stage;let ix=STAGES.indexOf(cur);return '<div class="stage-rail" aria-label="Commission stage">'+STAGES.map((s,i)=>'<span class="stage '+(i<ix?'done':i===ix?'now':'')+'">'+(i<ix?'✓ ':'')+s+'</span>'+(i<STAGES.length-1?'<span class="stage-arrow">→</span>':'')).join('')+'</div>'}
const SLOT_SEED={'Nova Reyes':{total:4,used:2},'Sam Rivera':{total:5,used:4},'River Quinn':{total:3,used:1},'Kai Santos':{total:4,used:3},'Ari Moon':{total:4,used:1},'Jules Carter':{total:3,used:2},'Milo Banks':{total:5,used:2},'Eli Morgan':{total:3,used:0}};
function slotsFor(name){let seed=SLOT_SEED[name];if(!seed)return null;let accepted=allProposalsFlat().filter(p=>p.artist===name&&['ACCEPTED','IN PROGRESS','DELIVERED','COMPLETE'].indexOf(p.stage)>=0).length;let used=Math.min(seed.total,seed.used+accepted);return{total:seed.total,used:used,open:seed.total-used}}
function slotsChip(name){let s=slotsFor(name);if(!s)return '';if(s.open>0)return '<span class="chip slots-chip">✦ '+s.open+' of '+s.total+' commission slots open</span>';return '<span class="chip slots-chip full">✦ Queue full — waitlist open</span>'}
function propDraft(){if(!state.propDraft)state.propDraft={labels:['',''],prices:['',''],days:14,revisions:2,revNote:'',briefId:state.propBriefId||'',rush:false,privacy:false,commercial:false,mult:'2.5',artist:''};if(state.propBriefId&&!state.propDraft.briefId)state.propDraft.briefId=state.propBriefId;return state.propDraft}
function harvestPropDraft(){let d=propDraft();let labels=document.querySelectorAll('[data-prop-label]');if(labels&&labels.length){d.labels=[];d.prices=[];labels.forEach(function(el){d.labels.push(el.value||'')});document.querySelectorAll('[data-prop-price]').forEach(function(el){d.prices.push(el.value||'')})}let g=function(id){let el=document.getElementById(id);return el?el.value:null};let v;if((v=g('pArtist'))!==null&&v!==undefined)d.artist=v;if((v=g('pBrief'))!==null&&v!==undefined)d.briefId=v;if((v=g('pDays'))!==null&&v!==undefined)d.days=v;if((v=g('pRevisions'))!==null&&v!==undefined)d.revisions=v;if((v=g('pRevNote'))!==null&&v!==undefined)d.revNote=v;if((v=g('pMult'))!==null&&v!==undefined)d.mult=v;let c=function(id){let el=document.getElementById(id);return el?!!el.checked:null};let cv;if((cv=c('pRush'))!==null)d.rush=cv;if((cv=c('pPrivacy'))!==null)d.privacy=cv;if((cv=c('pCommercial'))!==null)d.commercial=cv;return d}
function proposalCard(p){if(!p)return '';let m=proposalMath(p.items,p.offered,p.selected,p.mult,p.tier);let addonRow=function(kind,label,amt,note){if(!p.offered[kind])return '';let on=!!p.selected[kind];return '<div class="prop-addon"><div><b>'+label+'</b> <span class="meta">'+note+'</span></div><div class="prop-addon-r"><b>'+(amt?money(amt):'—')+'</b><span class="meta">'+(on?'included in this draft':'offered in this draft')+'</span></div></div>'};return '<div class="proposal-card"><div class="prop-head"><b>✦ PRIVATE PROPOSAL DRAFT</b><span class="badge">NOT SENT — ON THIS DEVICE ONLY</span></div><p class="meta" style="margin:8px 0">For: <b style="color:#fff">'+safe(p.briefTitle)+'</b> · Artist: <b style="color:#fff">'+safe(p.artist)+'</b> · Private draft — the buyer has not received it. No payment moves here.</p><div class="prop-items">'+p.items.map(i=>'<div class="prop-item"><span>'+safe(i.label)+'</span><b>'+money(i.price)+'</b></div>').join('')+'<div class="prop-item subtotal"><span>Base</span><b>'+money(m.base)+'</b></div></div>'+addonRow('rush','✦ RUSH',m.rush,'+100% of base — jumps the queue')+addonRow('privacy','✦ PRIVACY',m.privacy,'+50% of base — never posted publicly')+addonRow('commercial','✦ COMMERCIAL USE',m.commercial,'×'+m.mult+' of base (license uplift shown)')+'<div class="prop-total"><span>TOTAL</span><b>'+money(m.total)+'</b></div><p class="prop-fee">Platform fee '+m.rate+'% ('+safe(p.tier)+'): '+money(m.fee)+' — artist keeps '+money(m.keep)+' '+FEE_LABEL+'</p><p class="meta">◷ Delivery estimate: '+p.days+' days · ✦ Revisions: '+p.revisions+' round'+(Number(p.revisions)===1?'':'s')+(p.revNote?' — '+safe(p.revNote):'')+'</p><p class="meta">This is a private draft saved on this device. It has not been sent, and no commission state exists for it — sending opens when PAIRED\'s connected intake is ready.</p></div>'}
/* v89: proposalCard renders a PRIVATE DRAFT, whatever stage a pre-cure
   record carries. The stage rail, the ACCEPT / COUNTER / DECLINE buttons,
   the stage-advance buttons and the buyer-side add-on toggles are gone:
   they acted out a transaction no system performed. proposalMath is
   unchanged — the draft's own numbers were always real arithmetic. */
function proposalBuilder(hasProp){let d=propDraft();let briefs=allBriefs();let artistDefault=d.artist||(USERNAMES[state.chatTo]?state.chatTo:(get(STORE.signup,{}).username||''));let rows=d.labels.map((l,i)=>'<div class="form-group"><label>LINE ITEM '+(i+1)+'</label><input class="field" data-prop-label value="'+safe(l)+'" placeholder="e.g. Full-body character, colored" maxlength="90"></div><div class="form-group"><label>PRICE (USD)</label><input class="field" data-prop-price type="number" min="1" max="100000" step="0.01" value="'+safe(d.prices[i]||'')+'" placeholder="150"></div>').join('');let form='<form id="proposalForm" class="form-grid"><div class="form-group full"><p class="form-note" style="margin:0">Build your proposal, organize your pricing, and save your work privately. This draft has not been sent to the buyer.</p></div><div class="form-group"><label for="pArtist">ARTIST NAME</label><input id="pArtist" class="field" value="'+safe(artistDefault)+'" maxlength="70" placeholder="The artist making this offer"></div><div class="form-group"><label for="pBrief">FOR WHICH BRIEF?</label><select id="pBrief" class="field"><option value="">Custom commission (no brief)</option>'+briefs.map(b=>'<option value="'+safe(b.id)+'"'+(String(b.id)===String(d.briefId)?' selected':'')+'>'+safe(b.title)+'</option>').join('')+'</select></div>'+rows+'<div class="full actions" style="margin:0"><button type="button" class="mini-btn" data-action="prop-add-row">+ ADD LINE ITEM</button>'+(d.labels.length>1?'<button type="button" class="mini-btn" data-action="prop-remove-row">− REMOVE LAST ITEM</button>':'')+'</div><div class="form-group"><label for="pDays">DELIVERY ESTIMATE (DAYS)</label><input id="pDays" class="field" type="number" min="1" max="365" value="'+safe(d.days)+'"></div><div class="form-group"><label for="pRevisions">REVISION ROUNDS INCLUDED</label><input id="pRevisions" class="field" type="number" min="0" max="20" value="'+safe(d.revisions)+'"></div><div class="form-group full"><label for="pRevNote">WHAT COUNTS AS A REVISION?</label><input id="pRevNote" class="field" value="'+safe(d.revNote)+'" maxlength="200" placeholder="e.g. Pose and palette changes count; a new character is a new item"></div><div class="form-group full"><label>STANDARD ADD-ONS TO OFFER</label><div class="prop-offers"><label><input type="checkbox" id="pRush"'+(d.rush?' checked':'')+'> ✦ Rush (+100% of base)</label><label><input type="checkbox" id="pPrivacy"'+(d.privacy?' checked':'')+'> ✦ Privacy (+50% of base)</label><label><input type="checkbox" id="pCommercial"'+(d.commercial?' checked':'')+'> ✦ Commercial use (×2–3 of base)</label></div></div><div class="form-group"><label for="pMult">COMMERCIAL MULTIPLIER</label><select id="pMult" class="field"><option'+(String(d.mult)==='2'?' selected':'')+'>2</option><option'+(String(d.mult)==='2.5'?' selected':'')+'>2.5</option><option'+(String(d.mult)==='3'?' selected':'')+'>3</option></select></div><div class="form-group"><label>YOUR TIER (FEE SHOWN BEFORE ACCEPTANCE)</label><p class="form-note" style="margin:0">'+safe(currentArtistTier())+' — '+TIER_FEES[currentArtistTier()]+'% platform fee. Your fee and what you would keep, shown plainly — this draft is private; the buyer does not see it.</p></div><div class="full"><button class="primary" type="submit">Save private proposal</button><p id="propMsg" style="margin-top:10px;line-height:1.6" role="alert"></p><p class="form-note">Private draft — saved on this device only; the buyer has not received it. Proposal text passes the same safety screen as bios.</p></div></form>';if(hasProp)return '<details class="prop-builder"><summary>✦ PREPARE ANOTHER PROPOSAL DRAFT</summary>'+form+'</details>';return '<div class="prop-builder open"><h3 style="margin:0 0 4px">PREPARE YOUR ARTIST PROPOSAL</h3><p class="meta" style="margin-bottom:14px">Build your proposal, organize your pricing, and save your work privately. This draft has not been sent to the buyer.</p>'+form+'</div>'}
function briefCard(b,inWorld){let n=briefPitches(b);let sm=strongMatches(b);let matchRow=sm.length?'<div class="match-row"><span class="match-k">✦ STRONG MATCH — ARTISTS IN '+safe(b.category).toUpperCase()+'</span><div class="match-list">'+sm.map(function(nm){return '<span class="match-chip"><span class="match-mono">'+safe(monogram(nm))+'</span><b>'+safe(nm)+'</b><button class="mini-btn" data-action="contact" data-artist="'+safe(nm)+'">OPEN DEMO CHAT ✉</button><span class="meta" style="display:block;margin-top:6px">Local demonstration only. Messages are saved in this browser and are not delivered to the artist.</span></span>'}).join('')+'</div></div>':'';return `<article class="panel brief-card"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span class="chip">✦ ${safe(b.category)}</span>${b.mine?'<span class="badge" style="background:#39284b;color:#e9daf5">PRIVATE DRAFT</span>':'<span class="badge">EXAMPLE BRIEF</span>'}${inWorld?'<span class="badge world-badge">✦ MATCHES YOUR CATEGORIES</span>':''}${b.type==='surprise'?'<span class="badge surprise-badge">✦ SURPRISE ME · FIXED · NO REVISIONS</span>':''}</div><h3>${safe(b.title)}</h3><div class="brief-meta"><span class="chip">${briefBudgetLine(b)}</span><span class="chip">◷ ${safe(b.timeline)}</span>${b.size?'<span class="chip">▣ Size: '+safe(b.size)+'</span>':''}${b.deadline?'<span class="chip">Needed by '+safe(b.deadline)+'</span>':''}${deliverableChip(b)}${b.type==='surprise'?'<span class="chip">✦ Artist has creative freedom</span>':''}</div><p class="brief-details">${safe(b.details)}</p>${matchRow}<div class="brief-foot"><div class="brief-buyer"><div class="brief-avatar">${safe((b.buyer||'C').charAt(0))}</div><div><b style="color:#fff">${safe(b.buyer)}</b><p class="meta">Collector · ${n} pitch${n===1?'':'es'} so far</p></div></div>${b.mine?'<span class="meta">Private draft — saved on this device only</span>':`<button class="outline" data-action="pitch" data-artist="${safe(b.buyer)}" data-brief="${safe(b.id)}">PREPARE A PROPOSAL ✉</button>`}</div></article>`}
function briefDraftCard(b){return `<article class="panel brief-card brief-draft"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span class="chip">✦ ${safe(b.category)}</span><span class="badge" style="background:#39284b;color:#e9daf5">PRIVATE DRAFT — THIS DEVICE ONLY</span>${b.type==='surprise'?'<span class="badge surprise-badge">✦ SURPRISE ME · FIXED · NO REVISIONS</span>':''}</div><h3>${safe(b.title)}</h3><div class="brief-meta"><span class="chip">${briefBudgetLine(b)}</span><span class="chip">◷ ${safe(b.timeline)}</span>${b.size?'<span class="chip">▣ Size: '+safe(b.size)+'</span>':''}${b.deadline?'<span class="chip">Needed by '+safe(b.deadline)+'</span>':''}${deliverableChip(b)}${b.type==='surprise'?'<span class="chip">✦ Artist has creative freedom</span>':''}</div><p class="brief-details">${safe(b.details)}</p><div class="brief-foot"><p class="meta">Saved privately on this device — not on the Commission Board, not visible to artists.</p></div></article>`}
function board(){try{pairedRefreshBriefs()}catch(e){}
 let srvBriefs=(typeof window!=='undefined'&&window.__pairedBriefs)||null;
 if(srvBriefs&&srvBriefs.length)return boardServer();
 if(pairedSignedIn()&&srvIsDown('briefs'))return srvDownPage('THE LIVE WALL.');
 let cat=state.boardCategory||'All categories';let briefs=wallBriefs().filter(b=>cat==='All categories'||b.category===cat);let acct=get(STORE.signup,{});let poster=acct.username?acct.username:'Guest collector';let cards=briefs.map(b=>briefCard(b)).join('');let guest=!pairedSignedIn();let myDrafts=get(STORE.briefs,[]);return `<div class="page-hero grotto-hero"><div class="shell"><div class="eyebrow">The Commission Board</div><h1 class="page-title">ASK FOR THE <span class="paint">IMPOSSIBLE.</span></h1>${guest?'<p class="sub">Dreaming of a piece that does not exist yet? Prepare the brief here as a private draft — the wall below shows how commissions will work.</p><div class="actions"><button class="primary" data-action="scrollto" data-target="post-brief">PREPARE A BRIEF ↓</button>':'<p class="sub">Dreaming of a piece that does not exist yet? Post the brief. Artists read the wall, pick the dreams they love, and pitch you right here — the conversation becomes the commission.</p><div class="actions"><button class="primary" data-action="scrollto" data-target="post-brief">POST A BRIEF ↗</button>'}<a class="outline" href="#/artists" style="text-decoration:none;display:inline-flex;align-items:center">MEET THE ARTISTS →</a></div>${guest?'<div class="notice board-status" style="margin-top:18px"><b>COMMISSION BOARD LIVE</b><br><b>REAL BRIEFS. REAL PROPOSALS. ONE PLACE.</b><br>Buyers can submit commission briefs, and artists can respond to published briefs with proposals.<br>Every submission is recorded by PAIRED and can be tracked by its submission reference.<br>Submitting a brief does not assign an artist. Submitting a proposal does not guarantee acceptance.</div>'+intakeLookupPanel():''}</div></div><section class="section"><div class="shell"><div class="section-top"><div><div class="eyebrow">Open briefs</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">THE <span class="paint">WALL.</span></h2></div>${guest?'<p class="meta" style="max-width:340px">Example briefs show how the board works. Briefs you save are private drafts — they live in your drafts section below, never on this wall, and no artist can see them.</p>':'<p class="meta" style="max-width:340px">The live wall is reading from the engine. This device also holds your private brief drafts — they are in your drafts section below, never on the wall.</p>'}</div><div class="pills">${['All categories',...CATEGORIES].map(c=>`<button class="pill ${c===cat?'active':''}" data-action="board-cat" data-cat="${safe(c)}" style="--pill-hue:${catHue(c)}"${c===cat&&PRISM_CATS.indexOf(c)>=0?' data-prism="1"':''}>${safe(c)}</button>`).join('')}</div>${yourBoardStrip()}${briefs.length?`<div class="brief-grid">${cards}</div>`:(guest?'<div class="empty">No example briefs in this category yet. You can still prepare a private draft below.</div>':'<div class="empty">No briefs in this category yet. Yours could be the first — post it below.</div>')}${(cat==='All categories'&&myDrafts.length)?`<div class="section-top" style="margin-top:34px"><div><div class="eyebrow">Private — this device only</div><h2 class="section-title" style="font-size:clamp(26px,3.4vw,38px)">YOUR PRIVATE BRIEF <span class="paint">DRAFTS.</span></h2></div><p class="meta" style="max-width:340px">Saved on this device only. These drafts are not on the Commission Board and are not visible to artists.</p></div><div class="brief-grid">${myDrafts.map(b=>briefDraftCard(b)).join('')}</div>`:''}</div></section><section class="section alt" id="post-brief"><div class="shell two-col"><div>${guest?'<h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">PREPARE YOUR COMMISSION <span class="paint">BRIEF.</span></h2><p class="sub" style="margin-bottom:8px">Tell us what you want created, your budget, and your timing.</p><p class="sub" style="margin-bottom:16px">Your brief can be saved privately on this device. It will not appear on the Commission Board or be visible to artists. Sign in to submit it to PAIRED for real.</p>':'<h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">POST A <span class="paint">BRIEF.</span></h2><p class="sub" style="margin-bottom:16px">Tell the wall what you are dreaming of. Keep contact details out of the brief — conversations stay here, where they are protected.</p>'}<div class="panel"><form id="briefForm" class="form-grid"><div class="form-group full"><label for="bfTitle">SUBJECT — WHAT DO YOU WANT MADE? *</label><input id="bfTitle" class="field" name="title" placeholder="e.g. A portrait of my grandmother's garden — or an emote pack for your stream" required maxlength="110"></div><div class="form-group full"><label>BRIEF TYPE *</label><div class="brief-types"><label class="type-card"><input type="radio" name="briefType" value="standard" checked> <b>STANDARD</b><span>Full brief — details, timeline, revisions agreed in the thread.</span></label><label class="type-card"><input type="radio" name="briefType" value="surprise"> <b>SURPRISE ME</b><span>Fixed price · no revisions · the artist has creative freedom (Skeb-style).</span></label></div></div><div class="form-group full"><label>GAMING-NATIVE? START FROM A SHAPE</label><div class="pills" style="margin:0">${['Emote pack','Stream overlay','Avatar / VTuber art','OC / character'].map(g=>`<button type="button" class="pill" data-action="brief-idea" data-idea="${g}">${g}</button>`).join('')}</div><p class="form-note">Tap a shape to pre-fill your brief — emote packs, stream overlays, avatar / VTuber art and OC / character commissions are royalty here.</p></div><div class="form-group"><label for="bfCategory">CATEGORY *</label><select id="bfCategory" class="field" name="category">${CATEGORIES.map(c=>`<option>${c}</option>`).join('')}</select></div><div class="form-group"><label for="bfBand">BUDGET BAND *</label><select id="bfBand" class="field" name="budgetBand">${BUDGET_BANDS.map(function(b){return '<option value="'+b.label+'">'+b.label+'</option>'}).join('')}</select></div><div class="form-group"><label for="bfSize">SIZE IN MIND *</label><input id="bfSize" class="field" name="size" placeholder="e.g. 24 × 36 in — or 'a hallway wall'" required maxlength="60"></div><div class="form-group"><label for="bfTimeline">TIMELINE *</label><select id="bfTimeline" class="field" name="timeline"><option>This week</option><option>Within a month</option><option>1–3 months</option><option>No rush — when it is right</option></select></div><div class="form-group"><label for="bfDeadline">DEADLINE DATE (OPTIONAL)</label><input id="bfDeadline" class="field" name="deadline" type="date"></div><div class="form-group full"><label for="bfDeliverable">WHAT WILL BE DELIVERED? *</label><select id="bfDeliverable" class="field" name="deliverableType" required><option value="" selected>Choose one…</option><option value="physical">A physical artwork — shipped to me</option><option value="digital">A digital artwork — delivered as files</option><option value="service">A service — no artwork changes hands</option></select></div><div class="form-group full"><label for="bfDetails">THE DETAILS *</label><textarea id="bfDetails" class="field" name="details" placeholder="Size, colors, the story behind it — anything that helps an artist picture your piece." required maxlength="700"></textarea></div><div class="full">${pairedSignedIn()?'<button class="primary" type="submit">POST MY BRIEF ✦</button>':'<button class="primary" type="submit">Save private brief</button>'}<p id="briefMsg" style="margin-top:10px;line-height:1.6" role="alert"></p><p class="form-note">Posting as <b style="color:#fff">${safe(poster)}</b>${acct.username?'':' — sign up on the Sell page to post under your own name'}. ${pairedSignedIn()?'Your brief passes the same safety check as every bio: no contact info, no rough language.':'This draft is saved on this device only — it is not posted, and no artist sees it. Your brief passes the same safety check as every bio: no contact info, no rough language.'}</p></div></form></div></div><aside><div class="steps" style="display:block"><div class="step"><span class="number">01</span>${pairedSignedIn()?'<h3>POST THE DREAM</h3><p>Name the piece, the budget, and the moment it is for. Honest briefs get honest pitches.</p>':'<h3>PREPARE THE DREAM</h3><p>Name the piece, the budget, and the moment it is for. Your brief saves as a private draft on this device.</p>'}</div><div class="step" style="margin-top:14px"><span class="number">02</span>${guest?'<h3>ARTISTS PITCH YOU</h3><p>When Board submissions open, artists who love your brief will pitch you here — their idea, their price, and their timeline.</p>':'<h3>ARTISTS PITCH YOU</h3><p>Artists who love your brief open a thread with their idea, their price, and their timeline.</p>'}</div><div class="step" style="margin-top:14px"><span class="number">03</span>${guest?'<h3>TALK. AGREE. COMMISSION.</h3><p>When submissions open, the thread will hold the whole story — idea, agreement, progress, delivery. The conversation becomes the commission.</p>':'<h3>TALK. AGREE. COMMISSION.</h3><p>The thread holds the whole story — idea, agreement, progress, delivery. The conversation is the commission.</p>'}</div></div></aside></div></section>`}
function login(){return clerkLoginPage()}
function clerkLoginPage(){let cu=state.authStep==='second-factor'?null:PairedAuth.currentUser();let known=get(STORE.known,null);
 if(cu)return `<div class="page-hero" style="--ph:#8B7CFF"><div class="shell"><div class="eyebrow">Welcome back</div><h1 class="page-title">YOU'RE <span class="paint">IN.</span></h1><p class="sub">Signed in as <b style="color:#fff">@${safe(cu.username)}</b> — your stage is right where you left it.</p></div></div><section class="section"><div class="shell"><div class="panel" style="max-width:560px;margin:auto"><div class="actions" style="flex-wrap:wrap"><a class="primary" href="${'#'+PairedAuth.homeFor(cu.role)}" style="text-decoration:none">OPEN YOUR DASHBOARD →</a><a class="outline" href="#/account" style="text-decoration:none">MY ACCOUNT</a><button class="outline" data-action="logout">LOG OUT</button></div></div></div></section>`;
 let tk=PairedAuth.ticketState();
 if(tk==='processing')return `<div class="page-hero" style="--ph:#8B7CFF"><div class="shell"><div class="eyebrow">Welcome back</div><h1 class="page-title">STEP BACK <span class="paint">IN.</span></h1><p class="sub">Your stage is right where you left it.</p></div></div><section class="section"><div class="shell"><div class="panel" style="max-width:560px;margin:auto"><h2 class="section-title" style="font-size:30px">ONE <span class="paint">MOMENT.</span></h2><p class="sub" style="margin:10px 0 4px">Completing your sign-in \u2014 this link signs you in directly. No password, no form.</p></div></div></section>`;
 if(tk==='failed')return `<div class="page-hero" style="--ph:#8B7CFF"><div class="shell"><div class="eyebrow">Welcome back</div><h1 class="page-title">STEP BACK <span class="paint">IN.</span></h1><p class="sub">Your stage is right where you left it.</p></div></div><section class="section"><div class="shell"><div class="panel" style="max-width:560px;margin:auto"><h2 class="section-title" style="font-size:30px">SIGN-IN <span class="paint">LINK.</span></h2><p class="sub" style="margin:10px 0 16px">This sign-in link couldn't be completed.<br>Your link may have expired or already been used.<br>Please request a new sign-in link and try again.<br>Your account and saved work have not been deleted.</p><div class="actions"><button class="primary" data-action="ticket-dismiss">LOG IN</button></div></div></div></section>`;
 let bridge=hasLegacyRecord()?legacyNoticeHtml():'';
 let inner=PairedAuth.status()==='down'?authDownHtml():(state.authStep==='second-factor'?'<p class="sub" style="margin-bottom:14px">Clerk sent a sign-in code to <b style="color:#fff">'+safe(state.authEmail||'your email')+'</b> — a second step because this device is new to your account. Enter it and you are in.</p><form id="clerkSecondFactorForm" class="form-grid"><div class="form-group full"><label for="liCode">THE CODE FROM YOUR EMAIL *</label><input id="liCode" class="field srv-code" name="code" inputmode="numeric" autocomplete="one-time-code" placeholder="6-digit code" required maxlength="12"></div><div class="full"><button class="primary" type="submit" style="width:100%">FINISH SIGNING IN ✦</button><p id="loginMsg" style="margin-top:10px;line-height:1.6" role="alert">'+(state.authError?safe(state.authError):'')+'</p></div></form><div class="actions" style="margin-top:12px"><button class="outline" data-srv="resend-2fa" type="button">RESEND THE CODE</button><button class="outline" data-action="auth-restart" type="button">USE A DIFFERENT ACCOUNT</button></div><p class="form-note" style="margin-top:14px">Codes expire quickly — if yours lapsed, resend and use the newest one.</p>':'<form id="clerkLoginForm" class="form-grid"><div class="form-group full"><label for="liEmail">EMAIL ADDRESS *</label><input id="liEmail" class="field" name="email" type="email" placeholder="you@example.com" required autocomplete="email"></div><div class="form-group full"><label for="liPassword">PASSWORD *</label><input id="liPassword" class="field" name="password" type="password" placeholder="Your password" required autocomplete="current-password"></div><div class="full"><div id="clerk-captcha"></div><button class="primary" type="submit" style="width:100%">LOG IN ✦</button><p id="loginMsg" style="margin-top:10px;line-height:1.6" role="alert">' +(state.authError?safe(state.authError):'')+ '</p></div></form><div class="auth-or"><span>or</span></div><button class="outline auth-google" data-action="clerk-google" data-mode="signin" type="button">CONTINUE WITH GOOGLE</button><p class="form-note" style="margin-top:14px">New to PAIRED? <a class="text-link" href="#/sell">Create your account</a> — it takes about a minute.</p><p class="form-note" style="margin-top:8px">Accounts run on Clerk (production instance) — PAIRED never sees or stores your password.</p>');
 return `<div class="page-hero" style="--ph:#8B7CFF"><div class="shell"><div class="eyebrow">Welcome back</div><h1 class="page-title">STEP BACK <span class="paint">IN.</span></h1><p class="sub">Your stage is right where you left it.</p></div></div><section class="section"><div class="shell"><div class="panel" style="max-width:560px;margin:auto"><h2 class="section-title" style="font-size:30px">LOG <span class="paint">IN.</span></h2><p class="sub" style="margin:10px 0 16px">Sign in with the account you created — email or Google.</p>${bridge}${inner}</div></div></section>`}
function signInGate(room){let conf={account:{ph:'#8B7CFF',eyebrow:'Your account',title:'YOUR <span class="paint">STAGE.</span>',body:'An account is personal: it holds YOUR profile, YOUR orders, YOUR membership. Sign in and the room is already yours — nobody else stands in for it.'},saved:{ph:'#FF5C8A',eyebrow:'Your collection',title:'YOUR SAVED <span class="paint">PIECES.</span>',body:'Saved pieces live with your account, so this room opens when you sign in. Everything you save waits for you here — nothing is lost, nothing is promised early.'},orders:{ph:'#39D0C4',eyebrow:'PAIRED Sound · orders',title:'YOUR SOUND <span class="paint">ORDERS.</span>',body:'Orders are personal — totals, licenses, delivery milestones. Sign in and your Sound orders are here, exactly as you left them.'},messages:{ph:'#39D0C4',eyebrow:'Your conversations',title:'TALK TO THE <span class="paint">CREATOR.</span>',body:'Conversations belong to an account — yours. Sign in and your threads, pitches and proposals are here, exactly as you left them.'}}[room]||{ph:'#8B7CFF',eyebrow:'Members',title:'YOUR <span class="paint">ROOM.</span>',body:'This room opens when you sign in.'};let panel=PairedAuth.status()==='down'?authDownHtml():PairedAuth.status()==='loading'?authLoadingHtml():hasLegacyRecord()?legacyGateHtml():`<div class="eyebrow">Members only</div><h2 style="font-size:28px;margin:8px 0">THIS ROOM OPENS WHEN YOU SIGN IN.</h2><p class="sub" style="margin-bottom:16px">${conf.body}</p><div class="actions"><a class="primary" href="#/login" style="text-decoration:none">LOG IN ✦</a><button class="outline" data-action="join-role" data-role="artist">CREATE ACCOUNT — I'M AN ARTIST →</button><button class="outline" data-action="join-role" data-role="collector">I'M A COLLECTOR →</button></div>`;return `<div class="page-hero" style="--ph:${conf.ph}"><div class="shell"><div class="eyebrow">✦ ${conf.eyebrow}</div><h1 class="page-title">${conf.title}</h1></div></div><section class="section fill"><div class="shell"><div class="panel studio-door">${panel}</div></div></section>`}
function savedPage(){if(!PairedAuth.currentUser())return signInGate('saved');state.category='All art';return explore(true)}
function guardInner(name){return `<div class="eyebrow" style="color:#FFB03A">🛡 Safeguard — minor artist</div><h3 style="margin:6px 0 8px">Direct messaging with ${safe(name)} is disabled on PAIRED.</h3><p class="sub" style="line-height:1.7">Artists under 18 cannot be contacted directly here — no exceptions, no workarounds. A commission involving a minor artist goes through a parent or guardian and the PAIRED desk, never person-to-person.</p><p class="sub" style="line-height:1.7;margin-top:8px">Safeguarding questions or concerns: bring them to the PAIRED desk via <a class="text-link" href="#/common">The Common Room</a> and mark them SAFEGUARDING — a human reviews every one.</p>`}
function guardPanel(name){return `<div class="panel" style="margin:19px">${guardInner(name)}</div>`}
function guardModal(){return `<div class="guard-overlay"><div class="guard-card">${guardInner(state.guardFor)}<div class="actions" style="margin-top:16px"><button class="primary" data-action="guard-close">UNDERSTOOD ✦</button></div></div></div>`}
function emptyState(savedOnly){if(savedOnly)return `<div class="empty">Nothing saved here yet. Tap the heart on any piece and it waits for you in this room.</div>`;if(state.query)return `<div class="empty">Nothing on the wall matches that search yet. Try another word — or put it on the request list below.</div>`+requestBlock();return requestBlock()}
function requestBlock(){return `<div class="empty conv-block"><h3 style="font-family:'Fraunces',serif;font-size:26px;margin-bottom:8px">Original artwork is coming to this category.</h3><p class="sub" style="max-width:560px;margin:0 auto 16px">We're recruiting independent artists working in this medium. This wall stays honest until they hang their first pieces — nothing padded, nothing borrowed, nothing faked.</p><div class="actions" style="justify-content:center"><a class="primary" href="#/founding100" style="text-decoration:none">JOIN AS AN ARTIST →</a><button class="outline" data-action="request-art">REQUEST THIS KIND OF ART →</button></div></div>`}
function requestArt(){let cat=state.requestCat&&CATEGORIES.indexOf(state.requestCat)>=0?state.requestCat:(state.category&&state.category!=='All art'?state.category:'');let mine=get(STORE.requests,[]);return `<div class="page-hero" style="--ph:#FFB03A"><div class="shell"><div class="eyebrow">✦ The request list</div><h1 class="page-title">REQUEST THIS KIND <span class="paint">OF ART.</span></h1><p class="sub">Tell the wall what you're dreaming of. When artists working in this medium join PAIRED, real requests are the first thing we show them.</p></div></div><section class="section"><div class="shell" style="max-width:840px"><div class="notice" style="margin-bottom:18px">This is the REQUEST LIST — an interest list, not a live commission. No artist is assigned, no payment is taken, and nothing is booked. It exists so demand is visible before supply arrives: your request helps recruit the artist who can make it.</div>${mine.length?'<p style="margin-bottom:14px"><span class="badge" style="background:#123f2a;color:#b8ffd2">✦ YOU ARE ON THE REQUEST LIST — ON THIS DEVICE ('+mine.length+')</span></p>':''}<form id="requestForm" class="form-grid panel" style="padding:26px"><div class="form-group"><label for="rqName">YOUR NAME *</label><input id="rqName" class="field" name="name" placeholder="Your name" required maxlength="70"></div><div class="form-group"><label for="rqEmail">EMAIL ADDRESS *</label><input id="rqEmail" class="field" name="email" type="email" placeholder="you@example.com" required maxlength="120"></div><div class="form-group"><label for="rqCategory">KIND OF ART *</label><select id="rqCategory" class="field" name="category">${CATEGORIES.concat(['Something else entirely']).map(c=>`<option${c===cat?' selected':''}>${c}</option>`).join('')}</select></div><div class="form-group"><label for="rqBudget">BUDGET IN MIND (OPTIONAL)</label><input id="rqBudget" class="field" name="budget" placeholder="e.g. around $400"></div><div class="form-group full"><label for="rqDetails">THE PIECE YOU'RE DREAMING OF *</label><textarea id="rqDetails" name="details" placeholder="Subject, size, colors, the room it lives in — anything that helps an artist picture it." required maxlength="900"></textarea></div><div class="full"><button class="primary" type="submit">PUT ME ON THE REQUEST LIST ✦</button><p id="requestMsg" style="margin-top:10px;line-height:1.6" role="alert"></p><p class="form-note">Stored only in this browser in the prototype (slither-requests-v1) and never sent anywhere. One list, one purpose: matching real requests to real artists at launch.</p></div></form></div></section>`}
function submitRequest(d){let name=String(d.name||'').trim(),email=String(d.email||'').trim(),details=String(d.details||'').trim();if(name.length<2)return{ok:false,msg:'Tell us your name — the request list is a list of people, not addresses.'};if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return{ok:false,msg:'That email does not look complete — it is how the list reaches you at launch.'};if(details.length<8)return{ok:false,msg:'Give the artist a little more to picture — a sentence or two about the piece.'};let bc=bioCheck(name+' '+details);if(!bc.ok)return{ok:false,msg:bc.why==='contact'?'🛡 Contact details can’t ride in the text fields — your email stays private inside the draft itself.':'🛡 Our safety check flagged words in your entry, so it has not been stored. Try a kinder wording.'};let list=get(STORE.requests,[]),ne=email.toLowerCase();if(list.some(a=>String(a.email||'').toLowerCase()===ne))return{ok:false,msg:'This email is already on the request list on this device — one entry per person, and yours is already here.'};let rec={id:Date.now(),name:name,email:email,category:String(d.category||''),budget:String(d.budget||''),details:details,at:Date.now()};set(STORE.requests,[rec,...list]);addAlert('request','✦ Art request recorded for '+name+' ('+rec.category+') — the request list, stored on this device, in this prototype.','#/request');return{ok:true,rec:rec}}
/* v88 (C-14): the account page's membership panel renders the member's
   ACTUAL tier from the same authoritative data the rest of the site
   uses — TIER_DATA for the seller tiers (via currentArtistTier: the
   engine's /v1/me membership first, the account record second),
   SERPENT_CIRCLE for the Inner Circle. The Circle is a collector
   membership: it carries NO per-sale platform fee anywhere in the
   house data, so fee:null here and the panel prints no fee line for
   it — a fee is never invented. The pre-v88 panel hardcoded "Paired"
   (TIER_DATA[1]) inside a single-quoted string, so its ${...}
   placeholders never interpolated and members were shown the raw
   template text plus a false "billing is not active" note. */
function accountTierInfo(example){
 if(example)return{name:'Inner Circle',price:SERPENT_CIRCLE.price,monthly:SERPENT_CIRCLE.monthly,fee:null,blurb:'Early drops · first commission slots · the collection vault'};
 let raw='';try{let m=(typeof window!=='undefined'&&window.__pairedMe&&window.__pairedMe.membership)||null;if(m&&m.tier)raw=String(m.tier)}catch(e){}
 let su=get(STORE.signup,null);
 if(/inner/i.test(raw)||(su&&su.tier==='Inner Circle'))return{name:'Inner Circle',price:SERPENT_CIRCLE.price,monthly:SERPENT_CIRCLE.monthly,fee:null,blurb:'Early drops · first commission slots · the collection vault'};
 let t=TIER_DATA.find(function(x){return x.name===currentArtistTier()})||TIER_DATA[0];
 return{name:t.name,price:t.price,monthly:t.monthly,fee:t.fee,blurb:t.compact}}
function account(){if(!PairedAuth.currentUser())return signInGate('account');try{pairedRefreshIntake()}catch(e){}try{pairedRefreshStudio()}catch(e){}let acct=get(STORE.signup,null);let example=!acct;let name=example?'Nova Reyes':(acct.username||'Your Studio');let handle=example?'@novareyes':(acct.username?'@'+acct.username:'');let email=example?'nova@novareyes.art':acct.email;let mine=example?all().filter(a=>a.artist==='Nova Reyes'):get(STORE.listings,[]);let pr=example?'She/Her':(acct.pronouns||'');let curRole=example?null:PairedAuth.role();
 let rolePanelHtml=example?'':'<div class="panel" style="margin-top:16px"><h3>Your role — your home dashboard</h3><p class="sub" style="margin:8px 0 4px;font-size:13px">Role picks which dashboard opens first and which door the sections feed. It is routing, not a rank: one account, both doors, always.</p>'+(curRole?'<p style="line-height:1.8"><b style="color:#fff">YOUR PAIRED ROLE: '+(curRole==='artist'?'ARTIST':'COLLECTOR')+'</b></p>'+((typeof window!=='undefined'&&window.__pairedStudioSeller)?'<p class="sub" style="font-size:13px">Seller workspace available</p>':''):'<p style="line-height:1.8"><b style="color:#FFB03A">The engine has not issued your role yet</b> — it answers with your account; until then, pick your home-door preference below.</p>')+'<div class="actions" style="margin-top:10px;flex-wrap:wrap"><button class="small-btn" data-action="set-role" data-role="artist">ARTIST — STUDIO FIRST</button><button class="small-btn" data-action="set-role" data-role="collector">COLLECTOR — COLLECTION FIRST</button></div><p class="form-note" style="margin-top:10px">Switching changes only your front door: your listings, saves, orders and records stay exactly where they are. Account system: Clerk — production instance. Your identity is held by Clerk, and your role is issued by the PAIRED engine — the door you pick here is a home-door preference; the engine’s word is the one that counts.'+'</p></div>';
 let memTier=accountTierInfo(example);
 let memPanel='<div class="panel" style="margin-top:16px"><h3>My membership</h3><p style="line-height:1.8;margin-top:8px"><b style="color:#fff">'+safe(memTier.name)+' Membership</b> — '+(memTier.monthly?safe(memTier.price)+'/month':'Free')+(memTier.fee!=null?' · '+memTier.fee+'% platform fee per sale':'')+'<br>'+safe(memTier.blurb)+'</p><div class="actions" style="margin-top:10px">'+(memTier.monthly&&MEMBER_LINKS[memTier.name]?'<a class="primary" href="'+safe(MEMBER_LINKS[memTier.name])+'" target="_blank" rel="noopener" style="text-decoration:none;padding:11px 16px;border-radius:12px">MANAGE BILLING ↗</a>':'')+'<a class="outline" href="#/membership" style="text-decoration:none;padding:11px 16px;border-radius:12px">MANAGE MEMBERSHIP</a></div>'+(memTier.monthly&&MEMBER_LINKS[memTier.name]?'<p class="buy-disclosure" style="margin-top:10px">Your card statement will show APEX GRID ENG. Payments are processed by Apex Grid Engineering PLLC (interim, until Paired’s own entity stands).</p>':'')+'<p class="form-note" style="margin-top:10px">Memberships available — membership billing is live through Stripe. Artwork purchasing is not yet active.</p></div>';
 let photos=(mine.length?mine:all()).slice(0,6);let feed=mine.length?mine:all().slice(0,2);let posts=feed.map(a=>'<div class="panel" style="margin-bottom:16px"><div style="display:flex;gap:10px;align-items:center;margin-bottom:12px"><div class="artist-avatar avatar-mono" style="width:42px;height:42px;font-size:20px;overflow:hidden">'+avatarInner(example,name)+'</div><div><b style="color:#fff">'+safe(name)+'</b><p class="meta">'+safe(a.tag||'Just listed')+' · '+safe(a.category)+'</p></div></div>'+artCard(a)+'</div>').join('');return '<section class="section fill" style="padding-top:22px"><div class="shell"><div style="height:190px;border-radius:18px;'+(photos[0]&&photos[0].img?'background-image:url('+photos[0].img+');background-size:cover;background-position:center':'background:'+catBg(photos[0]?photos[0].category:'Digital Art'))+';border:1px solid #3B3F45"></div><div style="display:flex;gap:18px;align-items:flex-end;flex-wrap:wrap;padding:0 14px;margin-top:-52px"><div class="artist-avatar avatar-mono" style="width:118px;height:118px;font-size:56px;border:4px solid #111316;background:#24272A;overflow:hidden">'+avatarInner(example,name)+'</div><div style="flex:1;min-width:230px;padding-bottom:6px"><h1 class="page-title" style="font-size:42px">'+safe(name)+'</h1><p class="meta" style="margin-top:2px">'+safe(email)+' · '+(example?'Digital artist · Inner Circle':'PAIRED member')+(handle?' · '+safe(handle):'')+(pr?' · '+safe(pr):'')+'</p><div style="margin-top:9px">'+(example?ageBadge(AGES[name],true):ageBadgeFromBand(acct.ageBand,true))+'</div><div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap"><span class="badge">PAIRED MEMBER</span>'+(example?'<span class="badge" style="background:#FFC94D;color:#241203">#1 WORLD SERPENT</span>':'<span class="badge" style="background:#1d5c38;color:#b8ffd2">13+ VERIFIED ✦</span>')+'</div></div><div style="display:flex;gap:10px;padding-bottom:10px"><a class="primary" href="#/sell" style="text-decoration:none;padding:12px 18px;border-radius:12px">+ ADD ARTWORK</a><a class="outline" href="#/messages" style="text-decoration:none;padding:12px 18px;border-radius:12px">MESSAGES ✉</a>'+(example?'':'<button class="outline" data-action="logout" style="padding:12px 18px;border-radius:12px">LOG OUT</button>')+'</div></div><div style="display:flex;gap:6px;flex-wrap:wrap;border-top:1px solid #3B3F45;border-bottom:1px solid #3B3F45;padding:10px 6px;margin-top:8px"><button class="small-btn" data-action="scrollto" data-target="acct-feed">Listings</button><button class="small-btn" data-action="scrollto" data-target="acct-intro">About</button><button class="small-btn" data-action="scrollto" data-target="acct-orders">Orders</button><button class="small-btn" data-action="scrollto" data-target="acct-reviews">Reviews</button><span class="meta" style="margin-left:auto;align-self:center">'+plural(mine.length,'listing')+' · '+plural(example?3:0,'order')+' · '+plural(likes().length,'saved piece')+'</span></div>'+(example?'<p class="meta" style="margin-top:12px">Example account — this is what an artist’s profile looks like. Sign up on the Sell page and this page becomes yours. Already have an account on this device? <a class="text-link" href="#/login">LOG IN →</a></p>':'')+'<div class="two-col" style="margin-top:20px;align-items:start"><div>'+(example?'':'<div class="panel" style="margin-bottom:16px"><h3>EDIT YOUR PROFILE</h3><p class="sub" style="margin:8px 0 12px;font-size:13px">Your bio and profile picture pass an <b style="color:#fff">AI safety check</b> before they appear — nothing public goes up unscreened.</p><form id="profileForm"><label for="pfPic" style="display:block;font-size:12px;font-weight:900;margin-bottom:8px">PROFILE PICTURE</label><input id="pfPic" class="field" type="file" accept="image/*" style="margin-bottom:6px"><p class="form-note" style="margin-bottom:12px">JPG or PNG, up to 8 MB. Square pictures frame best.</p><label for="pfBio" style="display:block;font-size:12px;font-weight:900;margin-bottom:8px">YOUR BIO</label><textarea id="pfBio" class="field" maxlength="300" rows="3" placeholder="Tell the world who you are…">'+safe(get(STORE.profile,{}).bio||'')+'</textarea><p class="form-note" style="margin:6px 0 12px">Up to 300 characters. Keep contact details out of your bio — conversations stay here, where they\'re protected.</p><button class="primary" type="submit" style="width:100%">SAVE — RUN THE SAFETY CHECK</button><p id="pfMsg" style="margin-top:10px;line-height:1.6" role="alert"></p></form></div>')+'<div class="panel" id="acct-intro" style="margin-bottom:16px"><h3>Intro</h3>'+(example?'<p style="line-height:1.75;margin-top:8px;font-style:italic">“I paint impossible color and friendly monsters. Commissions are open — message me and let\'s make something loud.”</p>':(get(STORE.profile,{}).bio?'<p style="line-height:1.75;margin-top:8px;font-style:italic">“'+safe(get(STORE.profile,{}).bio)+'”</p>':''))+'<p style="line-height:1.9;margin-top:8px">✦ '+(example?'Digital artist painting impossible color':'Independent artist studio')+'<br>Location — '+(example?'Austin, Texas':'Online')+'<br>✦ Member of the Inner Circle'+(pr?'<br>Pronouns — '+safe(pr):'')+'<br>✦ Joined PAIRED 2026<br>🛡 Age band shown publicly — never a birthdate. Minor accounts get extra protections.</p></div><div class="panel" id="acct-reviews" style="margin-bottom:16px"><h3>Rating &amp; reviews</h3>'+'<p class="sub" style="margin-top:8px">No ratings or reviews yet. No artwork sales have occurred on PAIRED yet, so no seller ratings or reviews exist.</p>'+'</div><div class="panel"><h3>Photos</h3><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px">'+photos.map(a=>'<div class="acct-photo" style="background:'+a.bg+'">'+(a.img?'<img src="'+a.img+'" alt="">':noImgArt(a))+'</div>').join('')+'</div></div></div><div><div id="acct-feed">'+(mine.length||example?posts:'<div class="panel" style="margin-bottom:16px"><p class="sub">No posts yet. Your stage is empty — for about five minutes.</p><div class="actions" style="margin-top:12px"><a class="primary" href="#/sell" style="text-decoration:none;padding:12px 18px;border-radius:12px">LIST YOUR FIRST MASTERPIECE ↗</a></div></div>')+'</div>'+intakePanelsHtml()+'<div class="panel" id="acct-orders"><h3>Recent orders</h3>'+(example?'<p style="line-height:1.9;margin-top:8px">• <b style="color:#fff">Chromatic Serpent</b> — delivered ✦ Maya R. left a ★★★★★ review<br>• <b style="color:#fff">Custom portrait</b> — in the studio, ships Friday<br>• <b style="color:#fff">Neon Botanica (print)</b> — delivered ✦</p>':'<p class="sub" style="margin-top:8px">No orders yet. When a customer buys your art, it lands here — with delivery status and their review.</p>')+'</div>'+memPanel+''+rolePanelHtml+'</div></div></div></section>'}
/* FOUNDING 100 (queue 3, 2026-10-25) — recruitment machine: honest live counter,
   application intake (slither-founding-v1), mix targets, preview-artist wall,
   shareable artist profiles. No fabricated founders or counts, ever. */
function foundingApps(){return get(STORE.founding,[])}
function foundingSeatsClaimed(){/* PRODUCTION: this is the single swap point — the
  engine replaces this body with the real server cohort count; the page reads
  only this function. v77: when the engine has answered (window.__pairedFounding),
  its claimed-seat count is the count; until then it counts real local
  applications, nothing else. */
  try{let f=(typeof window!=='undefined'&&window.__pairedFounding)||null;if(f&&typeof f.seatsClaimed==='number')return f.seatsClaimed}catch(e){}
  return foundingApps().length}
function foundingNorm(s){return String(s||'').trim().toLowerCase().replace(/^@+/,'')}
const FOUNDING_LOCK_SAVE=(TIER_DATA[1].monthly-FOUNDING_PRICE)*FOUNDING_MONTHS; /* $95.76 across the 24-month lock */
const MIX_LANES=[
 {key:'painters',label:'PAINTERS',target:40,blurb:'The anchors — originals that hold a wall and stop a scroll.',cats:['Painting']},
 {key:'illustrators',label:'ILLUSTRATORS & PRINT',target:35,blurb:'Feeds, fandoms, editions — the image-makers people collect in series.',cats:['Illustration','Drawing & Sketch','Printmaking','Prints & Posters','Anime & Manga Style','Character Design']},
 {key:'commissions',label:'COMMISSION ARTISTS',target:25,blurb:'The Board’s heartbeat — artists who make the thing that does not exist yet, for one person.',cats:['Commissions','Custom Portraits','Pet Portraits']}];
function mixLaneFor(cat){for(let l of MIX_LANES)if(l.cats.indexOf(cat)>=0)return l.key;return 'other'}
function submitFoundingApplication(d){
 let name=String(d.name||'').trim(),email=String(d.email||'').trim(),category=String(d.category||''),work=String(d.work||'').trim(),why=String(d.why||'').trim(),comm=String(d.commissions||'Yes — commissions open');
 if(name.length<2)return{ok:false,why:'fields',msg:'Tell us your artist name or username — founders are named, never numbered.'};
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return{ok:false,why:'fields',msg:'That email does not look complete — check it and save again.'};
 if(CATEGORIES.indexOf(category)<0)return{ok:false,why:'fields',msg:'Pick the category closest to your primary craft.'};
 if(work.length<4)return{ok:false,why:'fields',msg:'Show us your work — a portfolio link, or a few lines about what you make.'};
 let bc=bioCheck(name+' '+why);
 if(!bc.ok)return{ok:false,why:bc.why,msg:bc.why==='contact'?'🛡 Contact details can’t ride in your name or why-line — your email stays private inside the application itself.':'🛡 Our safety check flagged words in your application, so it has not been stored. Try a kinder wording — the house stays welcoming.'};
 /* The work field may BE a portfolio link: bioCheck's contact verdict is expected
    there and allowed, because an application is private — it is never published.
    The language check still applies in full. */
 let wc=bioCheck(work);
 if(!wc.ok&&wc.why==='language')return{ok:false,why:'language',msg:'🛡 Our safety check flagged words in your work description, so it has not been stored. Try a kinder wording.'};
 if(!wc.ok&&wc.why==='contact'&&!/(https?:\/\/|www\.)[^\s]+/i.test(work))return{ok:false,why:'contact',msg:'🛡 Contact details can’t ride in your application text — a portfolio link is welcome, but emails and phone numbers stay out; the application itself carries your email privately.'};
 let apps=foundingApps(),nu=foundingNorm(name),ne=email.toLowerCase();
 if(apps.some(a=>foundingNorm(a.name)===nu||String(a.email||'').toLowerCase()===ne))return{ok:false,why:'dupe',msg:'This artist name or email already has a founding draft on this device — one draft per artist, and yours is already saved here.'};
 let app={id:Date.now(),name:name,email:email,category:category,work:work,commissions:comm,why:why,lane:mixLaneFor(category),at:Date.now()};
 set(STORE.founding,[app,...apps]);addAlert('founding','✦ Founding 100 private draft saved — '+app.name+' · '+app.category+'. Saved on this device only; PAIRED has not received it.','#/founding100');
 try{pairedFoundingApply(app)}catch(e){}
 return{ok:true,app:app}}

/* ADDICTION LOOP (queue 10, DOMINANCE-PLAN Beast Mode) — Fresh Today rail,
   Your Board, Daily Edit updates. House rails: every count on these surfaces traces
   to a stored record; no fake notifications, no invented "new" content. */
function dayIndex(){return Math.floor(Date.now()/864e5)}
function freshPieces(day){let items=all();if(!items.length)return[];let d=(day==null?dayIndex():day);let off=((d%items.length)+items.length)%items.length;let out=[];for(let i=0;i<Math.min(4,items.length);i++)out.push(items[(off+i)%items.length]);return out}
function spotlightNames(){return [...new Set(all().map(a=>a.artist))]}
function spotlightWeek(){return Math.floor(Date.now()/6048e5)}
function spotlightAt(weeksAgo){let names=spotlightNames();if(!names.length)return '';let ix=((spotlightWeek()-(weeksAgo||0))%names.length+names.length)%names.length;return names[ix]}
function spotlightArtist(){return spotlightAt(0)}
/* PHASE 3 — THE ADDICTION ENGINE (Daily Edit · Commission Match · Follows).
   Honesty law: every signal below is computed ONLY from stored records
   (slither-follows-v1, slither-likes-v1, slither-alerts-v1) plus the
   catalog itself. Nothing is invented: no scores, no percentages, no
   phantom activity. */
function follows(){let f=get(STORE.follows,[]);return Array.isArray(f)?f:[]}
function isFollowing(name){return follows().indexOf(name)>=0}
function toggleFollow(name){let f=follows();let on=f.indexOf(name)<0;set(STORE.follows,on?[...f,name]:f.filter(function(x){return x!==name}));return on}
function followBtn(name){let on=isFollowing(name);return '<button class="outline follow-btn'+(on?' following':'')+'" data-action="follow" data-artist="'+safe(name)+'" aria-pressed="'+(on?'true':'false')+'">'+(on?'✦ FOLLOWING':'✦ FOLLOW')+'</button>'}
function savedCategories(){let ids=likes();let counts={};all().forEach(function(a){if(ids.indexOf(a.id)>=0)counts[a.category]=(counts[a.category]||0)+1});return Object.keys(counts).sort(function(x,y){return counts[y]-counts[x]||(x<y?-1:1)})}
/* YOUR DAILY EDIT — a pure function of (day, stored signals, catalog):
   the deterministic daily rotation (freshPieces) reordered by real
   signals only — followed artists first (boost 2), saved categories
   next (boost 1), stable by rotation order inside a tier. Each boosted
   piece carries its honest why-label; unboosted pieces carry none. */
function dailyEdit(day){let base=freshPieces(day);let f=follows();let sc=savedCategories();let scored=base.map(function(a,i){let boost=0,why='';if(f.indexOf(a.artist)>=0){boost=2;why='Because you follow '+a.artist}else if(sc.indexOf(a.category)>=0){boost=1;why='More '+a.category+' — you save '+a.category.toLowerCase()+' work'}return{a:a,ix:i,boost:boost,why:why}});scored.sort(function(x,y){return y.boost-x.boost||x.ix-y.ix});return scored}
function artistCategories(name){let cats=[];all().forEach(function(a){if(a.artist===name&&cats.indexOf(a.category)<0)cats.push(a.category)});return cats}
/* COMMISSION MATCH — category overlap only. Order: the board's own
   standing (rating, then review count), then name. No match scores. */
function strongMatches(b){if(!b||!b.category)return[];let names=[...new Set(all().map(a=>a.artist))].filter(function(n){return n!==b.buyer&&artistCategories(n).indexOf(b.category)>=0});names.sort(function(x,y){return x<y?-1:1});return names.slice(0,3)}
/* FOLLOWED ARTIST RELEASES — pieces by followed artists inside today's
   daily rotation, and the local Daily Edit updates they generate (once per day per
   artist, deduped by a stored fkey on the alert record itself). */
function followedReleases(day){let f=follows();if(!f.length)return[];return freshPieces(day).filter(function(a){return f.indexOf(a.artist)>=0})}
function noteFollowReleases(){let f=follows();if(!f.length)return;let day=dayIndex();let rel=followedReleases(day);if(!rel.length)return;let list=getAlerts();let changed=false;let seen={};rel.forEach(function(a){if(seen[a.artist])return;seen[a.artist]=1;let key='follow:'+day+':'+a.artist;if(list.some(function(x){return x.fkey===key}))return;list.push({id:Date.now()+list.length,type:'follow',fkey:key,text:'✦ New today from '+a.artist+': “'+a.title+'” is in today’s daily rotation — '+money(a.price)+'.',link:'#/art/'+a.id,at:Date.now(),read:false});changed=true});if(changed){if(list.length>60)list=list.slice(list.length-60);set(STORE.alerts,list)}}
function followStrip(){noteFollowReleases();let f=follows();let rel=followedReleases();
if(f.length&&rel.length){let tiles=rel.map(function(a){return '<a class="fresh-tile" href="#/art/'+a.id+'">'+(a.img?'<span class="fresh-art"><img src="'+safe(a.img)+'" alt="" loading="lazy"></span>':'<span class="fresh-art" style="background:'+safe(a.bg)+'">◉</span>')+'<span class="badge badge-new">✦ NEW TODAY</span><span class="fresh-k">'+safe(a.category)+'</span><b>'+safe(a.title)+'</b><span class="fresh-s">by '+safe(a.artist)+' · '+money(a.price)+'</span><span class="fresh-why">✦ Because you follow '+safe(a.artist)+'</span></a>'}).join('');return '<section class="section alt wash-rose"><div class="shell"><div class="section-top"><div><div class="eyebrow eb-rose">Followed artist releases</div><h2 class="section-title">NEW FROM ARTISTS <span class="paint">YOU FOLLOW.</span></h2><p class="sub">Pieces by artists you follow, inside today’s rotation — badged the day they land, and mirrored in your alerts. Real follows, real rotation; nothing scheduled, nothing invented.</p></div><a class="text-link" href="#/alerts">YOUR ALERTS →</a></div><div class="fresh-rail">'+tiles+'</div></div></section>'}
if(f.length){return '<section class="section"><div class="shell"><div class="panel"><div class="eyebrow">Followed artist releases</div><h3 style="font-size:24px;margin:8px 0 6px">NOTHING NEW FROM YOUR ARTISTS — TODAY.</h3><p class="sub" style="margin:6px 0 14px">You follow '+f.map(safe).join(', ')+'. Followed artists can appear in your local Daily Edit, with updates shown in this browser.</p><a class="outline" href="#/artists" style="text-decoration:none;display:inline-flex;align-items:center;padding:12px 18px;border-radius:12px">MEET MORE ARTISTS →</a></div></div></section>'}
let faFirst=[...new Set(all().map(a=>a.artist))].sort(function(a,b){return a.localeCompare(b)});let rows=faFirst.slice(0,3).map(function(n){return '<div class="follow-row">'+avatarMono(n)+'<div style="flex:1;min-width:180px"><b style="color:#fff;font-size:17px">'+safe(n)+'</b><p class="meta">'+artistCategories(n).map(safe).join(' · ')+'</p></div>'+followBtn(n)+'</div>'}).join('');return '<section class="section"><div class="shell"><div class="section-top"><div><div class="eyebrow eb-rose">Followed artist releases</div><h2 class="section-title">FOLLOW THE <span class="paint">HANDS.</span></h2><p class="sub">See updates from followed artists in your local Daily Edit on this device. Start with a few of the founding artists:</p></div><a class="text-link" href="#/top">MEET THE FOUNDING ARTISTS →</a></div><div class="panel">'+rows+'</div></div></section>'}
function freshToday(){let dateStr=new Date().toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'});let spot=spotlightArtist();let edit=dailyEdit();let hasSig=follows().length>0||likes().length>0;let tiles='';let spotPiece=all().filter(function(a){return a.artist===spot})[0];let spotArt=spotPiece?(spotPiece.img?'<span class="fresh-art"><img src="'+safe(spotPiece.img)+'" alt="" loading="lazy"></span>':'<span class="fresh-art" style="background:'+safe(spotPiece.bg)+'">◉</span>'):'';tiles+='<a class="fresh-tile" href="#/spotlight">'+spotArt+'<span class="fresh-k">✦ This week’s spotlight</span><b>'+safe(spot)+'</b><span class="fresh-s">@'+safe(USERNAMES[spot]||'')+' · on the stage right now</span>'+(spotPiece?'<span class="fresh-s">'+safe(spotPiece.title)+' · '+money(spotPiece.price)+'</span>':'')+'</a>';allBriefs().slice(0,2).forEach(function(b){tiles+='<a class="fresh-tile" href="#/board"><span class="fresh-art fresh-band fresh-band-brief" aria-hidden="true">✉</span><span class="fresh-k">✉ New on the board</span><b>'+safe(b.title)+'</b><span class="fresh-s">'+safe(b.category)+' · Budget '+money(b.budget)+'</span></a>'});edit.forEach(function(e){let a=e.a;tiles+='<a class="fresh-tile" href="#/art/'+a.id+'">'+(a.img?'<span class="fresh-art"><img src="'+safe(a.img)+'" alt="" loading="lazy"></span>':'<span class="fresh-art" style="background:'+safe(a.bg)+'">◉</span>')+'<span class="fresh-k">'+safe(a.category)+'</span><b>'+safe(a.title)+'</b><span class="fresh-s">by '+safe(a.artist)+' · '+money(a.price)+'</span>'+(e.why?'<span class="fresh-why">✦ '+safe(e.why)+'</span>':'')+'</a>'});tiles+='<a class="fresh-tile" href="#/founding100"><span class="fresh-art fresh-band fresh-band-founding" aria-hidden="true">✦</span><span class="fresh-k">✦ Founding 100</span><b>'+foundingSeatsClaimed()+' of 100 seats claimed</b><span class="fresh-s">Real applications stored on this device — the counter never invents a founder.</span></a>';let ttl=hasSig?'YOUR DAILY <span class="paint">EDIT.</span>':'THE DAILY <span class="paint">MIX.</span>';let sub=hasSig?'Tuned by what you actually do here — artists you follow first, categories you save boosted, every label traced to a real signal. Rotates daily; nothing here is invented.':'A new mix every morning — the week’s spotlight, the newest briefs, pieces on a daily rotation, and the founding counter. Rotates daily; nothing here is invented. Follow artists and save pieces, and this board becomes your Daily Edit — tuned to you.';return '<section class="section fresh-sec wash-teal"><div class="shell"><div class="section-top"><div><div class="eyebrow eb-teal">FRESH TODAY — '+safe(dateStr.toUpperCase())+'</div><h2 class="section-title">'+ttl+'</h2><p class="sub">'+sub+'</p></div><a class="text-link" href="#/board">OPEN THE BOARD →</a></div><div class="fresh-rail">'+tiles+'</div></div></section>'}

function memberCategories(){let su=get(STORE.signup,null);if(!su||!su.username)return[];let prof=get(STORE.profile,{});let pcats=Array.isArray(prof.categories)?prof.categories.filter(function(c){return CATEGORIES.indexOf(c)>=0}):[];if(pcats.length)return pcats;let lcats=[];get(STORE.listings,[]).forEach(function(l){if(l.category&&lcats.indexOf(l.category)<0)lcats.push(l.category)});if(lcats.length)return lcats;let fcats=[];let me=foundingNorm(su.username),em=low(su.email);foundingApps().forEach(function(a){if((me&&foundingNorm(a.name)===me)||(em&&low(a.email)===em)){if(a.category&&fcats.indexOf(a.category)<0)fcats.push(a.category)}});if(fcats.length)return fcats;let cn=Object.keys(USERNAMES).find(function(n){return USERNAMES[n]===low(su.username).replace(/^@+/,'')||low(n)===low(su.username)});return cn?artistCategories(cn):fcats}
function yourBoardStrip(){let su=get(STORE.signup,null);if(!su||!su.username)return '';let cats=memberCategories();if(!cats.length)return '<div class="panel your-board"><div class="eyebrow">Your board</div><h3 style="font-size:22px;margin:6px 0 4px">THIS WALL TUNES ITSELF TO YOU.</h3><p class="sub" style="margin:6px 0 14px">Tell us your categories and briefs in your world surface here, first. List a piece in your craft, or apply to the Founding 100 under your primary category, and this strip wakes up.</p><a class="outline" href="#/account" style="text-decoration:none;display:inline-flex;align-items:center;padding:12px 18px;border-radius:12px">GO TO YOUR PROFILE →</a></div>';let matched=wallBriefs().filter(function(b){return cats.indexOf(b.category)>=0});if(!matched.length)return '<div class="panel your-board"><div class="eyebrow">Your board · '+cats.map(safe).join(' · ')+'</div><h3 style="font-size:22px;margin:6px 0 4px">NOTHING IN YOUR WORLD — YET.</h3><p class="sub" style="margin-top:6px">No open briefs in your categories on this device right now. The full wall is below — and the next brief in your world lands here first.</p></div>';return '<div class="your-board"><div class="section-top" style="margin-bottom:14px"><div><div class="eyebrow">Matched for you · Matches your categories</div><h3 style="font-size:24px;margin-top:6px">IN YOUR <span class="paint">WORLD.</span></h3></div><p class="meta" style="max-width:320px">Briefs in '+cats.map(safe).join(', ')+' — surfaced first for you. The full wall is right below, unchanged.</p></div><div class="brief-grid">'+matched.slice(0,4).map(function(b){return briefCard(b,true)}).join('')+'</div></div>'}
function getAlerts(){return get(STORE.alerts,[])}
function unreadAlerts(){return getAlerts().filter(function(a){return !a.read}).length}
function addAlert(type,text,link){let list=getAlerts();list.push({id:Date.now()+Math.floor(Math.random()*1000),type:type,text:text,link:link||'',at:Date.now(),read:false});if(list.length>60)list=list.slice(list.length-60);set(STORE.alerts,list);return list}
function markAlertsRead(){let list=getAlerts();if(list.some(function(a){return !a.read})){list.forEach(function(a){a.read=true});set(STORE.alerts,list)}}
/* v89: noteBriefPosted removed — a locally saved brief draft does not "hit the board"; the alert claimed a public posting that never happens. */
/* v89: noteProposalArrived / noteProposalAccepted removed — a locally saved draft never "arrives" in anyone's thread and is never "accepted"; the alerts claimed both. */
function alertsPage(){let list=getAlerts().slice().sort(function(a,b){return b.at-a.at});markAlertsRead();let icons={pitch:'✦',proposal:'✦',brief:'✦',founding:'✦',drop:'✦',follow:'✦'};let rows=list.length?list.map(function(a){return '<div class="alert-row"><span class="alert-ic">'+(icons[a.type]||'✦')+'</span><div style="flex:1;min-width:0"><p style="line-height:1.6;margin:0">'+safe(a.text)+'</p><p class="meta" style="margin-top:4px">'+new Date(a.at).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})+(a.link?' · <a class="text-link" href="'+safe(a.link)+'">OPEN →</a>':'')+'</p></div>'+(a.read?'':'<span class="badge" style="background:#1d5c38;color:#b8ffd2;flex:none">NEW</span>')+'</div>'}).join(''):'<div class="empty">No alerts yet — real moves land here. Pitch a brief, send a proposal, post a brief in your categories, or apply to the Founding 100.</div>';return '<div class="page-hero" style="--ph:#FF7AD9"><div class="shell"><div class="eyebrow">Your alerts</div><h1 class="page-title">THE <span class="paint">PULSE.</span></h1><p class="sub">Your activity on this device — every alert here traces to a stored event in this browser: a pitch, a proposal, a brief in your world, a Sound order or delivery, a new release from an artist you follow, your founding application, a drop reminder you set. Nothing scheduled, nothing invented, no “someone viewed you” fiction.</p></div></div><section class="section fill"><div class="shell" style="max-width:840px"><div class="panel">'+rows+'</div></div></section>'}
function artistProfile(handle){
 let h=String(handle||'').toLowerCase().replace(/^@+/,'');
 let name=Object.keys(USERNAMES).find(n=>USERNAMES[n]===h);
 if(!name)return notFound();
 let pieces=all().filter(a=>a.artist===name);
 let heroBg=pieces.length&&pieces[0].img?(' style="--ph:#FF5C8A;background-image:linear-gradient(rgba(13,14,17,.78),rgba(13,14,17,.94)),url('+pieces[0].img+');background-size:cover;background-position:center"'):'';
 let link='pairedart.com/#/artist/'+USERNAMES[name];
 return `<div class="page-hero"${heroBg}><div class="shell"><div class="eyebrow">Artist studio — preview</div><h1 class="page-title">${safe(name.toUpperCase())}<span class="paint">.</span></h1><p class="sub">@${USERNAMES[name]} · Independent artist · ${pieces.length} artwork${pieces.length===1?'':'s'} in the demo catalog</p><div style="margin:6px 0 2px">${ageBadge(AGES[name])}</div><div class="actions" style="margin-top:16px"><button class="primary" data-action="contact" data-artist="${safe(name)}">OPEN DEMO CHAT ✉</button><span class="meta" style="display:block;margin-top:6px">Local demonstration only. Messages are saved in this browser and are not delivered to the artist.</span><button class="outline" data-action="copy-link" data-link="${link}">COPY ARTIST LINK ↗</button><button class="outline" data-action="share-artist" data-artist="${safe(name)}">SHARE ARTIST CARD ↗</button>${followBtn(name)}</div>${isMinorArtist(name)?'<p class="notice" style="margin-top:14px">🛡 Safeguard: '+safe(name)+' is under 18. Direct messaging with minor artists is disabled on PAIRED — a commission involving a minor artist goes through a parent or guardian and the PAIRED desk.</p>':''}</div></div><section class="section"><div class="shell">${slotsChip(name)?'<div class="chips" style="margin-bottom:20px">'+slotsChip(name)+'</div>':''}<div class="art-grid">${pieces.map(artCard).join('')}</div><div class="notice">Preview studio: ${safe(name)} is part of this prototype’s demo catalog — an example of a PAIRED studio, shown so the Founding 100 can see the stage. Demo artists are examples, never counted as founders.</div></div></section>`}
/* ARTIST SPOTLIGHT (queue 5, 2026-10-26) — the weekly stage. One rotation
   source (spotlightAt) feeds the home strip, the Fresh Today tile, and this
   page, so the three can never disagree. Only stored data is shown: the
   artist's pieces, categories taken from those pieces,
   SLOT_SEED commission slots, and their stored proposals. Demo artists carry
   no bio or location in the data model — none is invented here. */
function spotlight(){
 let names=spotlightNames();let name=spotlightArtist();
 if(!name)return notFound();
 let pieces=all().filter(a=>a.artist===name);
 let handle=USERNAMES[name]||'';
 let cats=[...new Set(pieces.map(a=>a.category))];
 let emo=monogram(name);
 let wkStart=new Date(spotlightWeek()*6048e5).toLocaleDateString('en-US',{month:'short',day:'numeric'});
 let props=allProposalsFlat().filter(p=>p.artist===name);
 let past='';for(let k=1;k<names.length;k++){let pn=spotlightAt(k);let pd=new Date((spotlightWeek()-k)*6048e5).toLocaleDateString('en-US',{month:'short',day:'numeric'});past+='<a class="spot-past-tile" href="#/artist/'+(USERNAMES[pn]||'')+'"><span class="fresh-k">Week of '+pd+'</span><b>'+safe(pn)+'</b><span class="fresh-s">@'+safe(USERNAMES[pn]||'')+' · held the stage</span></a>'}
 return `<div class="page-hero" style="--ph:#FF7AD9"><div class="shell"><div class="eyebrow eb-rose">Artist spotlight · this week</div><h1 class="page-title">IN THE <span class="paint">SPOTLIGHT.</span></h1><p class="sub">One artist holds the stage each week — placed there by the rotation, never bought, never sponsored. The stage turns through the demo catalog: the preview rotation the Founding 100 inherits at launch.</p></div></div>
<section class="section" style="padding-top:46px"><div class="shell"><div class="spot-stage"><div class="spot-avatar avatar-mono">${emo}</div><div class="spot-main"><div class="eyebrow">On the stage · week of ${wkStart}</div>:''}<h2 class="spot-name">${safe(name)}</h2><p class="meta" style="color:var(--cyan);font-weight:700;font-size:15px">@${safe(handle)}</p><div style="margin-top:8px">${ageBadge(AGES[name])}</div>:''}<div class="chips" style="margin:18px 0 4px">${cats.map(c=>`<span class="chip">✦ ${safe(c)}</span>`).join('')}${slotsChip(name)}</div><div class="actions"><button class="primary" data-action="contact" data-artist="${safe(name)}">OPEN DEMO CHAT ✉</button><span class="meta" style="display:block;margin-top:6px">Local demonstration only. Messages are saved in this browser and are not delivered to the artist.</span><a class="outline" href="#/board" style="text-decoration:none;display:inline-flex;align-items:center">COMMISSION — POST A BRIEF →</a><a class="outline" href="#/artist/${safe(handle)}" style="text-decoration:none;display:inline-flex;align-items:center">VIEW THE STUDIO →</a><button class="outline" data-action="share-artist" data-artist="${safe(name)}">SHARE ARTIST CARD ↗</button>${followBtn(name)}</div></div></div></div></section>
<section class="section alt"><div class="shell"><div class="section-top"><div><div class="eyebrow">The work on stage</div><h2 class="section-title">BY ${safe(name.split(' ')[0].toUpperCase())}’S <span class="paint">HAND.</span></h2></div><a class="text-link" href="#/artist/${safe(handle)}">THE FULL STUDIO →</a></div><div class="art-grid">${pieces.map(artCard).join('')}</div></div></section>
${props.length?`<section class="section"><div class="shell"><div class="section-top"><div><div class="eyebrow">In the pipeline</div><h2 class="section-title">COMMISSIONS <span class="paint">IN MOTION.</span></h2></div></div>${props.map(p=>`<div class="panel" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-bottom:12px"><div style="flex:1;min-width:220px"><b style="color:#fff">${safe(p.briefTitle)}</b><p class="meta">Proposal in the thread with ${safe(p.contact)} · stage ${safe(p.stage)}</p></div><span class="badge">${safe(p.status)}</span><a class="outline" href="#/messages" style="text-decoration:none;display:inline-flex;align-items:center;padding:11px 16px;border-radius:12px">OPEN THE THREAD →</a></div>`).join('')}</div></section>`:''}
<section class="section"><div class="shell"><div class="section-top"><div><div class="eyebrow">How the stage turns</div><h2 class="section-title">THE <span class="paint">ROTATION.</span></h2></div></div><div class="panel" style="margin-bottom:22px"><p style="line-height:1.8;max-width:760px">Every week, the stage passes to the next artist in the rotation — the same rotation that lights the home strip and the Fresh Today rail, computed from one list, so every surface always agrees. Nobody buys the stage and nobody is placed on it by hand. The artists below held it in the weeks before this one — each name computed by that same rotation, each one a door to their studio.</p></div><div class="spot-past">${past}</div><p class="meta" style="margin-top:14px">Preview rotation: these are the demo catalog’s artists, shown so the Founding 100 can see exactly how the stage will turn. At launch the rotation runs on real studios.</p></div></section>`}
/* M7-D2: the founding panel must not depend on this browser holding a
   local copy of the application. A signed-in artist whose application
   lives only on the engine gets the panel from the SERVER record —
   rendered from exactly what that record carries (its status, and the
   cohort seat count), never invented name/category/date detail. */
function foundingServerPanel(){
 try{
  if(!pairedSignedIn())return '';
  try{if(srvIsDown('founding'))return ''}catch(e){}
  let ds=foundingDisplayState();
  if(!ds.engine||!ds.heading)return '';
  let f=(typeof window!=='undefined'&&window.__pairedFounding)||null;
  let meta='Your application is held on your account record by the PAIRED engine — it shows on any device you sign in on.'+(f&&typeof f.seatsClaimed==='number'?' The cohort record stands at '+f.seatsClaimed+' of 100 seats claimed.':'');
  return '<div class="panel" style="margin-bottom:22px">'+foundingAppsHeading()+'<div style="padding:12px 0"><span class="badge" style="background:#123f2a;color:#b8ffd2">'+ds.badge+'</span><h3 style="margin:10px 0 4px">'+ds.heading+'</h3><p class="meta">'+meta+'</p></div></div>';
 }catch(e){return ''}
}
function founding100(){
 try{pairedRefreshFounding()}catch(e){}
 try{pairedRefreshIntake()}catch(e){}
 let apps=foundingApps(),claimed=foundingSeatsClaimed(),pct=Math.min(100,Math.round(claimed/100*100));
 /* V80-02 (founding leg): signed in with the founding fetch down, the
    counter panel is the unavailable state — never the device count. */
 let fDown=false;try{fDown=pairedSignedIn()&&srvIsDown('founding')}catch(e){}
 let counterHtml=fDown?srvDownInner():'<div class="panel f100-counter"><div class="eyebrow">Seats claimed — counted honestly</div><div class="f100-bignum">'+claimed+'<span class="f100-of"> of 100 seats claimed</span></div><div class="f100-bar" role="img" aria-label="'+claimed+' of 100 founding seats claimed"><div class="f100-fill" style="width:'+pct+'%"></div></div>'+foundingCounterNote()+'</div>';
 let lanes=MIX_LANES.map(l=>({...l,count:apps.filter(a=>a.lane===l.key).length}));
 let otherCount=apps.filter(a=>a.lane==='other').length;
 let stable=Object.keys(USERNAMES).map(n=>({name:n,handle:USERNAMES[n],piece:all().find(a=>a.artist===n)})).filter(x=>x.piece);
 return `<div class="page-hero f100-hero"><div class="shell"><div class="eyebrow" style="color:#ffd76a">✦ The Founding 100 ✦</div><h1 class="page-title">THE FIRST 100 <span class="gold">BUILD THE HOUSE.</span></h1><p class="sub" style="max-width:660px">Before the crowds and the drops, there is a first hundred: the artists who open PAIRED with us — the first studios on the wall, the first names buyers learn, the founding class this marketplace is built around. A Founding Paired is not a discount. It is a name in the foundation, a badge that never expires, and the best price we will ever offer — locked before the doors open. <b style="color:#fff">Art isn’t mass-produced. Neither are you.</b></p><div class="actions"><button class="primary" data-action="scrollto" data-target="foundingApply">APPLY FOR A FOUNDING SEAT ↓</button><a class="outline" href="#/board" style="text-decoration:none;display:inline-flex;align-items:center">SEE THE DEMAND WALL →</a></div></div></div>
<section class="section" style="padding-bottom:0"><div class="shell">${counterHtml}</div></section>
<section class="section"><div class="shell two-col"><div class="panel" style="border:2px solid #7a3cff"><div class="eyebrow">✦ The founding offer</div><h2 class="section-title" style="font-size:32px">PAIRED AT $${FOUNDING_PRICE}/MO. <span class="paint">LOCKED.</span></h2><ul style="line-height:2.05;padding-left:18px"><li><b style="color:#fff">Paired at $${FOUNDING_PRICE}/month, locked for ${FOUNDING_MONTHS} months</b> — standard Paired is ${TIER_DATA[1].price}/mo, and the founding price never moves during the lock.</li><li><b style="color:#fff">60 days free</b> while you onboard and hang your first work.</li><li><b style="color:#fff">The Founding Paired badge</b> — on your studio, forever. It cannot be bought later.</li><li><b style="color:#fff">Unlimited listings, commissions, and analytics</b> — the full Paired stage from day one.</li><li><b style="color:#fff">5% per sale</b> — you keep $${TIER_DATA[1].keep200} on a $200 sale, after platform fee · processing shown at checkout.</li></ul><p class="form-note">Founding runs monthly at the locked price — or as one payment of $118.80 for the full 2-year term. Cancel in two taps, always — that promise is house law.</p><div class="actions" style="margin-top:14px"><button class="primary" data-action="scrollto" data-target="foundingApply">APPLY NOW ↓</button></div></div>
<aside class="panel f100-econ"><div class="eyebrow">Founder economics</div><h3 style="margin-bottom:8px">WHY JOIN NOW — THE MATH, PLAIN.</h3><p class="sub" style="margin-bottom:10px">On a $200 sale, after platform fee:</p><div style="font-size:15px;line-height:2">Solo (free): keep <b>$${TIER_DATA[0].keep200}</b><br>Paired: keep <b>$${TIER_DATA[1].keep200}</b><br>Ensemble: keep <b>$${TIER_DATA[2].keep200}</b></div><p style="line-height:1.8;margin-top:12px">The founding lock: (${TIER_DATA[1].price} − $${FOUNDING_PRICE.toFixed(2)}) × ${FOUNDING_MONTHS} months = <b style="color:#fff">${money(FOUNDING_LOCK_SAVE)} saved</b> against standard Paired — before you sell a single piece. Add ${FOUNDING_FREE_DAYS} free days up front, and a badge no later artist can ever hold.</p><p class="form-note">Every keep figure is after platform fee — processing shown at checkout, no surprises, ever.</p></aside></div></section>
<section class="section alt"><div class="shell"><div class="section-top"><div><div class="eyebrow">The founding mix</div><h2 class="section-title">THE MIX WE’RE <span class="paint">BUILDING TOWARD.</span></h2><p class="sub">Targets, not results — a founding class with range. The counts move only when real applications land; nothing here is a claim about who has joined.</p></div></div><div class="mix-lanes">${lanes.map(l=>`<div class="panel mix-lane"><div class="f100-lane-num">${l.target}</div><h3>${l.label}</h3><p class="sub" style="min-height:66px">${l.blurb}</p><div class="lane-bar"><div class="lane-fill" style="width:${Math.min(100,l.count/l.target*100)}%"></div></div><p class="meta" style="margin-top:8px">${l.count} applied on this device · target ${l.target}</p></div>`).join('')}</div>${otherCount?`<p class="meta" style="margin-top:14px">Plus ${otherCount} application${otherCount===1?'':'s'} across every other craft — the whole menagerie belongs in this house.</p>`:''}</div></section>
<section class="section"><div class="shell"><div class="section-top"><div><div class="eyebrow">Featured artwork · commission availability</div><h2 class="section-title">PREVIEW ART — <span class="paint">THE DEMO STABLE.</span></h2><p class="sub">These artists carry the prototype so you can feel the place: real slots, real share links, example work. They are <b style="color:#fff">not founders</b> — no demo artist holds a seat. When the founding class lands, this wall is theirs.</p></div></div><div class="art-grid">${stable.map(x=>`<div class="panel f100-artist">${artCard(x.piece)}<h3 style="margin-top:14px">${safe(x.name)}</h3><p class="meta" style="color:var(--cyan);font-weight:700">@${x.handle}</p>${slotsChip(x.name)?'<div style="margin:9px 0">'+slotsChip(x.name)+'</div>':''}<span class="badge" style="background:#39284b;color:#e9daf5">PREVIEW ARTIST — NOT A FOUNDER</span><div class="actions" style="margin-top:12px"><a class="outline" href="#/artist/${x.handle}" style="text-decoration:none;display:inline-flex;align-items:center">VIEW ARTIST →</a><button class="outline" data-action="copy-link" data-link="pairedart.com/#/artist/${x.handle}">COPY LINK ↗</button></div></div>`).join('')}</div></div></section>
<section class="section alt" id="foundingApply"><div class="shell"><div class="section-top"><div><div class="eyebrow">Application intake</div><h2 class="section-title">CLAIM YOUR <span class="paint">SEAT.</span></h2>${foundingApplySub()}</div></div>${apps.length?`<div class="panel" style="margin-bottom:22px">${foundingAppsHeading()}${apps.map(a=>`<div style="padding:12px 0;border-bottom:1px dashed #43364f"><span class="badge" style="background:#123f2a;color:#b8ffd2">${foundingBadgeText()}</span><h3 style="margin:10px 0 4px">${safe(a.name)}</h3><p class="meta">${safe(a.category)} · ${safe(a.commissions)} · draft saved ${new Date(a.at).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</p></div>`).join('')}</div>`:foundingServerPanel()}<div class="panel"><form id="foundingForm" class="form-grid"><div class="form-group"><label for="ffName">ARTIST NAME / USERNAME *</label><input id="ffName" class="field" name="name" placeholder="e.g. rainbow.rebel_ink" required maxlength="70"></div><div class="form-group"><label for="ffEmail">EMAIL ADDRESS *</label><input id="ffEmail" class="field" name="email" type="email" placeholder="you@example.com" required maxlength="120"></div><div class="form-group"><label for="ffCategory">PRIMARY CATEGORY *</label><select id="ffCategory" class="field" name="category">${CATEGORIES.map(c=>`<option>${c}</option>`).join('')}</select></div><div class="form-group"><label for="ffCommissions">COMMISSIONS *</label><select id="ffCommissions" class="field" name="commissions"><option>Yes — commissions open</option><option>Not yet — listings first</option></select></div><div class="form-group full"><label for="ffWork">SHOW ME YOUR WORK *</label><textarea id="ffWork" name="work" placeholder="Paste a portfolio link, or tell us in a few lines what you make — your medium, your subjects, the work you are proudest of." required maxlength="900"></textarea></div><div class="form-group full"><label for="ffWhy">WHY PAIRED, WHY NOW? — ONE LINE</label><input id="ffWhy" class="field" name="why" placeholder="One honest line is plenty." maxlength="220"></div><div class="full"><button class="primary" type="submit">APPLY FOR THE FOUNDING 100 ✦</button><p id="foundingMsg" style="margin-top:10px;line-height:1.6" role="alert"></p>${foundingFormNote()}</div></form></div></div></section>
<section class="section"><div class="shell"><div class="panel" style="text-align:center"><div class="eyebrow">Not applying today?</div><h2 class="section-title" style="font-size:30px">THE HOUSE IS STILL <span class="paint">OPEN.</span></h2><p class="sub" style="max-width:560px;margin:0 auto 16px">Watch the demand wall fill, start selling free as a Solo, or read the membership math — every door stays open.</p><div class="actions" style="justify-content:center"><a class="primary" href="#/board" style="text-decoration:none">SEE THE COMMISSION BOARD →</a><a class="outline" href="#/sell" style="text-decoration:none;display:inline-flex;align-items:center">START SELLING FREE</a><a class="outline" href="#/membership" style="text-decoration:none;display:inline-flex;align-items:center">MEMBERSHIP</a></div></div></div></section>`}
/* ===== SHARE CARDS (queue 4) — lightweight canvas cards, generated client-side.
   One shared renderer for piece + artist cards. A card carries ONLY facts the
   site itself shows (title / artist / price / category, or name / handle /
   categories / commission slots and state). No ratings, no counts of any kind
   beyond those facts — the footer is a marketplace line, never a sales claim. ===== */
const CARD_W=1200,CARD_H=630;
const CARD_DISPLAY='"Syne","Inter",sans-serif',CARD_SERIF='"Fraunces",Georgia,serif',CARD_SANS='"DM Sans",Arial,sans-serif';
function slugify(s){return String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'paired'}
function shareFileName(label){return slugify(label)+'-paired.png'}
function pieceLink(a){return 'pairedart.com/#/art/'+a.id}
function artistHandle(name){return USERNAMES[name]||''}
function artistLink(name){let h=artistHandle(name);return h?'pairedart.com/#/artist/'+h:'pairedart.com/#/artists'}
function parseGradient(css){
 let s=String(css||'').trim(),m=s.match(/linear-gradient\((.*)\)/s);
 if(!m){let c=(s.match(/#[0-9a-fA-F]{3,8}|rgba?\([^)]*\)/)||['#3a2a6d'])[0];return{angle:135,stops:[{c:c,p:0},{c:c,p:1}]}}
 let parts=[],depth=0,cur='';
 for(let i=0;i<m[1].length;i++){let ch=m[1][i];if(ch==='(')depth++;if(ch===')')depth--;if(ch===','&&depth===0){parts.push(cur.trim());cur=''}else cur+=ch}
 if(cur.trim())parts.push(cur.trim());
 let angle=180;
 if(/^-?[\d.]+deg$/.test(parts[0]||''))angle=parseFloat(parts.shift());
 else if(/^to\s/.test(parts[0]||'')){let d=parts.shift();angle={'to top':0,'to right':90,'to bottom':180,'to left':270,'to top right':45,'to bottom right':135,'to bottom left':225,'to top left':315}[d]??180}
 let stops=parts.map(t=>{let mm=String(t).match(/^(#[0-9a-fA-F]{3,8}|rgba?\([^)]*\))\s*([-\d.]+%)?$/);return mm?{c:mm[1],p:mm[2]!==undefined?parseFloat(mm[2])/100:null}:null}).filter(Boolean);
 if(!stops.length)stops=[{c:'#3a2a6d',p:0}];
 if(stops[0].p===null)stops[0].p=0;
 if(stops[stops.length-1].p===null)stops[stops.length-1].p=1;
 for(let i=1;i<stops.length-1;i++){if(stops[i].p===null){let j=i;while(stops[j].p===null)j++;stops[i].p=stops[i-1].p+(stops[j].p-stops[i-1].p)/(j-i+1)}}
 return{angle:angle,stops:stops}}
function cardGradient(ctx,x,y,w,h,css){
 let g=parseGradient(css),rad=g.angle*Math.PI/180,dx=Math.sin(rad),dy=-Math.cos(rad);
 let len=Math.abs(w*Math.sin(rad))+Math.abs(h*Math.cos(rad)),cx=x+w/2,cy=y+h/2;
 let gr=ctx.createLinearGradient(cx-dx*len/2,cy-dy*len/2,cx+dx*len/2,cy+dy*len/2);
 g.stops.forEach(st=>{try{gr.addColorStop(Math.min(1,Math.max(0,st.p)),st.c)}catch(e){}});
 return gr}
function hexA(hex,a){let n=parseInt(String(hex).slice(1),16);return 'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+a+')'}
function drawScales(ctx,w,h){
 ctx.save();ctx.strokeStyle='rgba(189,165,121,0.05)';ctx.lineWidth=1.4;
 let r=36,dx=r*1.08,dy=r*0.58,row=0;
 for(let y=-r;y<h+r;y+=dy,row++){for(let x=-r+(row%2?dx/2:0);x<w+r;x+=dx){ctx.beginPath();ctx.arc(x,y,r,Math.PI*0.12,Math.PI*0.88);ctx.stroke()}}
 ctx.restore()}
function cardPanel(ctx,x,y,w,h,bgCss,symbol,meta){
 ctx.save();ctx.beginPath();
 if(ctx.roundRect)ctx.roundRect(x,y,w,h,20);else ctx.rect(x,y,w,h);
 ctx.clip();ctx.fillStyle=cardGradient(ctx,x,y,w,h,bgCss);ctx.fillRect(x,y,w,h);
 let v=ctx.createLinearGradient(x,y,x,y+h);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,0.30)');ctx.fillStyle=v;ctx.fillRect(x,y,w,h);
 if(symbol&&meta){ctx.fillStyle='rgba(244,240,232,0.92)';ctx.font='800 120px '+CARD_DISPLAY;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(meta.mono,x+w/2,y+h/2-16);ctx.font='700 25px '+CARD_DISPLAY;ctx.fillStyle=meta.hue;ctx.fillText(meta.cat,x+w/2,y+h/2+58)}
 ctx.restore();
 ctx.save();ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,20);else ctx.rect(x,y,w,h);ctx.strokeStyle=meta?meta.stroke:'rgba(189,165,121,0.55)';ctx.lineWidth=2;ctx.stroke();ctx.restore()}
function cardFit(ctx,text,maxW,px,weight,family){let s=px;let set=function(){ctx.font=weight+' '+s+'px '+family};set();while(s>13&&ctx.measureText(text).width>maxW){s-=2;set()}return s}
function cardLines(ctx,text,maxW,maxLines){
 let words=String(text||'').split(/\s+/).filter(Boolean),lines=[],cur='',i=0;
 while(i<words.length){let t=cur?cur+' '+words[i]:words[i];if(ctx.measureText(t).width>maxW&&cur){lines.push(cur);cur='';if(lines.length===maxLines)break}else{cur=t;i++}}
 if(cur&&lines.length<maxLines)lines.push(cur);
 if(i<words.length&&lines.length){let last=lines[lines.length-1];while(last.length&&ctx.measureText(last+'…').width>maxW)last=last.slice(0,-1);lines[lines.length-1]=last+'…'}
 return lines}
function shareCardCanvas(kind,key){
 let isPiece=kind==='piece';
 let piece=isPiece?all().find(x=>String(x.id)===String(key)):null;
 if(isPiece&&!piece)return null;
 let name=isPiece?piece.artist:String(key||'');
 let pieces=all().filter(a=>a.artist===name);
 if(!isPiece&&!pieces.length&&!artistHandle(name))return null;
 let cv=document.createElement('canvas');cv.width=CARD_W;cv.height=CARD_H;
 let ctx=cv.getContext('2d');if(!ctx)return null;
 ctx.fillStyle='#111316';ctx.fillRect(0,0,CARD_W,CARD_H);
 drawScales(ctx,CARD_W,CARD_H);
 let art=isPiece?piece:pieces[0];
 cardPanel(ctx,44,44,500,470,art?art.bg:'linear-gradient(140deg,#24272A,#111316)',isPiece&&art?art.symbol:null,art?{mono:monogram(art.artist),cat:String(art.category||'ART').toUpperCase(),hue:catHue(art.category),stroke:isPiece?hexA(catHue(art.category),0.55):'rgba(189,165,121,0.55)'}:null);
 if(!isPiece){
  let emo=monogram(name);
  ctx.save();ctx.beginPath();ctx.arc(294,279,88,0,Math.PI*2);ctx.fillStyle='#24272A';ctx.fill();ctx.strokeStyle='#BDA579';ctx.lineWidth=3;ctx.stroke();ctx.restore();
  ctx.font='700 62px '+CARD_DISPLAY;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#BDA579';ctx.fillText(emo,294,284)}
 let tx=584,tw=CARD_W-tx-44,y=0;
 ctx.textAlign='left';ctx.textBaseline='alphabetic';
 try{ctx.letterSpacing='3px'}catch(e){}
 ctx.font='700 25px '+CARD_DISPLAY;ctx.fillStyle=isPiece?catHue(piece.category):'#BDA579';
 ctx.fillText(isPiece?String(piece.category).toUpperCase():'ARTIST STUDIO',tx,112);
 try{ctx.letterSpacing='0px'}catch(e){}
 if(isPiece){
  let pid=identityOf(piece);let idShift=0;
  if(pid.kind){ctx.font='700 24px '+CARD_SANS;ctx.fillStyle=pid.kind==='PRINT'?'#8B7CFF':'#AFED66';ctx.fillText(pid.kind==='PRINT'?'◆ AUTHORIZED PRINT':'✦ ORIGINAL · ONE OF ONE',tx,150);idShift+=36}
  if(pid.attested){ctx.font='500 23px '+CARD_SANS;ctx.fillStyle='rgba(244,240,232,0.78)';ctx.fillText('Human-made — attested by the artist',tx,150+idShift);idShift+=36}
  ctx.fillStyle='#F4F0E8';
  let size=60;ctx.font='900 '+size+'px '+CARD_DISPLAY;
  let lines=cardLines(ctx,piece.title,tw,2);
  while(size>22&&lines.some(ln=>ctx.measureText(ln).width>tw)){size-=4;ctx.font='900 '+size+'px '+CARD_DISPLAY;lines=cardLines(ctx,piece.title,tw,2)}
  let step=Math.round(size*1.14);y=190+idShift;
  lines.forEach((ln,i)=>ctx.fillText(ln,tx,y+i*step));
  y=y+(lines.length-1)*step+30;
  ctx.fillStyle=catHue(piece.category);ctx.fillRect(tx,y,64,4);y+=62;
  ctx.font='italic 600 32px '+CARD_SERIF;ctx.fillStyle='#F4F0E8';ctx.fillText('by '+name,tx,y);
  if(artistHandle(name)){y+=44;ctx.font='700 29px '+CARD_SANS;ctx.fillStyle=catHue(piece.category);ctx.fillText('@'+artistHandle(name),tx,y)}
  y+=76;ctx.font='800 56px '+CARD_SERIF;ctx.fillStyle='#BDA579';ctx.fillText(money(piece.price),tx,y);
 }else{
  ctx.fillStyle='#F4F0E8';cardFit(ctx,name,tw,58,'900',CARD_DISPLAY);ctx.fillText(name,tx,190);
  y=236;
  if(artistHandle(name)){ctx.font='700 29px '+CARD_SANS;ctx.fillStyle='#BDA579';ctx.fillText('@'+artistHandle(name),tx,y);y+=48}
  let cats=[...new Set(pieces.map(a=>a.category))].join(' · ');
  if(cats){ctx.font='500 27px '+CARD_SANS;ctx.fillStyle='rgba(244,240,232,0.62)';let cl=cardLines(ctx,cats,tw,2);cl.forEach((ln,i)=>ctx.fillText(ln,tx,y+i*36));y+=(cl.length-1)*36+52}
  let s=slotsFor(name);
  if(s){
   let open=s.open>0,label=open?'COMMISSIONS OPEN':'QUEUE FULL · WAITLIST OPEN';
   ctx.font='700 23px '+CARD_SANS;let pw=ctx.measureText(label).width+36;
   ctx.save();ctx.beginPath();if(ctx.roundRect)ctx.roundRect(tx,y-34,pw,46,23);else ctx.rect(tx,y-34,pw,46);
   ctx.fillStyle=open?'rgba(53,208,127,0.14)':'rgba(255,107,87,0.14)';ctx.fill();ctx.strokeStyle=open?'#35D07F':'#FF6B57';ctx.lineWidth=1.5;ctx.stroke();ctx.restore();
   ctx.fillStyle=open?'#35D07F':'#FF6B57';ctx.fillText(label,tx+18,y);y+=46;
   if(open){ctx.font='600 28px '+CARD_SANS;ctx.fillStyle='#F4F0E8';ctx.fillText(s.open+' of '+s.total+' commission slots open',tx,y);y+=40}
  }
  ctx.font='500 24px '+CARD_SANS;ctx.fillStyle='rgba(244,240,232,0.62)';
  ctx.fillText(pieces.length+' artwork'+(pieces.length===1?'':'s')+' in the studio',tx,502);
 }
 let fg=ctx.createLinearGradient(44,0,CARD_W-44,0);
 fg.addColorStop(0,'#FF5C8A');fg.addColorStop(0.36,'#FFB84D');fg.addColorStop(0.55,'#AFED66');fg.addColorStop(0.75,'#39D0C4');fg.addColorStop(1,'#8B7CFF');
 ctx.fillStyle=fg;ctx.fillRect(44,556,CARD_W-88,2);
 ctx.textBaseline='alphabetic';ctx.textAlign='left';
 ctx.font='26px '+CARD_DISPLAY;ctx.fillText('✦',44,604);
 ctx.font='800 26px '+CARD_DISPLAY;ctx.fillStyle=fg;ctx.fillText('PAIRED',86,602);
 ctx.font='500 23px '+CARD_SANS;ctx.fillStyle='rgba(244,240,232,0.62)';ctx.textAlign='center';
 ctx.fillText('PAIRED — human-made art marketplace',CARD_W/2,602);
 ctx.font='700 23px '+CARD_SANS;ctx.fillStyle='#F4F0E8';ctx.textAlign='right';
 ctx.fillText('pairedart.com',CARD_W-44,602);
 return cv}
function closeShareCard(){let ov=document.getElementById('shareOverlay');if(ov&&ov.remove)ov.remove()}
function shareCopyText(link){let done=()=>toast('Link copied — share it anywhere ✦');try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(link).then(done,()=>toast(link));else toast(link)}catch(e){toast(link)}}
function openShareCard(kind,key){
 closeShareCard();
 let isPiece=kind==='piece';
 let piece=isPiece?all().find(x=>String(x.id)===String(key)):null;
 if(isPiece&&!piece){toast('That artwork is not here anymore');return}
 let name=isPiece?piece.artist:String(key||'');
 let cv=shareCardCanvas(kind,key);
 if(!cv){toast('That card is not available');return}
 let fname=shareFileName(isPiece?piece.title:name),link=isPiece?pieceLink(piece):artistLink(name),url='';
 try{url=cv.toDataURL('image/png')}catch(e){}
 let ov=document.createElement('div');ov.id='shareOverlay';ov.className='share-overlay';
 ov.innerHTML='<div class="share-sheet" role="dialog" aria-modal="true" aria-label="Share card"><button class="outline share-x" data-share="close" aria-label="Close share card">✕</button><h3>SHARE THIS '+(isPiece?'ARTWORK':'ARTIST')+' ✦</h3><p class="form-note">A card worth posting — it carries only the facts shown on this page.</p>'+(url?'<img class="share-preview" src="'+url+'" alt="Share card for '+safe(isPiece?piece.title:name)+'">':'')+'<div class="share-row"><a class="primary" href="'+url+'" download="'+fname+'">DOWNLOAD PNG</a><button class="outline" data-share="native" style="display:none">SHARE ↗</button><button class="outline" data-share="copy">COPY LINK ↗</button></div></div>';
 if(document.body&&document.body.appendChild)document.body.appendChild(ov);
 if(ov.querySelectorAll)ov.querySelectorAll('[data-share]').forEach(b=>{let a=b.dataset.share;
  if(a==='close')b.addEventListener('click',closeShareCard);
  if(a==='copy')b.addEventListener('click',()=>shareCopyText(link))});
 if(ov.addEventListener)ov.addEventListener('click',e=>{if(e.target===ov)closeShareCard()});
 try{
  if(cv.toBlob&&typeof navigator!=='undefined'&&navigator.share&&navigator.canShare){
   cv.toBlob(function(b){
    if(!b)return;let f=null;try{f=new File([b],fname,{type:'image/png'})}catch(e){return}
    if(!f)return;let ok=false;try{ok=navigator.canShare({files:[f]})}catch(e){}
    if(!ok||!ov.querySelector)return;let nb=ov.querySelector('[data-share="native"]');if(!nb)return;
    nb.style.display='';nb.addEventListener('click',()=>{try{navigator.share({files:[f],title:(isPiece?piece.title:name)+' · PAIRED',text:(isPiece?piece.title+' by '+name:name+' · PAIRED artist')+' — '+link}).catch(()=>{})}catch(e){}});
   },'image/png');
  }
 }catch(e){}
}
window.addEventListener('hashchange',closeShareCard);


/* SELLER-INTENT PAGES (queue 8, 2026-10-26) — landing/share/AEO surfaces for
   the "sell your art online" class of searches. SPA routes: they carry the
   offer in quotable plain language (the AEO pattern); per the architecture
   ceiling in SEO-AEO-NOTE.md they are NOT separately indexed, and no copy
   here claims they are. Every number renders from TIER_DATA or reuses the
   membership page's published component facts verbatim — no page keeps its
   own copy of a price, a fee, or a competitor claim. */
function answerBlock(t){return `<div class="panel answer-block"><div class="eyebrow">✦ The short answer</div><p>${t}</p></div>`}
function protoNotice(){return `<div class="notice">Memberships are live — artists join from the Membership page. Art purchases open artist by artist as listings activate; demo pieces never sell. Prices shown are the founder-approved tiers. Keep figures are after platform fee — processing shown at checkout — no surprises, ever.</div>`}
function foundingDoor(){return `<div class="panel" style="border:2px solid #ffbd24"><div class="eyebrow" style="color:#ffd76a">✦ The Founding 100</div><h3 style="margin-bottom:6px">FIRST 100 ARTISTS: PAIRED AT $${FOUNDING_PRICE}/MO, LOCKED ${FOUNDING_MONTHS} MONTHS.</h3><p class="sub" style="margin-bottom:12px">Founding artists save ${money(FOUNDING_LOCK_SAVE)} against standard Paired across the lock, get ${FOUNDING_FREE_DAYS} free days to onboard, and carry the Founding Paired badge forever.</p><a class="primary" href="#/founding100" style="text-decoration:none;display:inline-flex;align-items:center">APPLY FOR A FOUNDING SEAT →</a></div>`}
const GUIDE_PAGES=[
 ['sell-art-online','SELL ART ONLINE','The house offer in numbers: a free tier that can actually sell, one platform fee per tier, and what you keep on a $200 sale.'],
 ['etsy-alternative','THE ETSY ALTERNATIVE','Run a $200 sale through both fee stacks — published components on their side, the whole story on ours.'],
 ['commissions','COMMISSIONS','Briefs, pitches, structured proposals and a stage rail — the whole commission inside one conversation.']
];
function guideNav(active){return `<section class="section alt"><div class="shell"><div class="eyebrow">More doors for artists</div><h2 class="section-title" style="font-size:34px">KEEP <span class="paint">WALKING.</span></h2><div class="guide-grid">${GUIDE_PAGES.filter(g=>g[0]!==active).map(g=>`<a class="guide-card" href="#/${g[0]}"><b>${g[1]}</b><span>${g[2]}</span><em>READ →</em></a>`).join('')}</div></div></section>`}
function sellArtOnline(){return `<div class="page-hero" style="--ph:#AFED66"><div class="shell"><div class="eyebrow">For artists · Sell art online</div><h1 class="page-title">SELL YOUR ART <span class="paint">ONLINE.</span></h1><p class="sub">For painters, photographers, illustrators, sculptors, printmakers, fiber and digital artists alike: one honest fee, a free tier that can actually sell, and buyers who talk to the artist before they buy. The whole offer, printed plainly.</p></div></div><section class="section"><div class="shell">${answerBlock('PAIRED is an online marketplace where independent artists sell original, human-made art and take commissions directly from collectors. To sell your art online here, you open a studio, list a piece, and agree the work in a conversation with the buyer. The free Solo tier carries 5 live listings and charges one platform fee of 8% per sale — and no AI-generated work is sold here.')}<div class="panel" style="margin-top:22px"><div class="eyebrow">The offer, in numbers</div><h3 style="margin-bottom:10px">THREE TIERS. ONE FEE EACH.</h3>${compareTable()}<p class="meta" style="margin-top:10px">Every keep figure on this page is after platform fee · processing shown at checkout — no surprises, ever.</p><div class="actions" style="margin-top:16px"><a class="primary" href="#/sell" style="text-decoration:none;display:inline-flex;align-items:center">START SELLING ↗</a><a class="outline" href="#/membership" style="text-decoration:none;display:inline-flex;align-items:center">SEE MEMBERSHIP</a></div></div></div></section><section class="section alt"><div class="shell"><div class="section-top"><div><div class="eyebrow">How a sale happens</div><h2 class="section-title">TALK. AGREE. <span class="paint">SELL.</span></h2></div></div><div class="steps"><div class="step"><span class="number">01</span><h3>OPEN YOUR STUDIO</h3><p>One account for artists and customers — sign up on the Sell page. Teenagers and adults: you must be 13 or older to join.</p></div><div class="step"><span class="number">02</span><h3>LIST A PIECE</h3><p>Set your price and tell the story. There is no listing fee — not on the free tier, not on any tier.</p></div><div class="step"><span class="number">03</span><h3>AGREE IT IN CONVERSATION</h3><p>Collectors message you about the piece, and you agree the work in that same conversation — your name comes before your price.</p></div></div></div></section><section class="section"><div class="shell"><div class="panel" style="border:2px solid #7a3cff"><div class="eyebrow">✦ Human-made only</div><h3 style="margin-bottom:6px">REAL ART, BY REAL ARTISTS.</h3><p class="sub">No AI-generated work is sold here. PAIRED was founded on one rule for this house: real art, by real artists, signed by the hand that made it. Your work is never shelved next to machine output.</p></div><div style="margin-top:22px">${foundingDoor()}</div>${protoNotice()}</div></section>${guideNav('sell-art-online')}`}
function etsyAlternative(){return `<div class="page-hero" style="--ph:#FF8A5C"><div class="shell"><div class="eyebrow">For artists · Compare the fees</div><h1 class="page-title">THE ETSY <span class="paint">ALTERNATIVE.</span></h1><p class="sub">Run your own numbers before you move anything. Here is a $200 sale put through both fee stacks — the published components on their side, the whole story on ours.</p></div></div><section class="section"><div class="shell">${answerBlock('PAIRED is an online marketplace where independent artists sell original, human-made art and take commissions directly from collectors. Instead of a stack of separate charges, it takes one platform fee — '+TIER_DATA[0].fee+'% on the free Solo tier, '+TIER_DATA[1].fee+'% on Paired, '+TIER_DATA[2].fee+'% on Ensemble — with no listing fees and no ad program you are forced to buy. On a $200 sale, you keep $'+TIER_DATA[0].keep200+' / $'+TIER_DATA[1].keep200+' / $'+TIER_DATA[2].keep200+' after platform fee.')}<div style="margin-top:22px">${etsyComparePanel()}</div><div style="margin-top:22px">${noTrapPromise()}</div>${foundingDoor()}<div class="actions" style="margin-top:18px"><a class="primary" href="#/sell" style="text-decoration:none;display:inline-flex;align-items:center">START SELLING ↗</a><a class="outline" href="#/founding100" style="text-decoration:none;display:inline-flex;align-items:center">SEE THE FOUNDING 100</a></div>${protoNotice()}</div></section>${guideNav('etsy-alternative')}`}
function commissionsGuide(){return `<div class="page-hero" style="--ph:#FF7AD9"><div class="shell"><div class="eyebrow">For commission artists</div><h1 class="page-title">COMMISSIONS, <span class="paint">IN THE OPEN.</span></h1><p class="sub">A buyer posts a brief, you pitch in the thread, and the whole agreement — itemized price, stages, the fee itself — lives inside that one conversation. Whatever your medium — if your hands make it, this wall was built for you.</p></div></div><section class="section"><div class="shell">${answerBlock('PAIRED is an online marketplace where independent artists sell original, human-made art and take commissions directly from collectors. Commissions here run conversation-to-checkout: buyers post commission briefs on the Commission Board, artists pitch in the thread, and the work is agreed in that same conversation — with a structured proposal that itemizes the price and prints what the artist keeps before anyone accepts.')}<div class="section-top" style="margin-top:40px"><div><div class="eyebrow">From brief to delivered</div><h2 class="section-title" style="font-size:38px">FOUR MOVES. <span class="paint">ONE THREAD.</span></h2></div></div><div class="steps steps-four"><div class="step"><span class="number">01</span><h3>A BRIEF LANDS</h3><p>A buyer posts the piece, the budget and the timeline on the Commission Board — a public wall of people asking to pay an artist.</p></div><div class="step"><span class="number">02</span><h3>YOU PITCH IN THE THREAD</h3><p>Your pitch lands inside the conversation, attached to the brief — nothing gets lost between apps, inboxes and screenshots.</p></div><div class="step"><span class="number">03</span><h3>PROPOSE, FEE SHOWING</h3><p>Build a structured proposal right in the thread: itemized lines, a delivery estimate, revision terms, add-ons. The proposal prints what the artist keeps — after platform fee, processing shown at checkout — before the buyer accepts anything.</p></div><div class="step"><span class="number">04</span><h3>WORK THE STAGE RAIL</h3><p>PROPOSED → ACCEPTED → IN PROGRESS → DELIVERED → COMPLETE. The stages live in the thread, so you and the buyer always see the same truth.</p></div></div></div></section><section class="section alt"><div class="shell"><div class="section-top"><div><div class="eyebrow">Standard levers, printed up front</div><h2 class="section-title">THE <span class="paint">LEVERS.</span></h2></div></div><div class="steps"><div class="step"><span class="number">✦</span><h3>RUSH</h3><p>+100% of base — jumps the queue.</p></div><div class="step"><span class="number">✦</span><h3>PRIVACY</h3><p>+50% of base — never posted publicly.</p></div><div class="step"><span class="number">✦</span><h3>COMMERCIAL USE</h3><p>A multiplier on the base — the license uplift, shown in the proposal before anyone agrees.</p></div></div><div class="panel" style="margin-top:22px"><div class="eyebrow">Slots, visible</div><h3 style="margin-bottom:6px">YOUR QUEUE IS A NUMBER, NOT A MYSTERY.</h3><p class="sub">Your open commission slots ride on your cards and in your Studio, in the shape of “3 of 4 commission slots open”. When every slot is spoken for, the house says so — buyers see a full queue, not a silent inbox.</p></div></div></section><section class="section"><div class="shell two-col"><div class="panel"><div class="eyebrow">✦ Surprise me</div><h3 style="margin-bottom:6px">✦ SURPRISE ME · FIXED · NO REVISIONS</h3><p class="sub">Some buyers would rather hand you a prompt and trust your hand. A Surprise Me brief is fixed-price with no revisions: the buyer sets the spark, you run with it. It is a brief type on the Board, badge and all.</p></div><div class="panel"><div class="eyebrow">✦ Gaming-native</div><h3 style="margin-bottom:6px">ROYALTY HERE.</h3><p class="sub">Tap a shape to pre-fill your brief — emote packs, stream overlays, avatar / VTuber art and OC / character commissions are royalty here. Those shapes are first-class brief types on the Board, not an afterthought.</p></div></div></section><section class="section alt"><div class="shell"><div class="panel" style="border:2px solid var(--gold)"><div class="eyebrow" style="color:#ffd76a">✦ Launch policy · Anti-scam by design</div><h3 style="margin-bottom:6px">PAID UP FRONT. HELD UNTIL DELIVERY.</h3><p class="sub" style="margin-bottom:12px">When the production engine opens, a commission buyer pays up front and the money is held until the work is delivered — the shape that breaks the overpayment and ghost-after-deposit scams that hunt young artists in open DMs. Stated plainly: this is policy for launch, not a live feature of this prototype — no real payment moves here yet, and this house will not advertise protection it has not built. The dispute policy gets published first.</p><em class="launch-tag">Not yet live</em></div><div class="actions" style="margin-top:20px"><a class="primary" href="#/board" style="text-decoration:none;display:inline-flex;align-items:center">SEE THE COMMISSION BOARD →</a><a class="outline" href="#/sell" style="text-decoration:none;display:inline-flex;align-items:center">START SELLING</a></div>${protoNotice()}</div></section>${guideNav('commissions')}`}

/* DROP EVENTS (ops queue #9, 2026-10-26) — themed drops on a published rhythm.
   THE WINDOW RULE (the only source of drop dates anywhere on the site):
   Drop #1 opened Friday, October 23, 2026 at 6:00 PM local — the day the first wall opened. The
   domain was bought. Drops repeat every OTHER Friday: open Friday 6:00 PM,
   close Monday 12:00 AM (the wall runs through Sunday 11:59 PM). Drop #N's
   theme is DROP_THEMES[(N-1) % 4] — computed from the cycle, never stored,
   never hardcoded per drop. Every date and countdown derives from this rule
   and Date.now(); the countdown target is a rule-computed instant.
   HONESTY RAILS: a drop wall is only real catalog pieces (all() filtered by
   the theme); nothing is ever "sold out" here because no stored record says
   so; the Circle Hour is labeled Arrives-with-launch and gates nothing in
   this demo — the page says so in plain words. */
const DAY_MS=86400000;
const DROP_EPOCH=new Date(2026,9,23,18,0,0,0).getTime();
const DROP_SPAN=14*DAY_MS;
const DROP_LEN=2*DAY_MS+6*3600000;
const DROP_THEMES=[
 {name:'THE FOUNDING 100 COLLECTION',blurb:'Every piece in the house on one wall — the founding catalog, all eight artists. The first drop is the whole story so far.',test:function(a){return true}},
 {name:'CANVAS & LENS',blurb:'Paint and photographs — the two oldest ways of keeping a moment, hung side by side.',test:function(a){return a.category==='Painting'||a.category==='Photography'}},
 {name:'DIGITAL & DIMENSION',blurb:'Pixels and physical form — digital art beside sculpture you could walk around.',test:function(a){return a.category==='Digital Art'||a.category==='Sculpture'}},
 {name:'UNDER $300',blurb:'Original art under $300 — the wall where a first collection starts.',test:function(a){return Number(a.price)<300}}
];
function dropWindow(k){let open=DROP_EPOCH+k*DROP_SPAN;return{n:k+1,open:open,close:open+DROP_LEN,theme:DROP_THEMES[k%DROP_THEMES.length]}}
function dropCycle(now){let k=Math.floor((now-DROP_EPOCH)/DROP_SPAN);if(k<0)k=0;let w=dropWindow(k);if(now<w.open)return{live:null,last:null,next:w};if(now<w.close)return{live:w,last:k>0?dropWindow(k-1):null,next:dropWindow(k+1)};return{live:null,last:w,next:dropWindow(k+1)}}
function dropPieces(w){return all().filter(function(a){return w.theme.test(a)})}
function dropFmtDay(ms){return new Date(ms).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}
function dropFmtTime(ms){return new Date(ms).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})}
function dropCountText(ms){if(!isFinite(ms)||ms<=0)return '—';let d=Math.floor(ms/DAY_MS),h=Math.floor(ms%DAY_MS/3600000),m=Math.floor(ms%3600000/60000),s=Math.floor(ms%60000/1000);let p=function(x){return (x<10?'0':'')+x};return (d>0?d+'D ':'')+p(h)+'H '+p(m)+'M '+p(s)+'S'}
function dropBanner(){let now=Date.now();let c=dropCycle(now);if(!c.live&&(c.next.open-now)>7*DAY_MS)return '';let f=c.live||c.next;let txt=c.live?('● LIVE NOW — DROP #'+f.n+' · '+f.theme.name+' · CLOSES '+dropFmtDay(f.close-1000).toUpperCase()):('DROP #'+f.n+' · '+f.theme.name+' · OPENS '+dropFmtDay(f.open).toUpperCase()+' · '+dropFmtTime(f.open).toUpperCase());return '<section class="dropbar-sec"><div class="shell"><a class="dropbar" href="#/drops"><span>'+txt+'</span><span class="dropbar-go">SEE THE DROP →</span></a></div></section>'}
function dropRemind(){let su=get(STORE.signup,null);if(!su){go('/login');toast('Sign in and the reminder is yours ✦');return}let now=Date.now();let c=dropCycle(now);let f=c.live||c.next;let rems=get(STORE.droprem,[]);if(rems.some(function(r){return r.drop===f.n})){toast('You are already on the list for this drop ✓');return}rems.push({drop:f.n,theme:f.theme.name,opens:f.open,at:now});set(STORE.droprem,rems);addAlert('drop','✦ You\'re on the list for '+f.theme.name+' — Drop #'+f.n+(c.live?' is live now, through Sunday night.':' opens '+dropFmtDay(f.open)+' at '+dropFmtTime(f.open)+'.')+' The wall will be right here.','#/drops');render();toast('You\'re on the list ✦')}
function dropsPage(){let now=Date.now();let c=dropCycle(now);let live=!!c.live;let f=c.live||c.next;let pieces=dropPieces(f);let target=live?f.close:f.open;let su=get(STORE.signup,null);let onList=get(STORE.droprem,[]).some(function(r){return r.drop===f.n});
let stateLine=live?('<span class="badge" style="background:#1d5c38;color:#b8ffd2">● LIVE NOW</span> <span class="meta">Closes '+dropFmtDay(f.close-1000)+' · 11:59 PM</span>'):('<span class="badge">OPENS '+dropFmtDay(f.open).toUpperCase()+'</span> <span class="meta">Doors open '+dropFmtDay(f.open)+' · '+dropFmtTime(f.open)+' — the wall below is the preview.</span>');
let remind=!su?('<a class="primary" href="#/login" style="text-decoration:none;display:inline-flex;align-items:center">SIGN IN FOR A REMINDER →</a><p class="meta" style="margin-top:10px">One sign-in and the reminder becomes a real record on your device — it lands in your alerts. No push is promised in this demo.</p>'):onList?('<button class="outline" type="button">YOU\'RE ON THE LIST ✓</button><p class="meta" style="margin-top:10px">Your reminder is stored on this device and sitting in your <a class="text-link" href="#/alerts">alerts</a>.</p>'):('<button class="primary" data-action="drop-remind">REMIND ME ✦</button><p class="meta" style="margin-top:10px">A real record, stored on this device — it lands in your alerts the moment you tap. No push is promised in this demo.</p>');
let artistDoor='<div class="panel" style="border:2px solid var(--gold)"><div class="eyebrow" style="color:var(--gold)">For artists</div><h3 style="margin-bottom:6px">GET INTO THE NEXT DROP.</h3><p class="sub" style="margin-bottom:12px">The pool rule, plainly: <b style="color:#fff">every live listing in the catalog is in the pool</b> for themed drops — the theme decides the wall. List a piece before Drop #'+c.next.n+' opens ('+dropFmtDay(c.next.open)+' · '+dropFmtTime(c.next.open)+') and it is eligible for '+safe(c.next.theme.name)+'.</p>'+(su?'<a class="primary" href="#/sell" style="text-decoration:none;display:inline-flex;align-items:center">LIST A PIECE ↗</a>':'<a class="primary" href="#/login" style="text-decoration:none;display:inline-flex;align-items:center">SIGN IN TO SELL →</a>')+'</div>';
let lastHtml=c.last?('<section class="section"><div class="shell"><div class="section-top"><div><div class="eyebrow">Last drop</div><h2 class="section-title">DROP #'+c.last.n+' — <span class="paint">CLOSED.</span></h2><p class="sub">'+safe(c.last.theme.name)+' · '+dropFmtDay(c.last.open)+' — '+dropFmtDay(c.last.close-1000)+' · '+dropPieces(c.last).length+' pieces on the wall. It stands here as the record — a closed drop is never rewritten after the fact.</p></div></div></div></section>'):'';
let nextTeaser=live?('<p class="meta" style="margin-top:14px">Next after this one: <b style="color:#fff">Drop #'+c.next.n+' — '+safe(c.next.theme.name)+'</b> · opens '+dropFmtDay(c.next.open)+' · '+dropFmtTime(c.next.open)+'.</p>'):'';
return '<div class="page-hero" style="--ph:#FF5C8A"><div class="shell"><div class="eyebrow">Drop events · a new wall every other Friday</div><h1 class="page-title">THE <span class="paint">DROP.</span></h1><p class="sub">Themed walls of real catalog pieces, on a published rhythm: a drop opens Friday at 6:00 PM and runs through Sunday night. Every date on this page is computed from that rule — never typed in by hand.</p></div></div>'
+'<section class="section"><div class="shell"><div class="section-top"><div><div class="eyebrow">Drop #'+f.n+'</div><h2 class="section-title">'+safe(f.theme.name)+'.</h2><p class="sub">'+safe(f.theme.blurb)+'</p><div style="margin-top:12px">'+stateLine+'</div></div><div style="text-align:right"><div class="meta" style="letter-spacing:2px">'+(live?'CLOSES IN':'OPENS IN')+'</div><div class="drop-count" id="dropCount" data-target="'+target+'">'+dropCountText(target-now)+'</div><div class="meta">'+dropFmtDay(target)+' · '+dropFmtTime(target)+'</div></div></div>'
+'<div class="actions" style="margin:0 0 26px">'+remind+'</div>'
+'<div class="art-grid">'+pieces.map(artCard).join('')+'</div>'
+'<p class="meta" style="margin-top:14px">'+pieces.length+' pieces on this wall — every one a real listing in the catalog right now. A piece leaves the wall only when its listing does; nothing here is marked gone that a stored record doesn\u2019t say is gone.</p>'
+nextTeaser
+'</div></section>'
+'<section class="section alt"><div class="shell two-col" style="align-items:start"><div class="panel"><div class="eyebrow">✦ For collectors</div><h3 style="margin-bottom:6px">THE CIRCLE HOUR. <em class="launch-tag">Arrives when drops open</em></h3><p class="sub" style="line-height:1.75">The first hour of every drop — '+dropFmtTime(f.open)+' to '+dropFmtTime(f.open+3600000)+' on '+dropFmtDay(f.open)+' — belongs to <b style="color:#fff">Inner Circle</b>: when drops open, Circle collectors walk in before the public door opens. Stated plainly: <b style="color:#fff">in this demo nothing is gated</b> — every piece on the wall above is visible to everyone right now, Circle or not. The hour itself arrives when drops open.</p><div class="actions"><a class="outline" href="#/membership" style="text-decoration:none;display:inline-flex;align-items:center">THE SERPENT CIRCLE →</a></div></div>'
+artistDoor
+'</div></section>'
+lastHtml
+'<section class="section"><div class="shell"><div class="panel" style="max-width:920px;margin:auto"><div class="eyebrow">The rhythm, published</div><p style="line-height:1.8;margin-top:10px">Drop #1 opened Friday, October 23, 2026 — the first wall. Every other Friday a new themed wall opens at 6:00 PM and runs through Sunday night: the Founding 100 Collection, Canvas &amp; Lens, Digital &amp; Dimension, Under $300, then around again. Themes are chosen from what the catalog actually holds — a theme never promises pieces that do not exist.</p></div></div></section>'}
try{let dropIv=setInterval(function(){try{let el=document.getElementById('dropCount');if(el&&el.dataset&&el.dataset.target)el.textContent=dropCountText(Number(el.dataset.target)-Date.now())}catch(e){}},1000);if(dropIv&&dropIv.unref)dropIv.unref()}catch(e){}

/* ═══ PAIRED SOUND (v58) ═══
   The music vertical. Concept law (SOUND-CONCEPT.md + the ChatGPT
   consult ruling, CONSULT-2026-10-30-CHATGPT-SOUND.md):
   · THE PAIRING LAW — music is never sold naked; every track carries
     an original painting by a PAIRED visual artist, and THE
     PAIR (song + its painting) is the signature product.
   · COMMISSION-FIRST — the landing leads with getting a song (or a
     Pair) made; the Trail catalog is the makers' audition tape.
   · THE SOUND TRAIL — eight genre worlds; every stop is a track's
     full scene: the painting huge, a pure-audio preview player
     beneath it, both artists one tap away. NO video, ever.
   · Licensing is exactly three buyer choices: PERSONAL, COMMERCIAL,
     SYNC (custom quote only). No unlimited/exclusive checkbox.
   · HARD RULE — a Pair is never sold without a documented rights
     record from BOTH creators (composition + master + artwork).
   · Fees: the Concept-v3 tier ladder governs, applied per creator to
     their own allocation independently. No flat Sound fee.
   · HONESTY — every Sound transaction is a labeled DEMO: there is
     no audio and no playback control anywhere in Sound (v86 cure —
     no recording = no player), prices are DEMO seed prices,
     checkout is simulated, and no real license is granted.
     Human-made only: every musician carries a declaration;
     AI-generated music is not sold here. */
const SOUND_PRICES={trackPersonal:25,trackCommercial:149,pairPersonal:49,pairCommercial:299};

const SOUND_WORLDS=[
 {name:'Soul',hue:'#FF5C8A',line:'Voice · Feeling',piece:5},
 {name:'Electronic',hue:'#8B7CFF',line:'Synths · Atmosphere',piece:1},
 {name:'Hip-Hop',hue:'#FFB84D',line:'Bars · Bounce',piece:4},
 {name:'Indie',hue:'#AFED66',line:'Original · Personal',piece:2},
 {name:'Classical',hue:'#BDA579',line:'Strings · Stillness',piece:7},
 {name:'Ambient',hue:'#39D0C4',line:'Space · Texture',piece:3},
 {name:'Rock',hue:'#FF8A5C',line:'Loud · Live',piece:8},
 {name:'Cinematic',hue:'#FF7AD9',line:'Score · Story',piece:6}
];
const CREATOR_TIERS={'Vera Lane':'Paired','Dario Venn':'Ensemble','Marcus Cole':'Solo','Wren Okafor':'Paired','Aurelia Frost':'Ensemble','Sol Marchetti':'Solo','June Park':'Paired','Theo Lindqvist':'Solo','Nova Reyes':'Paired','Eli Morgan':'Solo','Jules Carter':'Paired','Kai Santos':'Solo','Ari Moon':'Ensemble','Milo Banks':'Solo','Sam Rivera':'Paired','River Quinn':'Ensemble'};
const MUSICIANS=[
 {name:'Vera Lane',genre:'Soul',blurb:'A voice like warm vinyl — first-dance songs and slow-burn soul, written to order.',decl:'Every note of my music is written, sung and produced by me. No AI generation anywhere in the chain — my tools are my voice, my piano, and a standard DAW for recording and mixing.'},
 {name:'Dario Venn',genre:'Electronic',blurb:'Synth worlds built patch by patch — scores for games, films and late-night drives.',decl:'I compose and produce every track myself, synth by synth. AI tools used: none for composition or performance. Standard mastering plugins only — the music is mine.'},
 {name:'Marcus Cole',genre:'Hip-Hop',blurb:'Verses with a heartbeat — custom songs for milestones, brands and big feelings.',decl:'My verses, my beats, my production — written and performed by me and the live players I credit by name. No generated lyrics, no generated beats. Samples: none uncleared, ever.'},
 {name:'Wren Okafor',genre:'Indie',blurb:'Bedroom-recorded, heart-first indie — songs that sound like the letter you never sent.',decl:'I write and record my songs in my own room, guitar in hand. AI tools used: none for writing or performing. I use ordinary editing software to comp takes I actually sang.'},
 {name:'Aurelia Frost',genre:'Classical',blurb:'Chamber works and nocturnes for weddings, films and quiet, enormous moments.',decl:'My works are composed by me and performed by human players I name in the credits. No AI composition, no AI performance. AI-assisted mastering is the only machine touch, and I disclose it here.'},
 {name:'Sol Marchetti',genre:'Ambient',blurb:'Field recordings and real instruments, shaped into weather you can sit inside.',decl:'Every texture in my music is a real instrument or a field recording I captured and shaped myself. No AI generation — the machines in my studio only record and play back.'},
 {name:'June Park',genre:'Rock',blurb:'A four-piece band that records live off the floor — anthems with actual fingerprints.',decl:'We write our songs together in a rehearsal room and record them live off the floor. No AI writing, no AI players — just the band, credited by name.'},
 {name:'Theo Lindqvist',genre:'Cinematic',blurb:'Orchestral cues for stories that deserve a swell — trailers, films, weddings with drama.',decl:'I compose every cue by hand and record real players wherever the piece allows — all of them credited. No AI-generated music. AI tools used: none.'}
];
const TRACKS=[
 {id:'velvet-hour',title:'Velvet Hour',musician:'Vera Lane',genre:'Soul',piece:5,preview:30,about:'A slow-burn soul song about the last dance of the night — written for one couple, recorded like it was only ever for them.',rights:{composition:'Vera Lane — sole writer and composer (declared on record)',master:'Vera Lane — owns the master recording (declared on record)',artwork:'Ari Moon — the paired painting is licensed for display with this music and for Pair sale on PAIRED (declared on record); ownership of the painting stays with the painter'}},
 {id:'chrome-rain',title:'Chrome Rain',musician:'Dario Venn',genre:'Electronic',piece:1,preview:30,about:'Neon synths over a heartbeat kick — the sound of a city that never powers down.',rights:{composition:'Dario Venn — sole writer and composer (declared on record)',master:'Dario Venn — owns the master recording (declared on record)',artwork:'Nova Reyes — the paired painting is licensed for display with this music and for Pair sale on PAIRED (declared on record); ownership of the painting stays with the painter'}},
 {id:'corner-store-symphony',title:'Corner Store Symphony',musician:'Marcus Cole',genre:'Hip-Hop',piece:4,preview:30,about:'A love letter to the block that raised him — brass stabs, live drums, and a hook built to be shouted back.',rights:{composition:'Marcus Cole — sole writer and composer (declared on record)',master:'Marcus Cole — owns the master recording (declared on record)',artwork:'Kai Santos — the paired artwork is licensed for display with this music and for Pair sale on PAIRED (declared on record); ownership of the artwork stays with the artist'}},
 {id:'paper-boats',title:'Paper Boats',musician:'Wren Okafor',genre:'Indie',piece:2,preview:30,about:'Fingerpicked guitar and a voice close to the mic — a song about leaving gently and meaning it.',rights:{composition:'Wren Okafor — sole writer and composer (declared on record)',master:'Wren Okafor — owns the master recording (declared on record)',artwork:'Eli Morgan — the paired painting is licensed for display with this music and for Pair sale on PAIRED (declared on record); ownership of the painting stays with the painter'}},
 {id:'nocturne-golden-field',title:'Nocturne for a Golden Field',musician:'Aurelia Frost',genre:'Classical',piece:7,preview:45,about:'Piano and strings at dusk — a nocturne written for the hour when the light turns to honey.',rights:{composition:'Aurelia Frost — sole composer (declared on record)',master:'Aurelia Frost — owns the master recording (declared on record)',artwork:'Sam Rivera — the paired photograph is licensed for display with this music and for Pair sale on PAIRED (declared on record); ownership of the photograph stays with the photographer'}},
 {id:'low-tide-signal',title:'Low Tide Signal',musician:'Sol Marchetti',genre:'Ambient',piece:3,preview:45,about:'Shoreline field recordings and bowed guitar — forty-five seconds of the ocean thinking.',rights:{composition:'Sol Marchetti — sole writer and composer (declared on record)',master:'Sol Marchetti — owns the master recording (declared on record)',artwork:'Jules Carter — the paired photograph is licensed for display with this music and for Pair sale on PAIRED (declared on record); ownership of the photograph stays with the photographer'}},
 {id:'wildwire',title:'Wildwire',musician:'June Park',genre:'Rock',piece:8,preview:30,about:'Recorded live off the floor in one take — a rock song with the room still in it.',rights:{composition:'June Park — written by the band, credited by name (declared on record)',master:'June Park — owns the master recording (declared on record)',artwork:'River Quinn — the paired artwork is licensed for display with this music and for Pair sale on PAIRED (declared on record); ownership of the artwork stays with the artist'}},
 {id:'final-reel',title:'Final Reel',musician:'Theo Lindqvist',genre:'Cinematic',piece:6,preview:30,about:'A closing-credits swell — strings, piano, and the feeling of a story landing exactly where it should.',rights:{composition:'Theo Lindqvist — sole composer (declared on record)',master:'Theo Lindqvist — owns the master recording (declared on record)',artwork:'Milo Banks — the paired artwork is licensed for display with this music and for Pair sale on PAIRED (declared on record); ownership of the artwork stays with the artist'}}
];
function trackById(id){return TRACKS.find(function(t){return t.id===id})||null}
function musicianByName(name){return MUSICIANS.find(function(m){return m.name===name})||null}
function soundPiece(t){return SEED.find(function(a){return a.id===t.piece})||SEED[0]}
function soundHue(g){let w=SOUND_WORLDS.find(function(x){return x.name===g});return w?w.hue:'#39D0C4'}
function creatorTier(name){return CREATOR_TIERS[name]||'Solo'}
function creatorFee(name,amount){let tier=creatorTier(name);let rate=TIER_FEES[tier]!=null?TIER_FEES[tier]:8;let fee=Math.round(amount*rate)/100;return{tier:tier,rate:rate,fee:fee,keep:Math.round((amount-fee)*100)/100}}
function soundStore(){let s=get(STORE.sound,null);if(!s||typeof s!=='object')s={orders:[],briefs:[]};if(!Array.isArray(s.orders))s.orders=[];if(!Array.isArray(s.briefs))s.briefs=[];return s}
function saveSound(s){set(STORE.sound,s)}
function persistSoundBrief(b){let s=soundStore();let ix=s.briefs.findIndex(function(x){return String(x.id)===String(b.id)});if(ix>=0)s.briefs[ix]=b;else s.briefs=[b,...s.briefs];saveSound(s)}
const SOUND_BRIEF_SEED=[
 {id:'sx1',kind:'SONG',title:'A first-dance song that sounds like us',genre:'Soul',budget:400,timeline:'Within a month',details:'We met in a record store and our song does not exist yet. Soul, warm, slow — something our grandparents would slow-dance to and our friends would cry at. We will share our story in the thread.',buyer:'Maya R.',mine:false,pitches:2,proposals:[]},
 {id:'sx2',kind:'PAIR',title:'Our wedding song + the portrait to hang beside it',genre:'Indie',budget:900,timeline:'1–3 months',details:'One brief, two makers: an original indie song for our ceremony, and a portrait of us painted to hang beside the lyrics at home. Separate proposals, one combined price — we want to see both halves before we say yes.',buyer:'Jordan T.',mine:false,pitches:0,proposals:[
  {id:'sp1',leg:'MUSIC',artist:'Vera Lane',items:[{label:'Original ceremony song — full production',price:350},{label:'Acoustic version for the vows',price:100}],days:21,revisions:2,revNote:'Melody and lyric passes count as revisions; a new song is a new proposal.',offered:{rush:true,privacy:true,commercial:true},selected:{rush:false,privacy:false,commercial:false},mult:2.5,tier:'Paired',status:'PROPOSED',stage:'PROPOSED',at:0},
  {id:'sp2',leg:'ART',artist:'Ari Moon',items:[{label:'Wedding portrait — oil and mixed media, 24 × 30 in',price:450}],days:30,revisions:1,revNote:'One composition pass included; likeness fixes are always free.',offered:{rush:true,privacy:true,commercial:false},selected:{rush:false,privacy:false,commercial:false},mult:2.5,tier:'Ensemble',status:'PROPOSED',stage:'PROPOSED',at:0}
 ]}
];
function allSoundBriefs(){let mine=soundStore().briefs;let ids={};mine.forEach(function(b){ids[String(b.id)]=1});return [...mine,...SOUND_BRIEF_SEED.filter(function(b){return !ids[String(b.id)]})]}
function soundBriefMutable(id){let s=soundStore();let b=s.briefs.find(function(x){return String(x.id)===String(id)});if(b)return b;let seed=SOUND_BRIEF_SEED.find(function(x){return String(x.id)===String(id)});if(!seed)return null;let clone=JSON.parse(JSON.stringify(seed));s.briefs=[clone,...s.briefs];saveSound(s);return clone}
function soundCombined(b){let legs={MUSIC:null,ART:null};((b&&b.proposals)||[]).forEach(function(pr){if(pr.status==='DECLINED')return;legs[pr.leg]=pr});let tm=function(pr){return pr?proposalMath(pr.items,pr.offered,pr.selected,pr.mult,pr.tier).total:0};let music=tm(legs.MUSIC),art=tm(legs.ART);return{music:music,art:art,total:Math.round((music+art)*100)/100,hasMusic:!!legs.MUSIC,hasArt:!!legs.ART}}
/* ——— v86 SOUND CURE (ChatGPT verdict 2026-11-25): the simulated
   preview player is REMOVED. There is no audio recording behind
   any seeded track, so there is no playback control: no play
   button, no progress bar, no floating player, no playback state.
   Demo tracks render as labeled demonstration listings; real
   audio previews arrive when participating musicians upload
   their recordings. ——— */
function soundCard(t){let p=soundPiece(t);let hue=soundHue(t.genre);return '<article class="panel track-card" style="--mh:'+hue+'"><a href="#/sound/track/'+t.id+'" aria-label="Open the scene for '+safe(t.title)+'"><div class="track-art" style="background:'+catBg(p.category)+'"><img src="'+safe(p.img)+'" alt="'+safe(p.title)+' — the painting paired with '+safe(t.title)+'" loading="lazy"><span class="tag">✦ THE PAIR</span></div></a><div class="track-body"><div class="meta"><span style="color:'+hue+';font-weight:900;letter-spacing:1.2px">'+safe(t.genre.toUpperCase())+'</span> · DEMO TRACK — AUDIO NOT AVAILABLE</div><h3>'+safe(t.title)+'</h3><p class="meta">Music by <b style="color:#fff">'+safe(t.musician)+'</b><br>Painting: <a class="text-link" href="#/art/'+p.id+'">'+safe(p.title)+'</a> by '+safe(p.artist)+'</p><p class="meta">This is an illustrative music listing. No recording is available for playback or purchase.</p><p class="meta">Explore the Sound Board to commission original music or a creative collaboration.</p><div class="track-actions"><a class="outline track-open" href="#/sound/board">EXPLORE SOUND BOARD →</a></div></div></article>'}
function soundFeeLine(name,amount){let f=creatorFee(name,amount);return '<p class="meta">'+safe(name)+' — '+f.tier+' tier · '+f.rate+'% platform fee on '+money(amount)+' = '+money(f.fee)+' · keeps '+money(f.keep)+' '+FEE_LABEL+'</p>'}

/* COLLABORATION BRIDGE (pattern 05) — musician | THE PAIR | painter:
   the two makers flank the work they make together. */
function soundBridge(t){if(!t)return '';let p=soundPiece(t);return '<div class="bridge"><div class="bridge-side"><div class="eyebrow" style="color:'+soundHue(t.genre)+'">The musician</div>'+avatarMono(t.musician,'margin:12px 0 10px')+'<h3>'+safe(t.musician)+'</h3><p class="meta">“'+safe(t.title)+'” · '+safe(t.genre)+'</p><div class="actions" style="margin-top:12px"><a class="outline" href="#/sound/track/'+t.id+'" style="text-decoration:none;display:inline-flex;align-items:center">VIEW THE SCENE ↗</a></div></div><div class="bridge-mid" aria-hidden="true"><span class="bridge-eq"><i></i><i></i><i></i><i></i><i></i></span><b>THE PAIR</b><span class="bridge-plus">ONE SONG · ONE PAINTING</span></div><div class="bridge-side"><img class="bridge-art" src="'+safe(p.img)+'" alt="'+safe(p.title)+' by '+safe(p.artist)+'" loading="lazy"><div class="eyebrow" style="color:'+catHue(p.category)+'">The painter</div><h3>'+safe(p.artist)+'</h3><p class="meta">“'+safe(p.title)+'” · '+safe(p.category)+'</p><div class="actions" style="margin-top:12px"><a class="outline" href="#/art/'+p.id+'" style="text-decoration:none;display:inline-flex;align-items:center">SEE THE PAINTING ↗</a></div></div></div><p class="lp-variant">WHERE MUSIC MEETS ART.</p>'}
function soundHomeLocal(){let worlds=SOUND_WORLDS.map(function(w){let p=SEED.find(function(a){return a.id===w.piece})||SEED[0];return '<button class="sound-world" style="--h:'+w.hue+'" data-action="sound-world" data-genre="'+safe(w.name)+'" aria-label="Enter the '+safe(w.name)+' world"><img src="'+safe(p.img)+'" alt="" loading="lazy"><span class="sound-world-scrim"></span><span class="sound-world-label"><b>'+safe(w.name.toUpperCase())+'</b><small>'+safe(w.line)+'</small></span></button>'}).join('');
let genre=state.soundGenre||'All worlds';let trail=TRACKS.filter(function(t){return genre==='All worlds'||t.genre===genre});
let featured=TRACKS.slice(0,4).map(soundCard).join('');
let makers=MUSICIANS.map(function(m){let t=TRACKS.find(function(x){return x.musician===m.name});let f=creatorFee(m.name,100);return '<div class="panel">'+avatarMono(m.name,'margin-bottom:12px')+'<h3>'+safe(m.name)+'</h3><p class="meta" style="color:'+soundHue(m.genre)+';font-weight:900;letter-spacing:1.2px">'+safe(m.genre.toUpperCase())+' · MUSICIAN</p><p class="meta" style="margin:6px 0">'+f.tier+' tier — '+f.rate+'% platform fee, shown before anyone accepts</p><p style="line-height:1.6">'+safe(m.blurb)+'</p><div class="actions" style="margin-top:12px">'+(t?'<a class="outline" href="#/sound/track/'+t.id+'" style="text-decoration:none;display:inline-flex;align-items:center">VIEW THE SCENE ↗</a>':'')+'</div></div>'}).join('');
let orders=soundStore().orders.filter(function(o){return o&&o.briefId!=null});
return `<div class="page-hero" style="--ph:#39D0C4"><div class="shell"><div class="eyebrow">PAIRED Sound · One song · One original artwork · One experience</div><h1 class="page-title">YOUR STORY DESERVES ITS OWN <span class="paint">SOUND.</span></h1><p class="sub">Commission an original song — or THE PAIR: a song and an original painting, made for your story by two human artists. The listings below are examples of how music will be presented here; the Sound Board is where the work gets made.</p><div class="actions" style="margin-top:16px"><button class="primary" data-action="sound-brief-pair">CREATE YOUR PAIR ✦</button><button class="outline" data-action="sound-brief-song">GET A SONG MADE FOR YOU</button><button class="outline" data-action="scrollto" data-target="soundTrail">EXPLORE THE SOUND TRAIL ↓</button>${orders.length?'<a class="outline" href="#/sound/orders" style="text-decoration:none;display:inline-flex;align-items:center">YOUR SOUND ORDERS ('+orders.length+') →</a>':''}</div></div></div><section class="section" style="padding-top:26px"><div class="shell"><div class="notice"><b>Explore what's coming to Sound.</b> These example listings demonstrate how music will be presented on PAIRED. Audio playback will become available as real musicians add their recordings. The Sound Board is available now for music briefs and creative collaborations.</div><div class="section-top" style="margin-top:26px"><div><div class="eyebrow eb-teal">Eight worlds · walk the trail</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">CHOOSE A <span class="paint">WORLD.</span></h2></div></div><div class="sound-worlds">${worlds}</div></div></section><section class="section alt"><div class="shell"><div class="section-top"><div><div class="eyebrow eb-rose">Featured pairs</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">SONGS ARE NEVER <span class="paint">NAKED HERE.</span></h2><p class="sub">Every example track carries an original painting — the song and its painting, presented as one Pair, with a rights record from both creators.</p></div><a class="text-link" href="#/sound/board">THE SOUND BOARD →</a></div>${soundBridge(TRACKS[0])}<div class="art-grid">${featured}</div></div></section><section class="section" id="soundTrail"><div class="shell"><div class="section-top"><div><div class="eyebrow eb-violet">The Sound Trail</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">WALK THE <span class="paint">TRAIL.</span></h2></div>${genre!=='All worlds'?'<button class="outline" data-action="sound-world" data-genre="All worlds">✕ SHOW ALL WORLDS</button>':'<p class="meta" style="max-width:320px">Every stop is an example track’s full scene — the painting huge, the pairing and its rights record in the open.</p>'}</div>${genre!=='All worlds'?'<p class="meta" style="margin-bottom:14px">Showing the <b style="color:#fff">'+safe(genre)+'</b> world.</p>':''}<div class="art-grid">${trail.length?trail.map(soundCard).join(''):'<div class="empty">No tracks in this world yet — the makers are warming up.</div>'}</div></div></section><section class="section alt"><div class="shell"><div class="section-top"><div><div class="eyebrow eb-amber">How a Pair is made</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">ONE BRIEF. <span class="paint">TWO MAKERS.</span></h2></div><a class="text-link" href="#/sound/board">POST A SOUND BRIEF →</a></div><div class="steps"><div class="step"><span class="number">01</span><h3>BRIEF THE MOMENT</h3><p>A wedding, an anthem, a soundtrack for the thing you will never forget. One brief — a song, or a song and its painting.</p></div><div class="step"><span class="number">02</span><h3>MAKERS PROPOSE, SEPARATELY</h3><p>The musician and the painter each send their own itemized proposal. You see both halves — and the combined total — before you say yes.</p></div><div class="step"><span class="number">03</span><h3>TWO DELIVERIES, ONE EXPERIENCE</h3><p>Each creator delivers on their own milestone. The song lands, the painting lands, and THE PAIR is complete.</p></div></div></div></section><section class="section"><div class="shell"><div class="section-top"><div><div class="eyebrow eb-pink">The makers</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">MEET THE <span class="paint">MUSICIANS.</span></h2><p class="sub">Demo-seeded makers for this prototype — every one carries a human-made declaration, on the record, in their own words.</p></div></div><div class="art-grid">${makers}</div></div></section>`}
function soundHome(){try{pairedRefreshSound()}catch(e){}return soundHomeLocal()+srvSoundReleasesStrip()}
function soundTrack(id){let t=trackById(id);if(!t)return notFound();let p=soundPiece(t);let m=musicianByName(t.musician);let hue=soundHue(t.genre);let others=TRACKS.filter(function(x){return x.id!==t.id}).slice(0,3);
let rights='<div class="identity-panel"><div class="eyebrow" style="margin-bottom:12px">Rights on record</div><dl class="id-rows"><div class="id-row"><dt>COMPOSITION</dt><dd>'+safe(t.rights.composition)+'</dd></div><div class="id-row"><dt>MASTER</dt><dd>'+safe(t.rights.master)+'</dd></div><div class="id-row"><dt>ARTWORK</dt><dd>'+safe(t.rights.artwork)+'</dd></div></dl><p class="id-attest-note" style="margin-top:12px">A Pair is never sold without a documented rights record from BOTH creators — that is the house rule, not a footnote. Artwork rights, plainly: a Pair license covers displaying the painting with the licensed music and a personal download under Personal; commercial reproduction only under Commercial. Copyright stays with the creators — buying a Pair never transfers ownership of the song or the painting.</p></div>';
let decl=m?'<p class="id-attest">✦ “'+safe(m.decl)+'”</p><p class="id-attest-note">— the human-made declaration of '+safe(t.musician)+', recorded as given. AI-generated music is not sold on PAIRED; AI-assisted mastering and ordinary editing are tooling, disclosed here — never authorship.</p>':'';
return `<section class="section" style="padding-top:22px"><div class="shell"><p class="meta" style="margin-bottom:14px"><a class="text-link" href="#/sound">← THE SOUND TRAIL</a> · <span style="color:${hue};font-weight:900;letter-spacing:1.2px">${safe(t.genre.toUpperCase())}</span></p><div class="sound-stage" style="--mh:${hue};background:${catBg(p.category)}"><img src="${safe(p.img)}" alt="${safe(p.title)} by ${safe(p.artist)} — the painting paired with ${safe(t.title)}"><span class="tag">✦ THE PAIR — “${safe(p.title)}” by ${safe(p.artist)}</span></div><div class="panel sound-scene-head" style="--mh:${hue}"><div class="eyebrow" style="color:${hue}">DEMO TRACK — AUDIO NOT AVAILABLE</div><h1 style="font-size:clamp(30px,4.6vw,44px);line-height:1.05;margin:8px 0 4px">${safe(t.title)}</h1><p class="meta">Music by <b style="color:#fff">${safe(t.musician)}</b> · Painting by <b style="color:#fff">${safe(p.artist)}</b></p><p style="line-height:1.65;margin:10px 0 14px">${safe(t.about)}</p><p style="line-height:1.65;margin:0 0 6px">This is an illustrative listing, not an available recording. No audio is attached, and this track cannot currently be purchased through PAIRED.</p><p style="line-height:1.65;margin:0 0 14px">Interested in original music? Visit the Sound Board to submit a commission brief.</p><div class="actions" style="margin-top:12px"><a class="primary" href="#/sound/board" style="text-decoration:none;display:inline-flex;align-items:center">Explore the Sound Board</a></div></div><div class="sound-cols"><div class="panel"><div class="eyebrow">The musician</div><h3 style="margin:8px 0 4px">${safe(t.musician)}</h3><p class="meta">${safe(t.genre)} · ${safe(creatorTier(t.musician))} tier · ${TIER_FEES[creatorTier(t.musician)]}% platform fee</p>${decl}</div><div class="panel"><div class="eyebrow">The painter</div><h3 style="margin:8px 0 4px"><a class="text-link" href="#/artist/${safe(USERNAMES[p.artist]||'')}">${safe(p.artist)}</a></h3><p class="meta">“${safe(p.title)}” · ${safe(p.category)} · ${safe(p.medium)}${kindChip(p)}</p><p style="line-height:1.65;margin-top:8px">${safe(p.description)}</p><div class="actions" style="margin-top:12px"><a class="outline" href="#/art/${p.id}" style="text-decoration:none;display:inline-flex;align-items:center">VIEW THE PAINTING ↗</a></div></div></div>${rights}</div></section><section class="section alt"><div class="shell"><div class="section-top"><div><div class="eyebrow">Keep walking</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">MORE OF THE <span class="paint">TRAIL.</span></h2></div><a class="text-link" href="#/sound">ALL OF SOUND →</a></div><div class="art-grid">${others.map(soundCard).join('')}</div></div></section>`}
function soundDeliver(id,side){let s=soundStore();let o=s.orders.find(function(x){return String(x.id)===String(id)});if(!o||!o.milestones||o.milestones[side]!=='PENDING')return;o.milestones[side]='DELIVERED';saveSound(s);render();toast((side==='art'?'Artwork':'Music')+' marked delivered ✦ (demo)')}
function soundOrderFromBrief(b){if(!b)return null;let s=soundStore();let existing=s.orders.find(function(o){return o.briefId!=null&&String(o.briefId)===String(b.id)});if(existing)return existing;let need=b.kind==='PAIR'?['MUSIC','ART']:['MUSIC'];let legs={};for(let li=0;li<need.length;li++){let leg=need[li],cand=null;(b.proposals||[]).forEach(function(pr){if(pr.leg===leg&&pr.status!=='DECLINED')cand=pr});if(!cand||cand.status!=='ACCEPTED')return null;legs[leg]=cand}let mTot=function(pr){return proposalMath(pr.items,pr.offered,pr.selected,pr.mult,pr.tier).total};let musicAlloc=mTot(legs.MUSIC),artAlloc=b.kind==='PAIR'?mTot(legs.ART):0;let order={id:Date.now(),briefId:b.id,track:null,title:b.title,kind:b.kind==='PAIR'?'pair':'track',license:'COMMISSION',price:Math.round((musicAlloc+artAlloc)*100)/100,musicAlloc:musicAlloc,artAlloc:artAlloc,musician:legs.MUSIC.artist,painter:b.kind==='PAIR'?legs.ART.artist:'',musicFee:creatorFee(legs.MUSIC.artist,musicAlloc),artFee:b.kind==='PAIR'?creatorFee(legs.ART.artist,artAlloc):null,milestones:b.kind==='PAIR'?{music:'PENDING',art:'PENDING'}:{music:'PENDING'},at:Date.now(),demo:true,source:'brief'};s.orders=[order,...s.orders];saveSound(s);addAlert('sound','✦ Sound commission ordered: “'+b.title+'” ('+(b.kind==='PAIR'?'THE PAIR':'SONG')+', '+money(order.price)+' demo total) — every leg has its own delivery milestone on your Sound orders page. No payment was taken.','#/sound/orders');return order}
function soundLegacyPanel(){return '<div class="panel" style="margin-bottom:16px"><h3>THIS ITEM IS NOT AVAILABLE FOR PURCHASE</h3><p class="sub" style="margin:10px 0 14px">This demonstration track cannot be purchased through PAIRED. It has been removed from your checkout.</p><a class="primary" href="#/sound" style="text-decoration:none;display:inline-flex;align-items:center">RETURN TO SOUND</a></div>'}
function soundOrders(){let s=soundStore();let legacyPanel='';if(s.orders.some(function(o){return o&&o.track&&o.briefId==null})){s.orders=s.orders.filter(function(o){return !(o&&o.track&&o.briefId==null)});saveSound(s);legacyPanel=soundLegacyPanel()}let rows=s.orders.map(function(o){let t=trackById(o.track);let mile=function(side,label,who){if(!o.milestones||!(side in o.milestones))return '';let st=o.milestones[side];return '<div class="mile-row"><div style="flex:1;min-width:0"><b>'+label+'</b> <span class="meta">— '+safe(who)+'</span></div>'+(st==='DELIVERED'?'<span class="badge" style="background:#1d5c38;color:#b8ffd2">✦ DELIVERED</span>':'<span class="badge">◷ PENDING</span><button class="mini-btn" data-action="sound-deliver" data-id="'+o.id+'" data-side="'+side+'">MARK DELIVERED (DEMO)</button>')+'</div>'};
let done=o.milestones&&Object.keys(o.milestones).every(function(k){return o.milestones[k]==='DELIVERED'});
return '<div class="panel" style="margin-bottom:16px"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span class="badge badge-violet">DEMO ORDER</span><span class="chip">✦ '+(o.kind==='pair'?'THE PAIR':'TRACK')+'</span><span class="chip">'+safe(o.license)+'</span></div><h3 style="margin-top:10px">'+safe(o.title)+'</h3><p class="meta">Music by '+safe(o.musician)+(o.kind==='pair'?' · Painting by '+safe(o.painter):'')+' · Placed '+new Date(o.at).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})+'</p><div class="prop-total" style="margin-top:12px"><span>TOTAL (DEMO)</span><b>'+money(o.price)+'</b></div>'+soundFeeLine(o.musician,o.musicAlloc)+(o.kind==='pair'?soundFeeLine(o.painter,o.artAlloc):'')+'<div style="margin-top:12px">'+mile('music','MUSIC DELIVERY',o.musician)+mile('art','ARTWORK DELIVERY',o.painter)+'</div>'+(done?'<p style="margin-top:10px;color:#7CFC9A"><b>✦ '+(o.kind==='pair'?'THE PAIR IS COMPLETE':'DELIVERED')+'</b> — every milestone landed (demo).</p>':'<p class="meta" style="margin-top:10px">Each creator delivers on their own milestone — one landing never fakes the other.</p>')+'</div>'}).join('');
return `<div class="page-hero" style="--ph:#39D0C4"><div class="shell"><div class="eyebrow">PAIRED Sound</div><h1 class="page-title">YOUR SOUND <span class="paint">ORDERS.</span></h1><p class="sub">Demo orders from this browser — no payment was taken and no license was granted. Delivery milestones show exactly how a real Pair lands: two creators, two deliveries.</p></div></div><section class="section"><div class="shell" style="max-width:840px">${legacyPanel+(s.orders.length?rows:'<div class="empty">No Sound orders yet. Commission a song — or THE PAIR — on the Sound Board. <a class="text-link" href="#/sound/board">TO THE SOUND BOARD →</a></div>')}</div></section>`}
function soundPropCard(b,pr){let m=proposalMath(pr.items,pr.offered,pr.selected,pr.mult,pr.tier);let ordP=soundStore().orders.find(function(o){return o.briefId!=null&&String(o.briefId)===String(b.id)});let locked=pr.status!=='PROPOSED'&&pr.status!=='COUNTERED';let addonRow=function(kind,label,amt,note){if(!pr.offered[kind])return '';let on=!!pr.selected[kind];return '<div class="prop-addon"><div><b>'+label+'</b> <span class="meta">'+note+'</span></div><div class="prop-addon-r"><b>'+(amt?money(amt):'—')+'</b>'+(locked?'':'<button class="mini-btn" data-action="sound-prop-addon" data-brief="'+safe(b.id)+'" data-id="'+pr.id+'" data-kind="'+kind+'">'+(on?'✓ ADDED':'ADD +')+'</button>')+'</div></div>'};
return '<div class="proposal-card"><div class="prop-head"><b>✦ SOUND PROPOSAL — '+(pr.leg==='ART'?'ARTWORK':'MUSIC')+' LEG</b><span class="badge">'+safe(pr.status)+'</span></div>'+stageRail(pr)+'<p class="meta" style="margin:8px 0">Artist: <b style="color:#fff">'+safe(pr.artist)+'</b> · Demo proposal — no payment moves here.</p><div class="prop-items">'+pr.items.map(function(i){return '<div class="prop-item"><span>'+safe(i.label)+'</span><b>'+money(i.price)+'</b></div>'}).join('')+'<div class="prop-item subtotal"><span>Base</span><b>'+money(m.base)+'</b></div></div>'+addonRow('rush','✦ RUSH',m.rush,'+100% of base — jumps the queue')+addonRow('privacy','✦ PRIVACY',m.privacy,'+50% of base — never posted publicly')+addonRow('commercial','✦ COMMERCIAL USE',m.commercial,'×'+m.mult+' of base (license uplift shown)')+'<div class="prop-total"><span>'+(pr.leg==='ART'?'ARTWORK':'MUSIC')+' TOTAL</span><b>'+money(m.total)+'</b></div><p class="prop-fee">Platform fee '+m.rate+'% ('+safe(pr.tier)+'): '+money(m.fee)+' — artist keeps '+money(m.keep)+' '+FEE_LABEL+'</p><p class="meta">◷ Delivery estimate: '+pr.days+' days · ✦ Revisions: '+pr.revisions+' round'+(Number(pr.revisions)===1?'':'s')+(pr.revNote?' — '+safe(pr.revNote):'')+'</p>'+(locked?'<p class="meta">'+(ordP?'✓ Accepted — this leg lives in your Sound order; deliveries land on the orders page (demo).':'✓ Accepted — this leg is locked into the combined total (demo).')+'</p>':'<div class="actions" style="margin-top:10px"><button class="primary" data-action="sound-prop-accept" data-brief="'+safe(b.id)+'" data-id="'+pr.id+'">ACCEPT THIS LEG ✓</button></div>')+'</div>'}
function soundBriefCard(b){let props=(b.proposals||[]);let comb=soundCombined(b);let ordB=soundStore().orders.find(function(o){return o.briefId!=null&&String(o.briefId)===String(b.id)});let orderRow=ordB?'<div class="actions" style="margin-top:12px"><a class="primary" href="#/sound/orders" style="text-decoration:none;display:inline-flex;align-items:center">VIEW ORDER →</a><span class="meta">This brief is a live demo order now — each leg delivers on its own milestone.</span></div>':'';let match=MUSICIANS.filter(function(mn){return mn.genre===b.genre});let matchRow=match.length?'<div class="match-row"><span class="match-k">✦ MAKERS IN '+safe(b.genre).toUpperCase()+'</span><div class="match-list">'+match.map(function(mn){return '<span class="match-chip"><span class="match-mono">'+safe(monogram(mn.name))+'</span><b>'+safe(mn.name)+'</b></span>'}).join('')+'</div></div>':'';
let combined=props.length?'<div class="prop-total" style="margin-top:12px"><span>'+(b.kind==='PAIR'?'COMBINED TOTAL (DEMO)':'TOTAL (DEMO)')+'</span><b>'+money(comb.total)+'</b></div>'+(b.kind==='PAIR'?'<p class="meta">Music '+money(comb.music)+(comb.hasArt?'':' (no artwork proposal yet)')+' + Artwork '+money(comb.art)+(comb.hasMusic?'':' (no music proposal yet)')+' — each creator is paid their own allocation at their own tier fee when the engine opens. Demo: no payment moves.</p>':'<p class="meta">The musician’s itemized total for this brief. Demo: no payment moves.</p>'):'';
return '<article class="panel brief-card"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span class="chip" style="color:'+soundHue(b.genre)+'">✦ '+safe(b.genre)+'</span><span class="badge badge-violet">'+(b.kind==='PAIR'?'✦ THE PAIR BRIEF':'SONG BRIEF')+'</span>'+(b.mine?'<span class="badge" style="background:#1d5c38;color:#b8ffd2">✦ YOUR BRIEF</span>':'<span class="badge">EXAMPLE BRIEF</span>')+'</div><h3>'+safe(b.title)+'</h3><div class="brief-meta"><span class="chip">Budget '+money(b.budget)+'</span><span class="chip">◷ '+safe(b.timeline)+'</span></div><p class="brief-details">'+safe(b.details)+'</p>'+matchRow+props.map(function(pr){return soundPropCard(b,pr)}).join('')+combined+orderRow+'<div class="brief-foot"><div class="brief-buyer"><div class="brief-avatar">'+safe((b.buyer||'C').charAt(0))+'</div><div><b style="color:#fff">'+safe(b.buyer)+'</b><p class="meta">Collector · '+(b.pitches||0)+' pitch'+((b.pitches||0)===1?'':'es')+' so far</p></div></div><span class="meta">Proposals land below the brief — itemized, per creator</span></div></article>'}
function soundBoard(){let briefs=allSoundBriefs();let kind=state.soundBriefKind||'PAIR';let cards=briefs.map(soundBriefCard).join('');
return `<div class="page-hero" style="--ph:#8B7CFF"><div class="shell"><div class="eyebrow">The Sound Board</div><h1 class="page-title">GET A SONG <span class="paint">MADE FOR YOU.</span></h1><p class="sub">Post the moment. Musicians pitch it — and for a PAIR brief, a painter proposes the artwork separately. You see every itemized line and the combined total before anyone accepts. Talk in the thread; close on the board.</p><div class="actions"><button class="primary" data-action="scrollto" data-target="post-sound-brief">POST A SOUND BRIEF ↗</button><a class="outline" href="#/sound" style="text-decoration:none;display:inline-flex;align-items:center">WALK THE TRAIL →</a></div></div></div><section class="section"><div class="shell"><div class="section-top"><div><div class="eyebrow">Open sound briefs</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">THE SOUND <span class="paint">WALL.</span></h2></div><p class="meta" style="max-width:340px">Example briefs show how the board works — the wedding Pair below carries a live dual proposal. Briefs you post live here, in this browser.</p></div><div class="brief-grid">${cards}</div></div></section><section class="section alt" id="post-sound-brief"><div class="shell two-col"><div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">POST A <span class="paint">BRIEF.</span></h2><p class="sub" style="margin-bottom:16px">A song for a moment that matters — or the full Pair, song and painting from one brief.</p><div class="panel"><form id="soundBriefForm" class="form-grid"><div class="form-group full"><label>BRIEF TYPE *</label><div class="brief-types"><label class="type-card"><input type="radio" name="sbKind" value="SONG"${kind==='SONG'?' checked':''}> <b>SONG</b><span>An original song, made for you — one musician, one itemized proposal.</span></label><label class="type-card"><input type="radio" name="sbKind" value="PAIR"${kind==='PAIR'?' checked':''}> <b>THE PAIR</b><span>A song + an original painting. Two makers, two proposals, one combined total.</span></label></div></div><div class="form-group full"><label for="sbTitle">WHAT DO YOU WANT MADE? *</label><input id="sbTitle" class="field" name="title" placeholder="e.g. A song for my parents’ 40th — and the portrait to hang beside it" required maxlength="110"></div><div class="form-group"><label for="sbGenre">GENRE WORLD *</label><select id="sbGenre" class="field" name="genre">${SOUND_WORLDS.map(function(w){return '<option>'+safe(w.name)+'</option>'}).join('')}</select></div><div class="form-group"><label for="sbBudget">BUDGET (USD) *</label><input id="sbBudget" class="field" name="budget" type="number" min="1" max="100000" step="1" placeholder="500" required></div><div class="form-group full"><label for="sbTimeline">TIMELINE *</label><select id="sbTimeline" class="field" name="timeline"><option>This week</option><option>Within a month</option><option>1–3 months</option><option>No rush — when it is right</option></select></div><div class="form-group full"><label for="sbDetails">THE DETAILS *</label><textarea id="sbDetails" class="field" name="details" placeholder="The moment, the people, the feeling — anything that helps a maker hear it." required maxlength="700"></textarea></div><div class="full"><button class="primary" type="submit">POST MY SOUND BRIEF ✦</button><p id="soundBriefMsg" style="margin-top:10px;line-height:1.6" role="alert"></p><p class="form-note">Demo board — briefs are stored in this browser only. Keep contact details out of the brief; conversations stay here.</p></div></form></div></div><aside><div class="panel"><div class="eyebrow" style="margin-bottom:6px">DEMONSTRATION ONLY</div><h3 style="margin-bottom:6px">PREPARE A DEMO PROPOSAL</h3><p class="meta" style="margin-bottom:14px">You can explore how a music proposal is structured. This demonstration is saved only in this browser and is not sent to a musician.</p><form id="soundPropForm" class="form-grid"><div class="form-group full"><label for="spBrief">FOR WHICH BRIEF?</label><select id="spBrief" class="field">${briefs.map(function(b){return '<option value="'+safe(b.id)+'">'+safe(b.title)+' ('+(b.kind==='PAIR'?'PAIR':'SONG')+')</option>'}).join('')}</select></div><div class="form-group"><label for="spLeg">YOUR LEG</label><select id="spLeg" class="field"><option value="MUSIC">Music — the song</option><option value="ART">Artwork — the painting (Pair briefs)</option></select></div><div class="form-group"><label for="spArtist">ARTIST NAME</label><input id="spArtist" class="field" maxlength="70" placeholder="The maker making this offer"></div><div class="form-group"><label>LINE ITEM 1</label><input class="field" data-slabel placeholder="e.g. Original song — full production" maxlength="90"></div><div class="form-group"><label>PRICE (USD)</label><input class="field" data-sprice type="number" min="1" max="100000" step="0.01" placeholder="300"></div><div class="form-group"><label>LINE ITEM 2</label><input class="field" data-slabel placeholder="e.g. Acoustic version" maxlength="90"></div><div class="form-group"><label>PRICE (USD)</label><input class="field" data-sprice type="number" min="1" max="100000" step="0.01" placeholder="100"></div><div class="form-group"><label for="spDays">DELIVERY ESTIMATE (DAYS)</label><input id="spDays" class="field" type="number" min="1" max="365" value="21"></div><div class="form-group"><label for="spRevisions">REVISION ROUNDS INCLUDED</label><input id="spRevisions" class="field" type="number" min="0" max="20" value="2"></div><div class="form-group full"><label>STANDARD ADD-ONS TO OFFER</label><div class="prop-offers"><label><input type="checkbox" id="spRush"> ✦ Rush (+100% of base)</label><label><input type="checkbox" id="spPrivacy"> ✦ Privacy (+50% of base)</label><label><input type="checkbox" id="spCommercial"> ✦ Commercial use (×2–3 of base)</label></div></div><div class="form-group"><label for="spMult">COMMERCIAL MULTIPLIER</label><select id="spMult" class="field"><option>2</option><option selected>2.5</option><option>3</option></select></div><div class="full"><button class="primary" type="submit">SAVE DEMO PROPOSAL</button><p id="soundPropMsg" style="margin-top:10px;line-height:1.6" role="alert"></p><p class="form-note">Demo builder — proposals live in this browser only, on the brief itself.</p></div></form></div><div class="steps" style="display:block;margin-top:20px"><div class="step"><span class="number">01</span><h3>ONE BRIEF</h3><p>Song or Pair — the moment, the budget, the deadline.</p></div><div class="step" style="margin-top:14px"><span class="number">02</span><h3>TWO PROPOSALS</h3><p>Music and artwork are proposed separately, itemized line by line, add-ons in the open.</p></div><div class="step" style="margin-top:14px"><span class="number">03</span><h3>ONE COMBINED YES</h3><p>Accept each leg when it is right. The combined total is the price — each creator keeps their own allocation, minus only their own tier fee.</p></div></div></aside></div></section>`}
let pwaLastPath=null; // last route render() served — a change = engagement (declared here: the boot render below runs before the PWA block)

/* ═══ V60 — BUYER & SELLER SECTIONS (ChatGPT ruling 2026-10-31 +
   manager market memo W1: commissions are the flagship door).
   Honesty law holds on both pages: PREVIEW status is persistent,
   protections are labeled PLANNED, nothing transactional is
   promised as live, and every figure traces to TIER_DATA or the
   printed comparison basis. ═══ */
function previewStrip(){return `<div class="preview-strip"><b>PREVIEW</b><span>PAIRED is being built in the open. Browsing, saving, the Commission Board and the lists on this page work today, on this device. Memberships are live — joining takes you to secure checkout. Artwork purchases are not yet active, and nothing here pretends otherwise.</span></div>`}
const LADDER_BANDS=[
 {name:'First Original',lo:175,hi:249,line:'The first original on your wall — a real one-of-one at a first-collector price.'},
 {name:'Everyday Statement',lo:250,hi:399,line:'The piece a room gets built around — originals with presence.'},
 {name:'Signature Piece',lo:400,hi:Infinity,line:'The anchor works: the boldest originals in the house.'}];
function ladderHTML(){let orig=all().filter(a=>identityOf(a).kind==='ORIGINAL');let maxOrig=orig.reduce((m,a)=>Math.max(m,a.price),0);let bands=LADDER_BANDS.map(b=>({b:b,pieces:orig.filter(a=>a.price>=b.lo&&a.price<=b.hi).sort((x,y)=>x.price-y.price)})).filter(x=>x.pieces.length);return `<div class="ladder-grid">${bands.map(x=>`<div class="panel band-card"><div class="eyebrow">${safe(x.b.name)}</div><div class="band-span">${money(x.b.lo)} – ${money(x.b.hi===Infinity?maxOrig:x.b.hi)}</div><p class="sub" style="margin-bottom:8px">${x.b.line}</p><p class="meta" style="margin-bottom:6px">${plural(x.pieces.length,'original')} on this rung</p>${x.pieces.map(a=>`<a class="band-row" href="#/art/${a.id}"><span class="band-title">${safe(a.title)}</span><span class="band-who">${safe(a.artist)}</span><b>${money(a.price)}</b></a>`).join('')}</div>`).join('')}</div>`}
function buyersPage(){let pieces=all();let prices=pieces.map(a=>a.price);let lo=prices.length?Math.min.apply(null,prices):0,hi=prices.length?Math.max.apply(null,prices):0;return `<section class="hero lp-hero"><div class="shell"><div class="lp-pair"><div class="hero-copy lp-copy"><div class="eyebrow">✦ For collectors · Buy art</div><h1>ART WORTH KNOWING <span class="paint">THE ARTIST</span> FOR.</h1><p class="hero-sub">Original, human-made art — and the person who made it, one tap from every frame. Every price printed in the open: the wall runs ${money(lo)} to ${money(hi)} today, and nothing hides behind a message.</p><div class="actions" style="margin-top:18px"><a class="primary cta-acid" href="#/explore" style="text-decoration:none;display:inline-flex;align-items:center">EXPLORE ART ↗</a><a class="primary" href="#/board" style="text-decoration:none;display:inline-flex;align-items:center">START A COMMISSION BRIEF ↗</a><button class="outline" data-action="scrollto" data-target="buyersJoin">JOIN THE BUYER LIST ↓</button><button class="outline" data-action="join-role" data-role="collector">CREATE A COLLECTOR ACCOUNT →</button></div><div class="proof" style="margin-top:22px"><span><b>✦</b> HUMAN-MADE ONLY</span><span><b>◉</b> ARTIST ON EVERY FRAME</span><span><b>∞</b> PRICES IN THE OPEN</span></div></div><div class="lp-frames"><div class="lp-frame lp-frame-art">${heroSpotlight()}</div>${pairSeam('MEETS')}<div class="lp-frame lp-frame-who">${heroArtistFrame()}</div></div></div></div></section>
<section class="section" style="padding-top:34px"><div class="shell">${previewStrip()}<div class="section-top"><div><div class="eyebrow eb-violet">The wall, today</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">THE COLLECTION, <span class="paint">IN THE OPEN.</span></h2><p class="sub">This is the preview catalog — real pieces by named artists, shown exactly as the marketplace will open. Purchasing is not live yet; saving, following and briefs are. Every card carries its artist, its medium and its kind.</p></div><a class="text-link" href="#/explore">OPEN THE FULL WALL ↗</a></div><div class="art-grid">${pieces.map(artCard).join('')}</div></div></section>
<section class="section alt"><div class="shell"><div class="section-top"><div><div class="eyebrow eb-amber">Find your price point</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">THREE RUNGS. <span class="paint">ALL ORIGINALS.</span></h2><p class="sub">The ladder is built from the originals actually on the wall — no invented stock, no borrowed price points. Artist-made prints start lower still: Golden Hour by Sam Rivera is ${money(175)} in the catalog above, and Otherworld by Jules Carter is ${money(190)}.</p></div></div>${ladderHTML()}<p class="meta" style="margin-top:14px">Bands are merchandising rungs over today's catalog; a rung only appears while a real original stands on it.</p></div></section>
<section class="section"><div class="shell"><div class="section-top"><div><div class="eyebrow">How buying will work</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">FROM WALL <span class="paint">TO YOUR WALL.</span></h2><p class="sub">The full path, as it will run when purchasing opens — stated now so there are no surprises later.</p></div></div><div class="bs-steps4"><div class="step"><span class="number">01</span><h3>DISCOVER IT</h3><p>Find the piece in the open — every price printed, every artist named, every listing carrying its identity record: medium, dimensions, year, condition.</p></div><div class="step"><span class="number">02</span><h3>MEET THE ARTIST</h3><p>The frame always has a person attached. Message the artist, ask anything, follow their next drop — the conversation starts before any money exists.</p></div><div class="step"><span class="number">03</span><h3>PURCHASE OR COMMISSION <em class="launch-tag">Not yet open</em></h3><p>Checkout will run piece by piece with the terms printed before money moves — or start from a brief and commission the piece that does not exist yet.</p></div><div class="step"><span class="number">04</span><h3>TRACK IT HOME <em class="launch-tag">Planned</em></h3><p>Artists pack and ship their own work. PAIRED provides shipment tracking and support along the way, until the piece is on your wall.</p></div></div></div></section>
<section class="section alt"><div class="shell"><div class="section-top"><div><div class="eyebrow eb-teal">The Paired Standard</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">REAL ART. REAL PEOPLE. <span class="paint">CLEAR EXPECTATIONS.</span></h2><p class="sub">PAIRED is being built around original, human-made art and direct relationships with independent creators. These are the standards the house is built to — printed while they are being built, not after.</p></div></div><div class="steps"><div class="step"><span class="number">✦</span><h3>HUMAN-MADE ONLY</h3><p>Every piece here is made by a person's hands. No AI-generated work is sold on PAIRED — that is a rule of the house, not a filter you have to remember to set.</p></div><div class="step"><span class="number">✦</span><h3>ARTISTS REVIEWED BEFORE ADMISSION</h3><p>Artist applications are reviewed before anyone is admitted. The wall stays small on purpose — curation is what makes a collector's trust possible.</p></div><div class="step"><span class="number">✦</span><h3>THE ARTIST'S OWN DECLARATION</h3><p>Every listing carries the maker's signed human-made declaration and identity record — recorded as given, in the artist's own words, next to the work. Ask the artist anything in the thread; that is what it is for.</p></div><div class="step"><span class="number">✦</span><h3>EVERYTHING PRINTED</h3><p>Price, medium, dimensions, condition, shipping note, returns note — printed on the listing before any conversation starts. Nothing on this wall is “DM for price.”</p></div><div class="step"><span class="number">✦</span><h3>ARTISTS SHIP · PAIRED TRACKS <em class="launch-tag">Planned</em></h3><p>The artist packs and ships their own work — it never leaves the maker's hands for a warehouse. Order and shipment tracking is planned into the buying path from the start.</p></div><div class="step"><span class="number">✦</span><h3>TERMS BEFORE MONEY <em class="launch-tag">Planned</em></h3><p>Our return and dispute terms are published on the policy page — posted before checkout opens, and linked from the footer and every listing's buy area. This house does not advertise a protection that does not exist yet.</p></div></div><div class="actions" style="margin-top:18px"><a class="outline" href="#/policy" style="text-decoration:none;display:inline-flex;align-items:center;padding:13px 20px;border-radius:12px">READ THE PAIRED POLICY →</a></div><div class="notice" style="margin-top:22px">The honest state of the house: PAIRED is currently in preview. Payments, purchases, fulfillment and purchase-protection services are not yet active. Browsing, saving, the Commission Board and the early-access lists are live today.</div></div></section>
<section class="section" id="buyersJoin"><div class="shell two-col" style="align-items:start"><div><div class="eyebrow eb-amber">Buyer early access</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">FIND YOUR <span class="paint">NEXT ORIGINAL.</span></h2><p class="sub" style="margin-bottom:18px">Join the buyer list and hear first when purchasing and commissioning open — early collectors walk in before the public line forms.</p>${doorCard('buyer')}</div><aside><div class="panel" style="border:2px solid var(--gold)"><div class="eyebrow" style="color:#ffd76a">✦ Or start from a blank wall</div><h3 style="margin-bottom:8px">THE PIECE YOU WANT MAY NOT EXIST YET.</h3><p class="sub" style="margin-bottom:14px">Post a brief on the Commission Board: artists pitch you their idea, their price and their timeline, and the thread becomes the commission. One brief — proposals, milestones, tracked delivery. Your next commission deserves more than a DM.</p><a class="primary" href="#/board" style="text-decoration:none;display:inline-flex;align-items:center">START A COMMISSION BRIEF ↗</a><p class="meta" style="margin-top:12px">Briefs you post today live on this device in the prototype — the Board opens to the Founding 100 at launch.</p></div></aside></div></section>`}
function studioPreviewPanel(){let tiles=[['MY PIECES','Every listing you publish — its state, its story, its identity record — edited in place.'],['SAVES','Who saved your work, counted piece by piece. Real interest, from named collectors.'],['INQUIRIES','Open buyer inquiries in one inbox — answered in the thread, never lost between apps.'],['COMMISSION PIPELINE','Proposals by stage — proposed, accepted, in progress, delivered, complete. Your whole commission book at a glance.'],['EARNINGS','Gross, platform fee and net, separated and plain. What you keep is never a mystery.']];return `<div class="panel" id="studioPreviewPanel"><div class="eyebrow">The Studio · preview</div><h3 style="margin-bottom:8px">YOUR COMMAND CENTER IS ALREADY LIVE.</h3><p class="sub" style="margin-bottom:18px">This is the room the dashboard opens into. The live Studio on this site already tracks all of it in your browser — the tiles below are its five instruments.</p><div class="dashboard-grid">${tiles.map(t=>`<div class="stat"><span>${t[0]}</span><p style="line-height:1.65;margin-top:8px">${t[1]}</p></div>`).join('')}</div><div class="actions"><a class="primary" href="#/studio" style="text-decoration:none;display:inline-flex;align-items:center">OPEN THE STUDIO ↗</a></div><p class="meta" style="margin-top:12px">Sign up on the Sell page and the Studio is yours — pieces, saves, inquiries, pipeline and earnings, on this device today.</p></div>`}
function sellersPage(){return `<div class="page-hero" style="--ph:#AFED66"><div class="shell"><div class="eyebrow">For artists · Sell on Paired</div><h1 class="page-title">YOUR ART DESERVES A MARKETPLACE <span class="paint">BUILT AROUND YOU.</span></h1><p class="sub" style="max-width:660px">Build your storefront, keep your name on the frame, and connect with potential buyers — on a wall where every piece is human-made, every buyer meets the artist, and the fee ladder goes down as you grow.</p><div class="actions"><button class="primary" data-action="scrollto" data-target="sellersApply">APPLY FOR THE FOUNDING 100 ↓</button><button class="outline" data-action="scrollto" data-target="studioPreview">SEE YOUR STUDIO ↓</button><button class="outline" data-action="join-role" data-role="artist">CREATE YOUR ARTIST ACCOUNT →</button><a class="outline" href="#/verify" style="text-decoration:none;display:inline-flex;align-items:center">INSTANT MEMBERSHIP →</a></div></div></div>
<section class="section" style="padding-top:34px"><div class="shell">${previewStrip()}<div class="section-top"><div><div class="eyebrow eb-violet">What Paired offers</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">A BUSINESS, <span class="paint">NOT A FEED.</span></h2></div></div><div class="bs-steps4"><div class="step"><span class="number">✦</span><h3>ORIGINAL-ART DISCOVERY</h3><p>A wall built for originals — not a feed where your painting fights phone cases and print-on-demand. Buyers come here for the real thing.</p></div><div class="step"><span class="number">✦</span><h3>DIRECT BUYER RELATIONSHIPS</h3><p>Your name rides on every frame and collectors message you directly. The relationship is yours — PAIRED never walls you off from the people who collect you.</p></div><div class="step"><span class="number">✦</span><h3>STRUCTURED COMMISSIONS</h3><p>One brief, real proposals, milestones, tracked delivery — the workflow that replaces DM chaos that dies at payment. Your next commission deserves more than a DM.</p></div><div class="step"><span class="number">✦</span><h3>COLLABORATION, BUILT IN</h3><p>THE PAIR matches painters with musicians; the Common Room gathers the house; Sound pairs a track with a canvas. Your next collaborator is already here.</p></div></div></div></section>
<section class="section alt"><div class="shell"><div class="section-top"><div><div class="eyebrow">How selling works</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">APPLY. PUBLISH. <span class="paint">GET COLLECTED.</span></h2></div></div><div class="bs-steps5"><div class="step"><span class="number">01</span><h3>APPLY</h3><p>Tell us who you are and show us your work. Applications are reviewed before admission — the bar is the value.</p></div><div class="step"><span class="number">02</span><h3>PUBLISH YOUR WORK</h3><p>List with a full identity record: medium, dimensions, year, condition — and your signed human-made declaration.</p></div><div class="step"><span class="number">03</span><h3>RECEIVE INTEREST + PROPOSALS</h3><p>Saves, follows and inquiries land in your Studio. Buyers post briefs on the Board; you pitch the ones you love.</p></div><div class="step"><span class="number">04</span><h3>MANAGE THE ORDER</h3><p>The thread holds the agreement, the milestones and the delivery — the conversation is the commission.</p></div><div class="step"><span class="number">05</span><h3>GET PAID THROUGH STRIPE CONNECT</h3><p>Artist payouts will be processed through Stripe Connect only — the one payout rail PAIRED supports. Payouts are not yet active: artwork purchases are not yet open, Stripe Connect onboarding is not yet available, and no artist payout has been made.</p></div></div></div></section>
<section class="section" id="studioPreview"><div class="shell">${studioPreviewPanel()}</div></section>
<section class="section alt"><div class="shell"><div class="section-top"><div><div class="eyebrow eb-amber">Membership, in plain terms</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">WHAT IT COSTS. <span class="paint">WHAT IT BUYS.</span></h2><p class="sub">Three doors, one house. Every tier's whole percentage is printed on its card — the platform fee is the only percentage PAIRED takes from a sale.</p></div></div>${noTrapPromise()}<div class="membership" style="margin-top:22px">${TIER_DATA.map(t=>tierCard(t,true)).join('')}</div><p class="meta" style="margin:14px 0 0">Every keep figure on this page is after the platform fee, before processing, membership and other costs. Processing is shown at checkout — before it costs you anything. Monthly, or pay in full for a year at about 10% less — every plan runs through the same secure checkout, in our name only.</p><div class="panel compare-panel" style="margin-top:22px"><div class="eyebrow">Side by side</div><h3 style="margin-bottom:10px">THE SAME HOUSE, THREE DOORS.</h3>${compareTable()}</div></div></section>
<section class="section"><div class="shell">${feeQuestionPanel()}<p class="meta" style="margin-top:12px">Assumptions, stated so the math is auditable: $200 item price, no separate shipping or gift-wrap charge, no sales tax in the processing base, single-quantity listing that sells in its first listing period (one $0.20 listing fee), US bank account, no regulatory fee (US = none), no Etsy Plus / Pattern / Ads budget, no currency conversion.</p><div class="panel" style="margin-top:22px"><div class="eyebrow">The wider wall</div><h3 style="margin-bottom:8px">WHAT THE GALLERY PLATFORMS TAKE.</h3><ul class="fee-list"><li><b>Saatchi Art</b> — 40% commission on originals</li><li><b>Artfinder</b> — 40–50% commission, depending on plan</li><li><b>Singulart</b> — 50% commission, plus a €499–€1,999/yr subscription</li></ul><p class="meta">Commission figures from each platform's own seller pages (manager's market review, 2026-10-31) — commission only, before any subscription. PAIRED's whole percentage is ${TIER_DATA.map(t=>t.fee+'%').join(' / ')} by tier.</p></div></div></section>
<section class="section alt"><div class="shell"><div class="panel" style="border:2px solid #7a3cff"><div class="eyebrow">✦ The acceptance standard</div><h3 style="margin-bottom:8px">NOT EVERYONE GETS IN. THAT IS THE POINT.</h3><p class="sub" style="margin-bottom:12px">Admission to PAIRED asks four things — stated proudly, because a wall buyers can trust is worth more to every artist standing on it:</p><ul class="fee-list"><li><b>Human-made original work</b> — made by your hands, declared in your words.</li><li><b>Work you hold the rights to sell.</b></li><li><b>Accurate listings</b> — a complete identity record, honest condition, real dimensions.</li><li><b>Professional conduct</b> — answer buyers, ship when you say you will, keep the thread honest.</li></ul><p class="sub">The bar protects your prices as much as it protects their walls.</p></div></div></section>
<section class="section"><div class="shell">${openDoorPanel()}</div></section>
<section class="section" id="sellersApply"><div class="shell two-col" style="align-items:start"><div class="panel" style="border:2px solid #ffbd24"><div class="eyebrow" style="color:#ffd76a">✦ The Founding 100</div><h3 style="margin-bottom:6px">FIRST 100 ARTISTS: PAIRED AT $${FOUNDING_PRICE}/MO, LOCKED ${FOUNDING_MONTHS} MONTHS.</h3><p class="sub" style="margin-bottom:12px">Founding artists get ${FOUNDING_FREE_DAYS} free days to onboard, pay $${FOUNDING_PRICE}/month locked for ${FOUNDING_MONTHS} months when billing begins — a saving of ${money(FOUNDING_LOCK_SAVE)} against standard Paired across the lock — and carry the Founding Paired badge forever. No billing in Phase 1: membership activates free, and the lock starts when billing does.</p><a class="text-link" href="#/founding100">SEE THE FULL FOUNDING 100 PAGE →</a></div>${doorCard('artist')}</div></section>`}

/* ═══ THE POLICY (v62, E5) — DISPUTE & RETURNS, PUBLISHED ═══
   The Director-approved policy text, published verbatim: returns,
   commissions, damage, disputes and the statement-descriptor disclosure
   exactly as drafted. It is live BEFORE any payment step exists, as the
   red line requires. (One furniture note: the draft's Support bullet
   carried an internal gate cross-reference; the published bullet keeps
   the term — the contact address published on pairedart.com.) */
function policyPage(){return `<div class="page-hero" style="--ph:#39D0C4"><div class="shell"><div class="eyebrow">✦ The Paired policy</div><h1 class="page-title">DISPUTE &amp; <span class="paint">RETURNS POLICY.</span></h1><p class="sub">The terms every PAIRED purchase runs on — published before any payment step opens, and linked from the buyer path, the footer, and every listing.</p></div></div>
<section class="section"><div class="shell policy-doc">
<h3>Buying original art on PAIRED</h3>
<p>Every piece on PAIRED is an original, human-made work sold by the artist who made it. PAIRED operates the marketplace and the payment; the artist packs and ships the work.</p>
<h3>When a sale closes</h3>
<p>When artwork purchases become available, a sale will close only after delivery is confirmed — the carrier's delivery scan or the buyer's own confirmation — under the applicable order policy. The artist's share is released on that confirmation. A work that never arrives never closes. Artwork sales are not yet active on PAIRED — this policy describes how a sale closes when artwork sales open.</p>
<h3>Returns — original works</h3>
<ul class="fee-list">
<li>If a work does not arrive — no delivery confirmation after a reasonable transit window — the buyer is refunded in full.</li>
<li>A buyer may return an original work within 14 days of delivery if it arrives damaged, or if it is materially different from its listing (medium, dimensions, or condition as described).</li>
<li>Once delivery is confirmed and the work is as described, the sale is final: a delivered, confirmed piece does not come back on change of mind.</li>
<li>To start a return: contact PAIRED support within the window with the order number and photos of the issue. PAIRED confirms eligibility, the buyer ships the work back in its original packaging, and the refund issues to the original payment method within 10 business days of the work's return delivery.</li>
<li>Return shipping is paid by PAIRED when the return is for damage or misdescription; otherwise by the buyer.</li>
</ul>
<h3>Commissions</h3>
<ul class="fee-list">
<li>Commission work is made to order and is not returnable for change of mind.</li>
<li>Each commission runs on written milestones agreed before work begins (brief → sketch/concept approval → in-progress → delivery). The buyer's approval at the concept milestone is the point of no return for the deposit.</li>
<li>If an artist cannot complete a commission, the buyer is refunded every amount paid for uncompleted milestones. If a buyer cancels after concept approval, amounts for completed milestones are earned by the artist; everything beyond is refunded.</li>
</ul>
<h3>Damage in transit</h3>
<ul class="fee-list">
<li>Report damage within 7 days of delivery with photos of the packaging and the work. PAIRED coordinates the carrier claim and the remedy (repair, replacement where possible, or refund) with the artist.</li>
</ul>
<h3>Disputes</h3>
<ul class="fee-list">
<li>Buyers and artists raise disputes with PAIRED support first. PAIRED acknowledges within 2 business days and works the dispute to a written resolution within 14 days.</li>
<li>Nothing in this policy removes any right a buyer or artist has under applicable law or with their payment provider.</li>
</ul>
<h4>Artwork order disputes</h4>
<p>When artwork purchases become available, payments associated with an order under an active dispute will be held until the dispute is resolved under PAIRED's dispute policy. Both parties will receive written notice of the outcome.</p>
<p>Artwork purchases and dispute-related payment holds are not yet active.</p>
<h4>Commission milestone disputes</h4>
<p>When commission transactions become available, later milestone payments will pause while an active dispute is being reviewed, in accordance with PAIRED's dispute policy.</p>
<p>Commission payment processing is not yet active.</p>
<h3>Membership</h3>
<ul class="fee-list">
<li>Membership is a subscription, and it cancels in two taps from your account. Cancellation stops future billing; the current period runs to its end — it is earned, not refunded.</li>
<li>Free days owe nothing. The same rule applies from the first paid period.</li>
</ul>
<h3>What your card statement will show</h3>
<p>Payments for PAIRED are processed by Apex Grid Engineering PLLC (interim, until Paired's own entity stands) — your card or bank statement will show <b>APEX GRID ENG</b> for a PAIRED purchase. That is us. (When PAIRED's own payment account opens, statements will show PAIRED instead.)</p>
<h3>Support</h3>
<ul class="fee-list">
<li>PAIRED support: the contact address published on pairedart.com.</li>
</ul>
<p class="form-note" style="margin-top:18px">An artist shipping an order? Every PAIRED parcel travels under <a class="text-link" href="#/packaging">THE PAIRED PACK &amp; SHIP STANDARD →</a></p>
</div></section>`}
/* ═══ THE PACK & SHIP STANDARD (v62) — one page, artist-facing ═══
   The shipping posture the policy assumes, written as rules an artist
   can pack by: box, corners, glassine, tracking. */
function packagingPage(){return `<div class="page-hero" style="--ph:#FFB84D"><div class="shell"><div class="eyebrow">✦ For artists · Shipping</div><h1 class="page-title">THE PAIRED <span class="paint">PACK &amp; SHIP STANDARD.</span></h1><p class="sub" style="max-width:680px">One standard for every parcel that leaves a PAIRED studio. The artist packs and ships their own work — it never leaves the maker's hands for a warehouse — and packs it like it matters, because to the person waiting for it, it does.</p></div></div>
<section class="section"><div class="shell">
<div class="steps">
<div class="step"><span class="number">01</span><h3>THE BOX</h3><p>A rigid corrugated box with at least two inches of cushion on every side — the work never touches the box wall. Framed pieces and sculpture travel double-boxed: a padded inner box floating inside a second, larger one.</p></div>
<div class="step"><span class="number">02</span><h3>CORNERS</h3><p>Corner protectors on all four corners of framed work, every time. Corners are where frames die.</p></div>
<div class="step"><span class="number">03</span><h3>THE FACE</h3><p>A glassine sheet over the face of the work before anything else touches it. Never bubble wrap, foam or plastic directly against paint, ink or print — texture transfers, and it does not come back.</p></div>
<div class="step"><span class="number">04</span><h3>FLAT + ROLLED</h3><p>Flat work ships sandwiched between two rigid boards, sealed shut and marked DO NOT BEND. Rolled prints travel in a rigid tube, wrapped in glassine, caps sealed.</p></div>
<div class="step"><span class="number">05</span><h3>WATER + VOID</h3><p>A waterproof liner bag inside every box — rain does not read labels. Fill every void so nothing shifts; a parcel that rattles is a parcel at risk.</p></div>
<div class="step"><span class="number">06</span><h3>TRACKING, ALWAYS</h3><p>Every parcel ships on a tracked service, inside the shipping window your listing prints. Enter the tracking number on the order the day it ships — the buyer watches it home from there.</p></div>
</div>
<div class="notice" style="margin-top:22px">Photograph the packed piece before you seal the box. If damage happens in transit, those photos — of the packaging and the work — are the claim: the policy gives buyers 7 days from delivery to report damage, and your packing photos are how PAIRED coordinates the remedy with the carrier. <a class="text-link" href="#/policy">READ THE POLICY →</a></div>
<div class="actions" style="margin-top:18px"><a class="primary" href="#/sellers" style="text-decoration:none;display:inline-flex;align-items:center">SELL ON PAIRED →</a><a class="outline" href="#/verify" style="text-decoration:none;display:inline-flex;align-items:center;padding:13px 20px;border-radius:12px">INSTANT MEMBERSHIP →</a></div>
</div></section>`}
/* ═══ THE OPEN DOOR (v62) — seller section block ═══
   Acceptance-terms summary + the Instant Membership line + the §2
   human verification standard in proud, public form (Director-cleared
   standard; publication rides this build — announcements wait for the
   flip, per the open-market plan's staging rule). */
function openDoorPanel(){return `<div class="panel" style="border:2px solid #39D0C4"><div class="eyebrow" style="color:#39D0C4">✦ The open door</div><h3 style="margin-bottom:8px">THE DOOR IS OPEN. THE BAR STANDS.</h3><p class="sub" style="margin-bottom:12px">Beyond the founding waves, admission runs on one published standard — the same one printed below, applied to every artist alike. Membership is a plan, never a rank; the standard is what makes the wall worth standing on.</p>
<p style="font-size:19px;line-height:1.55;margin-bottom:12px"><b style="color:#fff">Etsy sellers: instant membership.</b> Bring your shop URL and prove it is yours in one sitting: we issue a one-time code, you paste it into your shop announcement, our team matches it against your public shop page — and your shop's own sales and review history stands in for the footprint and demand legs of the standard. No queue, no waitlist.</p>
<div class="actions" style="margin-bottom:18px"><a class="primary" href="#/verify" style="text-decoration:none;display:inline-flex;align-items:center">START INSTANT MEMBERSHIP →</a><a class="outline" href="#/packaging" style="text-decoration:none;display:inline-flex;align-items:center;padding:13px 20px;border-radius:12px">THE PACK &amp; SHIP STANDARD →</a></div>
<div class="eyebrow" style="margin-bottom:8px">The verification standard — how every artist is read</div>
<ul class="fee-list">
<li><b>Identity</b> — your account stands in your real name, and the name matches your payout identity. Display names are yours; the name on file is real.</li>
<li><b>Portfolio</b> — at least five finished works in a coherent body of work. Sketches and works-in-progress do not count toward the five.</li>
<li><b>Provenance</b> — one artifact of making: an in-progress or process photo of a portfolio work, a sketch-to-final pair, or a dated studio shot with the work in it. One artifact, not a dossier.</li>
<li><b>Footprint</b> — one external presence (your shop, your site, your socials) showing the same body of work over time — or, if you have none yet, a live 10-minute video walkthrough of three works with our team.</li>
<li><b>Declaration</b> — every listing carries your signed human-made declaration, without exception. It rides on the listing exactly as you give it.</li>
<li><b>The line holds</b> — we may ask for a process photo or video for any listing at any time, and verification evidence is retained on file for the life of the account. AI-generated or stock work passed off as your own means removal of listings and account.</li>
</ul>
<p class="sub" style="margin-top:12px">The acceptance terms, in short: work you hold the rights to sell, a complete and honest identity record on every listing, professional conduct in every thread, and your work shipped to the Pack &amp; Ship Standard when it sells. Sales run under the published <a class="text-link" href="#/policy">dispute &amp; returns policy</a>. And a failed fast-lane proof is never a rejection — it routes to this same standard path, read by a person.</p></div>`}
/* ═══ INSTANT MEMBERSHIP (v62, item 8) — A WORKING SURFACE ═══
   The fast lane, walked end to end: shop URL → one-time code → placed
   → PENDING (a person verifies against the public shop page) →
   VERIFIED, or FAILED → the standard path, inline. Every state is the
   truth about where the proof stands; this surface never verifies
   itself, and says so on the page. */
function verifyPage(){
 let pk=StudioDB.myKey()||'guest';
 let p=StudioDB.proofFor(pk);
 let st=StudioDB.instantStatus(pk);
 let head=`<div class="page-hero" style="--ph:#AFED66"><div class="shell"><div class="eyebrow">✦ Instant Membership · the Etsy fast lane</div><h1 class="page-title">YOUR SHOP IS <span class="paint">YOUR PROOF.</span></h1><p class="sub" style="max-width:680px">An established Etsy shop can help you skip the standard waitlist. Prove the shop is yours, match your identity to your payout identity, and submit your verification for a human review. Our target is a decision inside 2 business days — stated as a target, not a promise.</p></div></div><section class="section" style="padding-top:34px"><div class="shell">${previewStrip()}`;
 if(pairedSignedIn()){try{pairedRefreshVerification()}catch(e){}let srvVer=(typeof window!=='undefined'&&window.__pairedVerification)||null;if(srvVer)return head+verifyServerBody(srvVer)+'</div></section>';if(srvIsDown('verify'))return head+srvDownInner()+'</div></section>'}
 let body='';
 if(st==='verified'&&p){
  body=`<div class="panel"><div class="eyebrow" style="color:var(--gold)">LOCAL PREVIEW · MEMBERSHIP STATUS NOT VERIFIED</div><h2 style="font-size:28px;margin:8px 0">YOUR MEMBERSHIP STATUS IS NOT CONFIRMED.</h2><p class="sub">This device contains a local preview record for the Instant Membership flow. It does not establish an active PAIRED membership, completed verification, or account entitlement.</p><p class="sub" style="margin-top:10px">Sign in to check your actual membership and verification status against PAIRED's engine records.</p></div>`}
 else if(st==='pending'&&p){
  body=`<div class="panel" style="border:2px solid #ffbd24"><div class="eyebrow" style="color:#ffd76a">● Proof recorded — verification in progress</div><h2 style="font-size:28px;margin:8px 0">WITH THE PAIRED TEAM NOW.</h2><p class="sub">Your code <b style="color:#fff">${safe(p.code)}</b> is recorded against <b style="color:#fff">${safe(p.shopUrl)}</b>. Here is exactly how this finishes: a member of the PAIRED team reads your public shop page and matches the code by hand. In this preview phase that check is run by a person, not a script — the target is a decision inside 2 business days, stated as a target, not a promise.</p><p class="sub" style="margin-top:10px">Leave the code in your shop announcement until this page says VERIFIED — removing it early is the one way this fails. ${p.identityMatch?'Identity leg: your legal name and your payout name match as entered ✓.':'Identity leg: the two names you entered do not match as typed — they must be the same person before activation, and the team will ask you to correct that leg.'}</p><p class="sub" style="margin-top:10px">Nothing here is instant until the check matches — we would rather say so than fake it. This page updates the moment the decision lands.</p></div>`}
 else if(st==='failed'&&p){
  body=`<div class="panel" style="border:2px solid #FF8FA3"><div class="eyebrow" style="color:#FF8FA3">✕ Not matched</div><h2 style="font-size:28px;margin:8px 0">WE COULD NOT MATCH YOUR CODE.</h2><p class="sub">The team read <b style="color:#fff">${safe(p.shopUrl)}</b> and the code was not there to match — it may have been removed before the check, the announcement may not be public, or the shop URL may point somewhere else. A failed fast-lane proof is never a rejection: try the lane again, or be read under the standard in full.</p><div class="actions" style="margin-top:14px"><button class="primary" data-action="verify-retry">TRY THE FAST LANE AGAIN →</button></div><p class="sub" style="margin-top:16px">The standard path: five finished works, one provenance artifact, your footprint — or a live 10-minute video walkthrough — identity matched to payout identity, and your declaration on every listing. Same bar, read by a person.</p><div class="actions" style="margin-top:10px"><button class="outline" data-action="verify-standard">START STANDARD VERIFICATION →</button></div></div>`}
 else if(st==='standard'&&p){
  body=`<div class="panel"><div class="eyebrow" style="color:var(--gold)">LOCAL PREVIEW · SAVED ON THIS DEVICE</div><h2 style="font-size:28px;margin:8px 0">YOUR VERIFICATION DRAFT IS SAVED.</h2><p class="sub">Your standard verification information is saved locally on this device only. It has not been submitted to PAIRED, and our team cannot see or review this record.</p><p class="sub" style="margin-top:10px">To submit verification to PAIRED, sign in and use the account-connected verification process.</p><p class="sub" style="margin-top:10px">The team reads it against the published standard: at least five finished works, one provenance artifact, an external footprint (or the video walkthrough instead), your real name matched to your payout identity, and your declaration on every listing. Verification evidence is retained on file for the life of your account — a standard that cannot be audited later is a slogan.</p><p class="sub" style="margin-top:10px">The target is a decision inside 2 business days, stated as a target. When it lands, this page — and your Studio — say so.</p><div class="actions" style="margin-top:14px"><a class="outline" href="#/sellers" style="text-decoration:none;display:inline-flex;align-items:center;padding:13px 20px;border-radius:12px">READ THE FULL STANDARD →</a></div></div>`}
 else if(st==='issued'&&p){
  body=`<div class="panel" style="border:2px solid var(--gold)"><div class="eyebrow" style="color:var(--gold)">Step 1 of 2 · your one-time code</div><h2 style="font-size:28px;margin:8px 0">PUT THIS CODE IN YOUR SHOP.</h2><div class="verify-code">${safe(p.code)}</div><p class="sub">1 · Open your Etsy shop and edit your <b style="color:#fff">shop announcement</b> — or your About section.<br>2 · Paste the code exactly as shown, and save.<br>3 · Leave it there until this page says VERIFIED, then take it back out. Nothing is sent through Etsy messages; your public page is the proof.</p><div class="eyebrow" style="margin:20px 0 8px">Step 2 of 2 · identity = payout identity</div><p class="sub" style="margin-bottom:14px">The name on your PAIRED account must be the name your payouts will carry — the same person, spelled the same way. Enter both exactly as they stand:</p><form id="verifyPlaceForm" class="form-grid"><div class="form-group"><label for="vpLegal">YOUR LEGAL NAME *</label><input id="vpLegal" class="field" name="legal" required maxlength="80" placeholder="As it stands on your ID"></div><div class="form-group"><label for="vpPayout">NAME ON YOUR PAYOUT ACCOUNT *</label><input id="vpPayout" class="field" name="payout" required maxlength="80" placeholder="As your payout record shows it"></div><div class="full"><button class="primary" type="submit">I'VE PLACED IT — START VERIFICATION →</button><p id="vpMsg" style="margin-top:10px;line-height:1.6" role="alert"></p><p class="form-note">Pressing this records your proof — it does not verify it. Verification is completed by the PAIRED team against your public shop page; this surface never marks its own homework.</p></div></form><p style="margin-top:12px"><button class="mini-btn" data-action="verify-retry">ISSUE A FRESH CODE INSTEAD</button></p></div>`}
 else{
  body=`<div class="panel"><div class="eyebrow" style="color:var(--gold)">One submission · three proofs</div><h2 style="font-size:28px;margin:8px 0">HOW INSTANT MEMBERSHIP WORKS.</h2><div class="steps"><div class="step"><span class="number">01</span><h3>SHOP OWNERSHIP</h3><p>We issue a one-time code; you paste it into your Etsy shop announcement. Our team matches it on your public shop page — no Etsy messages, nothing scraped. Your shop's own sales and review history then stands in for the footprint and demand legs of the standard, in a single artifact.</p></div><div class="step"><span class="number">02</span><h3>IDENTITY = PAYOUT IDENTITY</h3><p>Your legal name and the name on your payout account must be the same person. Mandatory — the fast lane does not relax it.</p></div><div class="step"><span class="number">03</span><h3>YOUR DECLARATION</h3><p>Every listing carries your signed human-made declaration, and your first listing carries a provenance artifact. The fast lane skips the queue — never the standard.</p></div></div><form id="verifyForm" class="form-grid" style="margin-top:20px"><div class="form-group full"><label for="vfShop">YOUR ETSY SHOP URL *</label><input id="vfShop" class="field" name="shop" placeholder="https://www.etsy.com/shop/YourShopName" maxlength="200" required></div><div class="full"><button class="primary" type="submit">ISSUE MY ONE-TIME CODE →</button><p id="vfMsg" style="margin-top:10px;line-height:1.6" role="alert"></p></div></form><p class="sub" style="margin-top:16px">No Etsy shop — or you'd rather be read in full? <button class="mini-btn" data-action="verify-standard">START STANDARD VERIFICATION →</button></p><p class="form-note" style="margin-top:10px">Starting signed out is fine: your proof attaches to your account when you sign up, and nothing is lost. In this preview, proof records live on this device; in production they live on your account, retained for its life.</p></div>`}
 return head+body+'</div></section>'}
/* ═══════════════════════════════════════════════════════════════════
   v80 — THE STUDIO WIRING: the SPA meets the production engine.
   Every surface below renders ONLY from engine records (window.__paired*
   caches filled by the refresh layer) and ONLY for a Clerk-signed-in
   session the engine answered for. Signed out or cache cold, public
   pages keep the exact v78 render; but for a SIGNED-IN session whose
   engine call has FAILED, the operational faces (Studio, Board, Common
   Room, Admin, Verify, piece/wall/brief pages) never fall back to demo
   data — they show an explicit engine-unavailable state with a retry
   (V80-02). This layer can confirm and correct, never block, and it
   never invents a number: a figure on a server face traces to an API
   record or the face shows an honest empty state. Buy doors call the
   engine and report its answer as-is:
   checkout is not configured in production, so the door answers 503
   today and the SPA says exactly that — no fake checkout, ever.
   ═══════════════════════════════════════════════════════════════════ */
function pairedBrowserLive(){try{return !!((typeof window!=='undefined'&&window.Clerk)||(typeof document!=='undefined'&&document.head&&document.head.appendChild))}catch(e){return false}}
function srvCap(s){s=String(s==null?'':s);return s?s.charAt(0).toUpperCase()+s.slice(1):''}
function srvMoney(cents){return money((Number(cents)||0)/100)}
function srvDate(iso){if(!iso)return '—';let d=new Date(iso);return isNaN(d.getTime())?'—':d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}
function srvShort(id){return String(id||'').slice(0,8)}
function srvErr(r,fb){try{let e=r&&r.data&&r.data.error;if(e)return e.message||e.code||fb;if(r)return 'the server answered '+r.status}catch(e){}return fb||'the server is not answering right now'}
/* ==== v81 — SOUND WIRING (Sound build, founder full-site order 2026-11-15) ====
   The dormant v64 Sound faces above stay exactly as they are for the
   signed-out/public read: demo tracks keep their DEMO labels and
   nothing in them sells. What v81 adds is the ENGINE lane beside them:
   real releases served by GET /v1/sound/releases, an artist Sound
   studio (presign → PUT to storage from the browser → attach →
   publish) riding the same endpoints the engine enforces, the buyer's
   Music Shelf, and buy doors that call the engine checkout with the
   v80 honest-answer handling. Pilot content from the recruiting bench
   is evidenced, NOT authorized — nothing here presents any real
   artist's track as listed or sellable; only engine records render. */
async function pairedRefreshSound(){
 if(typeof window==='undefined')return;
 if(!window.__pairedSoundTried||Date.now()-window.__pairedSoundTried>20000){
  window.__pairedSoundTried=Date.now();
  let r=await pairedApi('/v1/sound/releases',{auth:false});
  if(r&&r.ok&&r.data&&Array.isArray(r.data.releases)){window.__pairedSoundReleases=r.data.releases;if(location.hash.indexOf('#/sound')===0)render()}
  else if(pairedSignedIn())srvMarkDown('sound','sound releases read')
 }
}
async function pairedRefreshSoundStudio(){
 if(typeof window==='undefined'||!pairedSignedIn())return;
 if(srvIsDown('soundstudio'))return;
 if(!window.__pairedSoundStudioTried||Date.now()-window.__pairedSoundStudioTried>20000){
  window.__pairedSoundStudioTried=Date.now();
  let r=await pairedApi('/v1/sound/studio');
  if(r&&r.ok&&r.data){window.__pairedSoundStudio=r.data;let h=location.hash||'';if(h.indexOf('#/studio')===0||h.indexOf('#/dashboard')===0)render()}
  else srvMarkDown('soundstudio','sound studio read');
 }
 let sh=await pairedApi('/v1/sound/shelf');
 if(sh&&sh.ok&&sh.data){window.__pairedShelf=sh.data.shelf||[]}
 else srvMarkDown('soundstudio','music shelf read');
}
function srvSoundCover(r){
 let media=r.media||[];
 let c=media.find(function(m){return m.kind==='cover'})||media.find(function(m){return m.kind==='image'});
 return c&&c.url?c.url:null;
}
function srvSoundDur(sec){
 if(!sec&&sec!==0)return '';
 let m=Math.floor(sec/60),s=Math.round(sec%60);
 return m+':'+(s<10?'0':'')+s;
}
function srvSoundReleasesStrip(){
 let rels=(typeof window!=='undefined'&&window.__pairedSoundReleases)||null;
 if(srvIsDown('sound')&&pairedSignedIn())return '<section class="section"><div class="shell">'+srvDownInner()+'</div></section>';
 if(!rels||!rels.length)return '';
 let cards=rels.map(function(r){
  let cov=srvSoundCover(r);
  let rel=r.release||{};
  let tracks=(r.tracks||[]).length;
  return '<a class="srv-rel-card" href="#/sound/srvrelease/'+r.id+'">'+(cov?'<span class="srv-rel-cover" style="display:block;background-image:url(\''+safe(cov)+'\')"></span>':'')+'<b>'+safe(r.title)+'</b><span class="srv-rel-meta">'+safe(rel.artistCredit||'A PAIRED artist')+(rel.genre?' · '+safe(rel.genre):'')+' · '+tracks+' track'+(tracks===1?'':'s')+(rel.explicit?' · EXPLICIT':'')+'</span><span class="srv-rel-price">'+srvMoney(r.priceCents)+' — ON THE ENGINE</span></a>';
 }).join('');
 return '<section class="section"><div class="shell"><div class="section-top"><div><div class="eyebrow">Live on the engine</div><h2 class="section-title" style="font-size:clamp(28px,3.6vw,42px)">REAL <span class="paint">RELEASES.</span></h2></div><p class="meta" style="max-width:340px">These are live engine listings — posted by verified artists, sold at 0% commission. The demo worlds above stay labeled demos; these are the real shelf.</p></div><div class="srv-sound-grid">'+cards+'</div></div></section>';
}
function srvSoundReleasePage(id){
 try{pairedRefreshSound()}catch(e){}
 let rels=(typeof window!=='undefined'&&window.__pairedSoundReleases)||null;
 let r=rels?rels.find(function(x){return x.id===id})||null:null;
 if(!r){
  if(srvIsDown('sound')&&pairedSignedIn())return srvDownPage('THIS RELEASE.');
  return '<section class="section"><div class="shell"><div class="panel"><p class="sub">Reading this release from the engine… if it is live, it lands here in a moment.</p></div></div></section>';
 }
 let rel=r.release||{};
 let cov=srvSoundCover(r);
 let mine=srvMeId()&&srvMeId()===r.accountId;
 let tracks=(r.tracks||[]).map(function(t,i){return '<li><span>'+(i+1)+'. '+safe(t.title||'Untitled track')+'</span><span>'+srvSoundDur(t.durationSec)+'</span></li>'}).join('');
 let buyArea='';
 if(mine)buyArea='<div class="notice">This release is yours — manage it from <a class="text-link" href="#/studio">your Studio</a>. Artists never buy their own work here; the engine refuses it too.</div>';
 else buyArea='<div class="actions" style="margin-top:16px"><button class="primary" data-srv="buy" data-lid="'+r.id+'">BUY THIS RELEASE — '+srvMoney(r.priceCents)+' ✦</button></div><p class="form-note" style="margin-top:10px">Checkout runs on the engine: the release is delivered to your Music Shelf in your Studio the moment payment settles, and the artist receives 100% of this price — Paired takes no commission on music. If the payment rail is not open yet, this button says so plainly and nothing is charged.</p>'+'<p class="buy-disclosure">Your card statement will show APEX GRID ENG. Payments are processed by Apex Grid Engineering PLLC (interim, until Paired\u2019s own entity stands).</p>';
 return '<section class="section"><div class="shell"><a class="text-link" href="#/sound">← ALL SOUND</a><div class="two-col" style="margin-top:18px"><div>'+(cov?'<img src="'+safe(cov)+'" alt="Cover art for '+safe(r.title)+'" style="width:100%;border-radius:16px">':'<div class="empty">This release carries no cover art yet.</div>')+'</div><div><div class="eyebrow">Paired Sound · live release</div><h1 class="page-title" style="font-size:clamp(34px,4.6vw,54px)">'+safe(r.title)+'</h1><p class="sub">'+safe(rel.artistCredit||'A PAIRED artist')+(rel.genre?' · '+safe(rel.genre):'')+(rel.releaseType?' · '+safe(rel.releaseType.toUpperCase()):'')+(rel.explicit?' · EXPLICIT':'')+'</p>'+(r.description?'<p class="sub" style="margin-top:10px">'+safe(r.description)+'</p>':'')+'<ul class="srv-tracklist">'+tracks+'</ul>'+buyArea+'</div></div></div></section>';
}
function srvSoundStudioBlock(){
 try{pairedRefreshSoundStudio()}catch(e){}
 if(srvIsDown('soundstudio'))return '<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Paired Sound</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">MY <span class="paint">SOUND.</span></h2></div></div><div class="panel studio-panel">'+srvDownInner()+'</div>';
 let d=(typeof window!=='undefined'&&window.__pairedSoundStudio)||null;
 if(!d)return '<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Paired Sound</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">MY <span class="paint">SOUND.</span></h2></div></div><div class="panel studio-panel"><p class="sub">Reading your releases from the engine…</p></div>';
 let cap=d.capacity||{};
 let used=cap.used||{tracks:0,albums:0,storageBytes:0};
 let capLine='Tier capacity: '+(cap.tracks===null||cap.tracks===undefined?'unlimited tracks':cap.tracks+' tracks')+' · '+(cap.albums===null||cap.albums===undefined?'unlimited albums':cap.albums+' albums')+' · '+Math.round((cap.storageBytes||0)/1073741824)+' GB masters — you are using '+used.tracks+' tracks, '+used.albums+' albums, '+(Math.round((used.storageBytes||0)/104857.6)/10)+' MB. Music commission: 0% at every tier, forever.';
 let rows=d.releases&&d.releases.length?d.releases.map(function(r){
  let rel=r.release||{};
  let tc=(r.tracks||[]).length;
  return '<div class="srv-sound-row"><div><b>'+safe(r.title)+'</b><div class="srv-rel-meta">'+safe(rel.releaseType||'single')+' · '+tc+' track'+(tc===1?'':'s')+' · '+srvMoney(r.priceCents)+' · rights: '+safe(rel.rightsState||'declared')+'</div></div><span class="badge">'+safe((r.status||'draft').toUpperCase())+'</span></div>';
 }).join(''):'<div class="empty">No releases on the engine yet. Post your first track — the upload rides straight to storage, and the publish gate checks your tracks, your rights declaration and your tier capacity before anything goes live.</div>';
 return '<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Paired Sound — engine record</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">MY <span class="paint">SOUND.</span></h2></div><a class="primary" href="#/studio/soundpost" style="text-decoration:none">+ POST A RELEASE</a></div><div class="panel studio-panel"><p class="srv-cap-line">'+safe(capLine)+'</p>'+rows+'</div>';
}
function srvShelfBlock(){
 let shelf=(typeof window!=='undefined'&&window.__pairedShelf)||null;
 if(srvIsDown('soundstudio'))return '<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Owned, not just saved</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">MY MUSIC <span class="paint">SHELF.</span></h2></div></div><div class="panel studio-panel">'+srvDownInner()+'</div>';
 if(!shelf)return '<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Owned, not just saved</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">MY MUSIC <span class="paint">SHELF.</span></h2></div></div><div class="panel studio-panel"><p class="sub">Reading your shelf from the engine…</p></div>';
 if(!shelf.length)return '<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Owned, not just saved</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">MY MUSIC <span class="paint">SHELF.</span></h2></div></div><div class="panel studio-panel"><div class="empty">Your shelf is empty — releases you buy land here with their full tracks, and the download links are re-issued fresh every time you open it. A purchase never ends at a dead link.</div></div>';
 let rows=shelf.map(function(e){
  let tks=(e.tracks||[]).map(function(t){return '<div class="srv-sound-row"><div><b>'+safe(t.title||'Untitled track')+'</b><div class="srv-rel-meta">'+srvSoundDur(t.durationSec)+'</div></div>'+(t.downloadUrl?'<button class="mini-btn" data-srv="shelf-download" data-oid="'+e.orderId+'" data-url="'+safe(t.downloadUrl)+'">DOWNLOAD</button>':'<span class="badge">LINK PENDING</span>')+'</div>'}).join('');
  return '<div style="margin-bottom:18px"><h3 style="margin-bottom:4px">'+safe(e.release?e.release.title:'Release')+'</h3><p class="srv-cap-line">Bought '+srvDate(e.purchasedAt)+' · full songs, yours from this shelf.</p>'+tks+'</div>';
 }).join('');
 return '<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Owned, not just saved</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">MY MUSIC <span class="paint">SHELF.</span></h2></div></div><div class="panel studio-panel">'+rows+'</div>';
}
function studioSoundPostPage(){
 if(!pairedSignedIn())return signInGate('studio');
 let su=get(STORE.signup,null);
 let capsLine='';
 try{pairedRefreshSoundStudio()}catch(e){}
 let d=(typeof window!=='undefined'&&window.__pairedSoundStudio)||null;
 if(d&&d.capacity){let cap=d.capacity;capsLine='Your tier holds '+(cap.tracks===null||cap.tracks===undefined?'unlimited tracks':cap.tracks+' tracks')+' · '+Math.round((cap.storageBytes||0)/1073741824)+' GB of masters. The engine enforces the cap at publish — the cap printed before you begin is the cap that applies.'}
 return srvStudioHero('sell',su)+`<div class="panel"><h2 style="font-size:26px;margin-bottom:6px">POST A RELEASE — TO THE ENGINE.</h2><p class="sub" style="margin-bottom:16px">This posts to the production engine: the release is created as a draft, your master audio travels straight to storage from your browser, and then the publish gate runs — at least one track, both legs of the rights declaration, originals only at launch, and your tier capacity. If any leg cannot complete, this page says exactly which one — a draft is never dressed as published.</p>
<form id="srvSoundForm" class="form-grid">
<div class="form-group full"><label for="ssTracks">MASTER AUDIO — FULL SONGS ONLY *</label><input id="ssTracks" class="field" type="file" accept="audio/mpeg,audio/wav,audio/x-wav,audio/flac,audio/mp4,audio/ogg" multiple><p class="form-note" style="margin-top:6px">MP3, WAV, FLAC, M4A or OGG — one file per track, in album order. Full songs only; there are no previews to upload.</p></div>
<div class="form-group"><label for="ssTitle">RELEASE TITLE *</label><input id="ssTitle" class="field" name="title" maxlength="200" required placeholder="Name your release"></div>
<div class="form-group"><label for="ssPrice">PRICE (USD) *</label><input id="ssPrice" class="field" name="price" type="number" min="0.01" max="1000000" step="0.01" required placeholder="10"></div>
<div class="form-group"><label for="ssType">RELEASE TYPE *</label><select id="ssType" class="field" name="releaseType"><option value="single">Single</option><option value="ep">EP</option><option value="album">Album</option></select></div>
<div class="form-group"><label for="ssGenre">GENRE</label><input id="ssGenre" class="field" name="genre" maxlength="120" placeholder="e.g. Soul, Gospel, Indie"></div>
<div class="form-group"><label for="ssCredit">ARTIST CREDIT</label><input id="ssCredit" class="field" name="artistCredit" maxlength="200" placeholder="The name the release carries"></div>
<div class="form-group"><label for="ssDate">RELEASE DATE</label><input id="ssDate" class="field" name="releaseDate" type="date"></div>
<div class="form-group full"><label for="ssDesc">ABOUT THE RELEASE</label><textarea id="ssDesc" class="field" name="description" maxlength="4000" placeholder="The story, the sessions, who played — what should a listener know?"></textarea></div>
<div class="form-group full"><label class="id-check" for="ssExplicit"><input type="checkbox" id="ssExplicit" name="explicit"><span>This release contains explicit lyrics — label it honestly; it carries the mark everywhere it appears.</span></label></div>
<div class="form-group full"><label class="id-check" for="ssRightsRec"><input type="checkbox" id="ssRightsRec" name="rightsRecording" required><span>RIGHTS — THE RECORDING: I control the master recording of every track on this release, or I am authorized to license it here.</span></label></div>
<div class="form-group full"><label class="id-check" for="ssRightsComp"><input type="checkbox" id="ssRightsComp" name="rightsComposition" required><span>RIGHTS — THE COMPOSITION: I wrote the underlying songs, or I hold the rights / licence to sell them as downloads here. Both declarations are retained for the life of my account.</span></label></div>
<div class="form-group full"><label class="id-check" for="ssOriginal"><input type="checkbox" id="ssOriginal" name="original" required><span>ORIGINALS-ONLY AT LAUNCH: every track here is an original — no covers, no uncleared samples, no remixes of another artist's work. Those HOLD for a per-release rights review and do not publish on a declaration alone.</span></label></div>
<div class="full"><button class="primary" type="submit">POST THIS RELEASE ✦</button><p class="form-note" style="margin-top:8px">${capsLine}</p><p id="srvSoundMsg" style="margin-top:10px;line-height:1.6" role="alert"></p></div>
</form></div></div></section>`;
}
async function srvSoundForm(form){
 let msg=document.getElementById('srvSoundMsg');
 function say(t){if(msg)msg.textContent=t}
 let filesEl=document.getElementById('ssTracks');
 let files=filesEl&&filesEl.files?Array.prototype.slice.call(filesEl.files):[];
 if(!files.length){say('✕ Attach at least one master audio file — a release needs its tracks before it can exist.');return}
 let fd=new FormData(form);
 let title=(fd.get('title')||'').toString().trim();
 let price=Math.round(parseFloat((fd.get('price')||'').toString())*100);
 if(!title||!(price>0)){say('✕ A release needs a title and a price above zero — the same guards the engine runs.');return}
 say('Creating the release on the engine…');
 let cr=await pairedApi('/v1/listings',{method:'POST',body:{medium:'music',title:title,description:(fd.get('description')||'').toString(),priceCents:price,releaseType:(fd.get('releaseType')||'single').toString(),genre:(fd.get('genre')||'').toString()||null,artistCredit:(fd.get('artistCredit')||'').toString()||null,releaseDate:(fd.get('releaseDate')||'').toString()||null,explicit:!!form.querySelector('[name="explicit"]:checked'),rightsRecording:!!form.querySelector('[name="rightsRecording"]:checked'),rightsComposition:!!form.querySelector('[name="rightsComposition"]:checked'),contentKind:'original'}});
 if(!cr||!cr.ok||!cr.data||!cr.data.listing){say('✕ The engine did not create the release — '+(cr&&cr.data&&cr.data.error?cr.data.error.message:'it did not answer')+'. Nothing was posted.');return}
 let lid=cr.data.listing.id;
 for(let i=0;i<files.length;i++){
  let f=files[i];
  say('Uploading track '+(i+1)+' of '+files.length+' — '+f.name+'…');
  let ct=f.type||(f.name.toLowerCase().endsWith('.mp3')?'audio/mpeg':f.name.toLowerCase().endsWith('.wav')?'audio/wav':f.name.toLowerCase().endsWith('.flac')?'audio/flac':f.name.toLowerCase().endsWith('.m4a')?'audio/mp4':f.name.toLowerCase().endsWith('.ogg')?'audio/ogg':'');
  let pr=await pairedApi('/v1/uploads/presign',{method:'POST',body:{contentType:ct,kind:'audio'}});
  if(!pr||!pr.ok||!pr.data||!pr.data.url){say('✕ Track '+(i+1)+' could not start its upload — '+(pr&&pr.status===503?'storage is not configured on the engine yet':'the engine did not issue an upload door')+'. The release stays a draft in your Studio with the tracks that did land.');try{pairedRefreshSoundStudio()}catch(e){} return}
  let putOk=false;
  try{let put=await fetch(pr.data.url,{method:'PUT',headers:{'Content-Type':ct},body:f});putOk=!!put.ok}catch(e){putOk=false}
  if(!putOk){say('✕ Track '+(i+1)+' did not reach storage. The release stays a draft in your Studio — re-post when the pipe is clear; nothing half-uploaded is ever shown as published.');try{pairedRefreshSoundStudio()}catch(e){} return}
  let trackTitle=f.name.replace(/\.[A-Za-z0-9]+$/,'');
  let dur=await new Promise(function(res){try{let a=document.createElement('audio');a.preload='metadata';a.onloadedmetadata=function(){let d=a.duration;try{URL.revokeObjectURL(a.src)}catch(e){} res(isFinite(d)?Math.round(d):null)};a.onerror=function(){res(null)};a.src=URL.createObjectURL(f)}catch(e){res(null)}});
  let at=await pairedApi('/v1/listings/'+lid+'/media',{method:'POST',body:{key:pr.data.key,kind:'audio',title:trackTitle,sizeBytes:f.size,durationSec:dur}});
  if(!at||!at.ok){say('✕ Track '+(i+1)+' uploaded but the engine did not attach it — the release stays a draft in your Studio.');try{pairedRefreshSoundStudio()}catch(e){} return}
 }
 say('Publishing — the engine checks your tracks, your rights declaration and your tier capacity…');
 let pb=await pairedApi('/v1/listings/'+lid+'/publish',{method:'POST',body:{}});
 if(!pb||!pb.ok){say('✕ The publish gate held this release: '+(pb&&pb.data&&pb.data.error?pb.data.error.message:'the engine did not answer')+' It stays a draft in your Studio — nothing is dressed as published.');try{pairedRefreshSoundStudio()}catch(e){} return}
 say('✓ Live on the engine — your release is published to Paired Sound at 0% commission.');
 toast('Release published to the engine ✦');
 try{pairedRefreshSoundStudio();pairedRefreshSound()}catch(e){}
 setTimeout(function(){location.hash='#/studio'},900);
}
function srvShelfDownload(oid,url){
 pairedApi('/v1/orders/'+oid+'/download',{method:'POST',body:{}}).then(function(r){
  if(r&&r.ok&&url)window.open(url,'_blank');
  else toast('The download did not log — try again in a moment.');
 });
}

function srvMeId(){try{let m=window.__pairedMe;return (m&&m.account&&m.account.id)||null}catch(e){return null}}
function srvIsAdmin(){try{let m=window.__pairedMe;return !!(m&&m.roles&&m.roles.indexOf('admin')>=0)}catch(e){return false}}
function srvSavedSet(){let s={};try{let b=window.__pairedStudioBuyer;if(b&&b.saved)b.saved.forEach(function(l){s[l.id]=1})}catch(e){}return s}
function srvFollowingSet(){let s={};try{let b=window.__pairedStudioBuyer;if(b&&b.following)b.following.forEach(function(f){s[f.accountId]=1})}catch(e){}return s}
function srvBlockersText(b){if(!b)return '';if(Array.isArray(b))return b.join(', ');if(typeof b==='string')return b;try{return JSON.stringify(b)}catch(e){return ''}}
function srvConditionText(c){return {listing_published:'the piece is not published',inventory_available:'the piece is no longer available',artist_verified:'the artist is not verified yet',artist_payout_path_live:'the artist’s payout path is not live yet',buyer_is_not_seller:'you cannot buy your own piece',price_above_zero:'the piece carries no price yet',no_open_dispute_freeze:'an open dispute freezes this sale',brief_open:'the brief is no longer open',pitch_pending:'the pitch is no longer pending',payment_not_settled:'the payment has not settled',delivery_evidence_missing:'delivery evidence is missing',acceptance_window_open:'the acceptance window is still open'}[c]||String(c).replace(/_/g,' ')}
function srvRerender(){try{render()}catch(e){}}
/* V80-02 — engine-failure registry: a key lands here when its refresh
   resolves failed (null / non-ok) for a signed-in session, and clears
   on the next success. Faces consult it to show the explicit
   unavailable state instead of any demo fallback. */
let _srvDown={};
function srvIsDown(k){return !!_srvDown[k]}
function srvMarkDown(k,down){let had=!!_srvDown[k];if(down)_srvDown[k]=Date.now();else delete _srvDown[k];if(had!==!!down)srvRerender()}
function srvDownInner(){return '<div class="panel" style="border:2px solid #8a6d1d"><div class="eyebrow" style="color:#FFB03A">● Engine unavailable</div><h2 style="font-size:26px;margin:8px 0">THE ENGINE ISN’T ANSWERING.</h2><p class="sub" style="margin-bottom:14px">The engine isn’t answering — your real records are safe; this page shows them again when it responds. While you are signed in, this room never falls back to demo numbers.</p><div class="actions"><button class="primary" data-srv="retry">RETRY →</button></div></div>'}
function srvDownPage(t){return '<div class="page-hero" style="--ph:#FFB03A"><div class="shell"><div class="eyebrow">● Engine unavailable</div><h1 class="page-title">'+t+'</h1></div></div><section class="section"><div class="shell">'+srvDownInner()+'</div></section>'}
let _srvStudioFlight=null,_srvArtistFlight=null,_srvBriefsFlight=null,_srvRoomFlight=null,_srvAdminFlight=null,_srvVerFlight=null;
function pairedRefreshStudio(force){
 if(!pairedSignedIn())return;
 if(_srvStudioFlight)return;
 _srvStudioFlight=Promise.all([pairedApi('/v1/studio/seller'),pairedApi('/v1/studio/buyer')]).then(function(rs){
  _srvStudioFlight=null;
  srvMarkDown('studio',!((rs[0]&&rs[0].ok)&&(rs[1]&&rs[1].ok)));
  let changed=false;
  if(rs[0]&&rs[0].ok&&rs[0].data){if(JSON.stringify(window.__pairedStudioSeller||null)!==JSON.stringify(rs[0].data)){window.__pairedStudioSeller=rs[0].data;changed=true}}
  if(rs[1]&&rs[1].ok&&rs[1].data){if(JSON.stringify(window.__pairedStudioBuyer||null)!==JSON.stringify(rs[1].data)){window.__pairedStudioBuyer=rs[1].data;changed=true}}
  if(changed&&(location.hash||'').indexOf('#/studio')===0)srvRerender();
 });
 try{pairedRefreshArtist()}catch(e){}
}
function pairedRefreshArtist(){
 if(!pairedSignedIn())return;
 if(_srvArtistFlight)return;
 _srvArtistFlight=Promise.all([pairedApi('/v1/artist/profile'),pairedApi('/v1/artist/verification'),pairedApi('/v1/artist/connect/status')]).then(function(rs){
  _srvArtistFlight=null;
  let allOk=(rs[0]&&rs[0].ok)&&(rs[1]&&rs[1].ok)&&(rs[2]&&rs[2].ok);
  srvMarkDown('artist',!allOk);
  if(!allOk)return;
  let next={profile:rs[0].data?rs[0].data.profile:null,verification:rs[1].data,connect:rs[2].data?rs[2].data.connect:null};
  if(JSON.stringify(window.__pairedArtist||null)!==JSON.stringify(next)){window.__pairedArtist=next;let h=location.hash||'';if(h.indexOf('#/studio')===0||h.indexOf('#/verify')===0)srvRerender()}
 });
}
function pairedRefreshVerification(){
 if(!pairedSignedIn())return;
 if(_srvVerFlight)return;
 _srvVerFlight=pairedApi('/v1/artist/verification').then(function(r){
  _srvVerFlight=null;
  srvMarkDown('verify',!(r&&r.ok));
  if(r&&r.ok&&r.data){if(JSON.stringify(window.__pairedVerification||null)!==JSON.stringify(r.data)){window.__pairedVerification=r.data;if((location.hash||'').indexOf('#/verify')===0)srvRerender()}}
 });
}
function pairedRefreshBriefs(){
 if(!pairedBrowserLive())return;
 if(_srvBriefsFlight)return;
 _srvBriefsFlight=pairedApi('/v1/briefs').then(function(r){
  _srvBriefsFlight=null;
  srvMarkDown('briefs',!(r&&r.ok));
  if(r&&r.ok&&r.data){let list=r.data.briefs||[];if(JSON.stringify(window.__pairedBriefs||null)!==JSON.stringify(list)){window.__pairedBriefs=list;if((location.hash||'').indexOf('#/board')===0)srvRerender()}}
 });
}
let _srvBriefFlights={};
function pairedRefreshBrief(id){
 if(!id||!pairedBrowserLive())return;
 if(_srvBriefFlights[id])return;
 _srvBriefFlights[id]=pairedApi('/v1/briefs/'+id).then(function(r){
  delete _srvBriefFlights[id];
  if(!r){srvMarkDown('brief:'+id,true);return}
  if(r.status===404){srvMarkDown('brief:'+id,false);try{window.__pairedBriefMiss=window.__pairedBriefMiss||{};window.__pairedBriefMiss[id]=1;if((location.hash||'')==='#/brief/'+id)srvRerender()}catch(e){}return}
  if(!r.ok||!r.data||!r.data.brief){srvMarkDown('brief:'+id,true);return}
  srvMarkDown('brief:'+id,false);
  let brief=r.data.brief;
  let finish=function(pitches){let det={id:id,brief:brief,pitches:pitches};if(JSON.stringify(window.__pairedBriefDetail||null)!==JSON.stringify(det)){window.__pairedBriefDetail=det;if((location.hash||'')==='#/brief/'+id)srvRerender()}};
  if(pairedSignedIn()){pairedApi('/v1/briefs/'+id+'/pitches').then(function(pr){finish(pr&&pr.ok&&pr.data?pr.data.pitches:null)})}
  else finish(null);
 });
}
let _srvPieceFlights={};
function pairedRefreshPiece(id){
 if(!id||!pairedBrowserLive())return;
 if(_srvPieceFlights[id])return;
 _srvPieceFlights[id]=pairedApi('/v1/listings/'+id).then(function(r){
  delete _srvPieceFlights[id];
  if(!r){srvMarkDown('piece:'+id,true);return}
  window.__pairedPieces=window.__pairedPieces||{};
  if(r.status===404){srvMarkDown('piece:'+id,false);window.__pairedPieceMiss=window.__pairedPieceMiss||{};window.__pairedPieceMiss[id]=1;if((location.hash||'')==='#/piece/'+id)srvRerender();return}
  if(!r.ok){srvMarkDown('piece:'+id,true);return}
  if(r.ok&&r.data){srvMarkDown('piece:'+id,false);let l=r.data.listing||r.data;if(JSON.stringify(window.__pairedPieces[id]||null)!==JSON.stringify(l)){window.__pairedPieces[id]=l;if((location.hash||'')==='#/piece/'+id)srvRerender()}}
 });
}
let _srvWallFlights={};
function pairedRefreshWall(acct){
 if(!acct||!pairedBrowserLive())return;
 if(_srvWallFlights[acct])return;
 _srvWallFlights[acct]=pairedApi('/v1/artists/'+acct+'/listings').then(function(r){
  delete _srvWallFlights[acct];
  if(r&&r.status===404){srvMarkDown('wall:'+acct,false);window.__pairedWallMiss=window.__pairedWallMiss||{};window.__pairedWallMiss[acct]=1;if((location.hash||'')==='#/wall/'+acct)srvRerender();return}
  if(r&&r.ok&&r.data){srvMarkDown('wall:'+acct,false);window.__pairedWalls=window.__pairedWalls||{};let list=r.data.listings||[];if(JSON.stringify(window.__pairedWalls[acct]||null)!==JSON.stringify(list)){window.__pairedWalls[acct]=list;if((location.hash||'')==='#/wall/'+acct)srvRerender()}}
  else srvMarkDown('wall:'+acct,true);
 });
}
function pairedRefreshRoom(force){
 if(!pairedSignedIn())return;
 if(_srvRoomFlight)return;
 _srvRoomFlight=Promise.all([pairedApi('/v1/room/posts'),pairedApi('/v1/room/blocks')]).then(function(rs){
  _srvRoomFlight=null;
  srvMarkDown('room',!(rs[0]&&rs[0].ok));
  if(rs[0]&&rs[0].ok&&rs[0].data){let prev=(typeof window!=='undefined'&&window.__pairedRoom)||null;let next={posts:rs[0].data.posts||[],blocks:rs[1]&&rs[1].ok&&rs[1].data?(rs[1].data.blocks||[]):(prev?prev.blocks:[])};if(JSON.stringify(window.__pairedRoom||null)!==JSON.stringify(next)){window.__pairedRoom=next;let h=location.hash||'';if(h==='#/common'||h==='#/common/')srvRerender()}}
 });
}
let _srvThreadFlights={};
function pairedRefreshThread(id){
 if(!id||!pairedSignedIn())return;
 if(_srvThreadFlights[id])return;
 _srvThreadFlights[id]=pairedApi('/v1/room/posts/'+id).then(function(r){
  delete _srvThreadFlights[id];
  if(!r){srvMarkDown('thread:'+id,true);return}
  window.__pairedThreads=window.__pairedThreads||{};
  if(r.status===404){srvMarkDown('thread:'+id,false);window.__pairedThreadMiss=window.__pairedThreadMiss||{};window.__pairedThreadMiss[id]=1;if((location.hash||'')==='#/common/thread/'+id)srvRerender();return}
  if(!r.ok){srvMarkDown('thread:'+id,true);return}
  if(r.ok&&r.data){srvMarkDown('thread:'+id,false);if(JSON.stringify(window.__pairedThreads[id]||null)!==JSON.stringify(r.data)){window.__pairedThreads[id]=r.data;if((location.hash||'')==='#/common/thread/'+id)srvRerender()}}
 });
}
function pairedRefreshAdmin(){
 if(!pairedSignedIn()||!srvIsAdmin())return;
 if(_srvAdminFlight)return;
 _srvAdminFlight=Promise.all([pairedApi('/v1/admin/verifications/queue'),pairedApi('/v1/admin/founding/applications'),pairedApi('/v1/admin/reports'),pairedApi('/v1/admin/exceptions'),pairedApi('/v1/admin/orders')]).then(function(rs){
  _srvAdminFlight=null;
  /* V80-02: a failed leg must never be cached as an empty queue — the
     console either renders the full engine answer or the unavailable
     state; the previous cache, when one exists, stays untouched. */
  let allOk=rs.every(function(r){return !!(r&&r.ok)});
  srvMarkDown('admin',!allOk);
  if(!allOk)return;
  let next={verifications:rs[0].data?rs[0].data.queue:[],founding:rs[1].data,reports:rs[2].data?rs[2].data.reports:[],exceptions:rs[3].data?rs[3].data.exceptions:[],orders:rs[4].data?rs[4].data.orders:[]};
  if(JSON.stringify(window.__pairedAdmin||null)!==JSON.stringify(next)){window.__pairedAdmin=next;if((location.hash||'').indexOf('#/admin')===0)srvRerender()}
 });
}
function srvThumb(l,cls){
 let m=l.media&&l.media.length?l.media[0]:null;
 if(m&&m.url)return '<img src="'+safe(m.url)+'" alt="'+safe(l.title||'Artwork')+'" loading="lazy">';
 return '<div class="'+(cls||'')+'" style="background:'+catBg(l.category||'Painting')+';display:flex;align-items:center;justify-content:center;min-height:120px"><span style="font-family:Syne,sans-serif;font-size:30px;color:rgba(244,240,232,.85)">'+safe(monogram(l.title||'P'))+'</span></div>';
}
function srvCard(l){
 let saved=srvSavedSet()[l.id]?1:0;
 let mine=srvMeId()&&srvMeId()===l.accountId;
 let buyable=l.status==='published'&&l.inventoryState==='available'&&!mine;
 return '<article class="art-card" style="--card-hue:'+catHue(l.category||'Painting')+'"><a href="#/piece/'+l.id+'" data-srv="view" data-lid="'+l.id+'" aria-label="View '+safe(l.title)+'"><div class="art-img" style="background:'+catBg(l.category||'Painting')+'">'+srvThumb(l,'art-photo')+'<div class="art-overlay"></div><span class="tag">✦ '+(l.type==='digital'?'DIGITAL':'ORIGINAL')+'</span></div></a><div class="art-body"><div class="split-what"><span class="cat-name" style="color:'+catHue(l.category||'Painting')+'">'+safe(l.category||'')+'</span></div><h3>'+safe(l.title)+'</h3>'+(l.currentlyPublic===false?'<p class="meta">No longer on the public wall — your save stays on record.</p>':'')+'<div class="art-bottom"><strong class="price">'+srvMoney(l.priceCents)+'</strong><div class="art-actions"><button data-srv="save" data-lid="'+l.id+'" aria-label="Save artwork">'+(saved?'♥':'♡')+'</button>'+(buyable?'<button data-srv="buy" data-lid="'+l.id+'">BUY →</button>':'')+'</div></div></div></article>';
}
function srvOrderActions(o,seat){
 let f=o.fulfillment||null,st=f?f.state:null,kind=o.kind;
 let btns='';
 if(seat==='seller'){
  if(kind==='commission'&&st==='awaiting_start')btns+='<button class="mini-btn" data-srv="order-act" data-oid="'+o.id+'" data-act="start">START WORK</button>';
  if(st==='awaiting_shipment')btns+='<span class="srv-inline"><input class="field" id="srvCarrier-'+o.id+'" placeholder="Carrier" maxlength="60"><input class="field" id="srvTrack-'+o.id+'" placeholder="Tracking number" maxlength="80"><button class="mini-btn" data-srv="order-act" data-oid="'+o.id+'" data-act="ship">SHIP IT</button></span>';
  if(st==='shipped')btns+='<button class="mini-btn" data-srv="order-act" data-oid="'+o.id+'" data-act="deliver">MARK DELIVERED</button>';
  if(st==='awaiting_delivery')btns+='<span class="srv-inline"><input class="field" id="srvRef-'+o.id+'" placeholder="Delivery reference (file key or link)" maxlength="300"><button class="mini-btn" data-srv="order-act" data-oid="'+o.id+'" data-act="deliver-digital">DELIVER THE FILE</button></span>';
  if(kind==='commission'&&(st==='in_progress'||st==='revision_requested'))btns+='<span class="srv-inline"><input class="field" id="srvNote-'+o.id+'" placeholder="A note with the delivery (optional)" maxlength="300"><button class="mini-btn" data-srv="order-act" data-oid="'+o.id+'" data-act="deliver">DELIVER THE WORK</button></span>';
 }
 if(seat==='buyer'){
  if(st==='shipped')btns+='<button class="mini-btn" data-srv="order-act" data-oid="'+o.id+'" data-act="confirm">CONFIRM DELIVERY</button>';
  if(st==='delivered'&&kind==='digital')btns+='<button class="mini-btn" data-srv="order-act" data-oid="'+o.id+'" data-act="download">CONFIRM DOWNLOAD</button>';
  if(st==='delivered')btns+='<button class="mini-btn" data-srv="order-act" data-oid="'+o.id+'" data-act="accept">ACCEPT — RELEASE THE ARTIST’S SHARE</button>';
  if(st==='delivered'&&kind==='commission')btns+='<span class="srv-inline"><input class="field" id="srvNote-'+o.id+'" placeholder="What should change?" maxlength="500"><button class="mini-btn" data-srv="order-act" data-oid="'+o.id+'" data-act="revision">REQUEST REVISION</button></span>';
 }
 return btns?'<span class="row-actions">'+btns+'</span>':'';
}
function srvOrderRow(o,seat){
 let fs=o.feeSnapshot||null;
 let feeLine=fs?'<p class="track-line">Fee snapshot: '+safe(srvCap(fs.tier||''))+' tier · '+((Number(fs.rateBps)||0)/100)+'% · artist keeps '+srvMoney(fs.artistShareCents)+' · platform '+srvMoney(fs.platformShareCents)+' — locked at purchase, never re-cut</p>':'';
 let payLine=o.payment?'<p class="track-line">Payment: '+safe(o.payment.status)+(o.payment.disputeState&&o.payment.disputeState!=='none'?' · dispute: '+safe(o.payment.disputeState):'')+((Number(o.payment.refundedCents)||0)>0?' · refunded '+srvMoney(o.payment.refundedCents):'')+'</p>':'<p class="track-line">Payment: not recorded yet</p>';
 let f=o.fulfillment||null;
 let fulLine=f?'<p class="track-line">Fulfillment: '+safe(f.kind)+' · '+safe(String(f.state||'').replace(/_/g,' '))+(f.carrier?' · '+safe(f.carrier)+' '+safe(f.trackingNumber||''):'')+(f.acceptanceDueAt?' · acceptance by '+srvDate(f.acceptanceDueAt):'')+((f.downloads||0)>0?' · downloads '+f.downloads:'')+'</p>':'';
 let rel=o.release||null;
 let blockers=rel?srvBlockersText(rel.blockers):'';
 let relLines=rel?'<p class="track-line">Transfer: '+safe(rel.transferState||'not started')+'</p><p class="track-line">Payout: '+safe(rel.payoutState||'not started')+'</p>'+(blockers?'<p class="track-line">Held by: '+safe(blockers)+'</p>':''):'<p class="track-line">Transfer: not started</p><p class="track-line">Payout: not started</p>';
 return '<div class="list-row"><div class="list-info"><strong>Order '+srvShort(o.id)+'</strong><small>'+safe(srvCap(o.kind))+' · '+safe(o.status)+' · '+srvMoney(o.priceCents)+' · '+srvDate(o.createdAt)+'</small>'+feeLine+payLine+fulLine+relLines+'</div>'+srvOrderActions(o,seat)+'</div>';
}
function srvStudioHero(active,su){
 return '<div class="page-hero" style="--ph:#FFD166"><div class="shell"><div class="eyebrow">The Studio · <span class="badge" style="background:#1d5c38;color:#b8ffd2">● LIVE — ENGINE RECORDS</span></div><h1 class="page-title">YOUR CREATIVE <span class="paint">BUSINESS.</span></h1><p class="sub">Everything you create. Everywhere it goes.</p><p class="sub" style="margin-top:8px">Live from your PAIRED account — every figure in this room traces to a record on the production engine. Nothing here is stored only in this browser.</p></div></div><section class="section fill" style="padding-top:34px"><div class="shell">'+studioFaceTabs(active)+((su&&!PairedAuth.rolePreference())?'<div class="panel role-strip" style="margin:0 0 18px;border:2px solid #7a3cff"><div class="eyebrow" style="color:var(--gold)">✦ One last thing — pick your door</div><p class="sub" style="margin:6px 0 12px">You haven\'t picked your home door yet. Your account role is already set by PAIRED\'s engine — this choice only picks which dashboard opens first.</p><p class="sub" style="margin:6px 0 12px">You can switch it any time in your account. Nothing you own ever moves.</p><div class="actions"><button class="primary" data-action="set-role" data-role="artist">I’M AN ARTIST →</button><button class="outline" data-action="set-role" data-role="collector">I’M A COLLECTOR →</button></div></div>':'');
}
function srvPieceRow(l){
 let badge=l.status==='published'?'<span class="badge" style="background:#1d5c38;color:#b8ffd2">● LIVE — PUBLIC</span>':l.status==='archived'?'<span class="badge" style="background:#4a2c2c;color:#ffb3b3">ARCHIVED</span>':'<span class="badge" style="background:#4d3d12;color:#ffd76a">DRAFT</span>';
 let posted=l.status==='published'?'Posted: PUBLIC — on the wall for every collector':l.status==='archived'?'Posted: ARCHIVED — off the wall, kept on your record':'Posted: STUDIO ONLY — only you can see it';
 return '<div class="list-row"><div class="list-thumb">'+srvThumb(l)+'</div><div class="list-info"><strong>'+safe(l.title)+'</strong><small>'+srvMoney(l.priceCents)+' · '+safe(l.category)+' · '+(l.type==='digital'?'Digital':'Physical')+'</small><p class="track-line">'+posted+'</p><p class="track-line">Views '+(l.viewsCount||0)+' · Saves '+(l.savesCount||0)+(l.hasMedia?' · Photo attached':' · No photo yet')+'</p></div>'+badge+'<span class="row-actions">'+(l.status==='published'?'<a class="mini-btn" href="#/piece/'+l.id+'">OPEN</a>':'')+'<a class="mini-btn" href="#/studio/redit/'+l.id+'">EDIT</a>'+(l.status==='draft'?'<button class="mini-btn" data-srv="pub-toggle" data-lid="'+l.id+'" data-status="draft">PUBLISH</button>':'')+(l.status==='published'?'<button class="mini-btn" data-srv="pub-toggle" data-lid="'+l.id+'" data-status="published">UNPUBLISH</button>':'')+(l.status!=='archived'?'<button class="mini-btn" data-srv="archive" data-lid="'+l.id+'">ARCHIVE</button>':'')+'</span></div>';
}
function srvArtistPanels(){
 let A=(typeof window!=='undefined'&&window.__pairedArtist)||null;
 if(!A)return srvIsDown('artist')?'<div class="panel studio-panel"><div class="eyebrow" style="color:#FFB03A">● Engine unavailable</div><p class="sub" style="margin-top:8px">The engine isn’t answering — your artist record (profile, verification, payout path) is safe on the server; this panel shows it again when the engine responds.</p><div class="actions" style="margin-top:12px"><button class="primary" data-srv="retry">RETRY →</button></div></div>':'<div class="panel studio-panel"><p class="sub">Reading your artist record from the engine…</p></div>';
 let prof=A.profile||null;
 let ver=A.verification||null;
 let verified=!!(prof&&prof.verified)||!!(ver&&ver.verified);
 let profPanel='<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Your public record</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">ARTIST <span class="paint">PROFILE.</span></h2></div></div><div class="panel studio-panel">'
  +(verified?'<p style="margin-bottom:12px"><span class="hm-mark">✔ VERIFIED HUMAN-MADE</span> <span class="meta">— confirmed on your server record; this mark reads from the engine, nowhere else.</span></p>':'<p class="sub" style="margin-bottom:12px">Not verified on the server record yet — the VERIFIED HUMAN-MADE mark appears here the moment the engine record says so, and not before.</p>')
  +'<form id="srvProfileForm" class="form-grid"><div class="form-group"><label for="srvDn">DISPLAY NAME</label><input id="srvDn" class="field" name="displayName" maxlength="80" value="'+safe(prof?prof.displayName||'':'')+'" placeholder="The name collectors see"></div><div class="form-group full"><label for="srvBio">BIO</label><textarea id="srvBio" class="field" name="bio" maxlength="600" placeholder="Who you are, what you make">'+safe(prof?prof.bio||'':'')+'</textarea></div><div class="full"><button class="primary" type="submit">SAVE TO THE ENGINE →</button><p id="srvProfileMsg" style="margin-top:10px;line-height:1.6" role="alert"></p></div></form></div>';
 let v=ver?ver.verification:null;
 let verBody='';
 if(verified)verBody='<p class="sub">Your human-made verification stands on the engine record'+(v&&v.shopUrl?' — proof matched against <b style="color:#fff">'+safe(v.shopUrl)+'</b>':'')+'. It rides every surface your work appears on.</p>';
 else if(v&&(v.state==='submitted'||v.state==='under_review'))verBody='<p class="sub">● PROOF RECORDED — VERIFICATION IN PROGRESS. Your code is recorded against <b style="color:#fff">'+safe(v.shopUrl)+'</b> ('+safe(v.state.replace(/_/g,' '))+'). A member of the PAIRED team matches it on your public shop page — the target is a decision inside 2 business days, stated as a target, not a promise. Leave the code in place until the decision lands.</p>';
 else verBody=(v&&v.state==='rejected'?'<p class="sub" style="margin-bottom:12px">The last proof did not match. A failed proof is never a rejection of you — submit a fresh one below.</p>':'')+'<form id="srvVerifyForm" class="form-grid"><div class="form-group"><label for="srvShop">YOUR SHOP URL *</label><input id="srvShop" class="field" name="shopUrl" maxlength="500" required placeholder="https://www.etsy.com/shop/YourShopName"></div><div class="form-group"><label for="srvCode">THE CODE IN YOUR SHOP *</label><input id="srvCode" class="field" name="proofCode" maxlength="64" required placeholder="PAIRED-XXXXXX"></div><div class="full"><button class="primary" type="submit">SUBMIT PROOF TO THE ENGINE →</button><p id="srvVerifyMsg" style="margin-top:10px;line-height:1.6" role="alert"></p><p class="form-note">Paste the code into your shop announcement first, then submit it here — the team matches the two on your public page. Full lane: <a class="text-link" href="#/verify">INSTANT MEMBERSHIP →</a></p></div></form>';
 let verPanel='<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Human-made proof</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">VERIFICATION.</h2></div></div><div class="panel studio-panel">'+verBody+'</div>';
 let conn=A.connect||null;
 let connState=conn?conn.state:'not_started';
 let connLine={not_started:'No payout path is set up yet. Artist payouts are not yet active, and Stripe Connect onboarding is not yet available. The engine never pretends a path is live before it is.',link_issued:'Your onboarding link is issued — finish it with the payout provider and this line updates from the record.',pending:'Your payout path is being reviewed by the provider.',active:'Your payout path is LIVE on the record — this artist can be paid.',restricted:'Your payout path is restricted — the provider needs more from you before money can move.'}[connState]||connState;
 let connPanel='<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Getting paid</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">PAYOUT <span class="paint">PATH.</span></h2></div></div><div class="panel studio-panel"><p class="sub" style="margin-bottom:14px">'+connLine+'</p>'+(connState==='active'?'<span class="badge" style="background:#1d5c38;color:#b8ffd2">● PAYOUT PATH LIVE</span>':(connState==='not_started'?'<span class="badge" style="background:#3a3f4a;color:#e6ebf2">PAYOUT SETUP NOT YET AVAILABLE</span>':'<button class="primary" data-srv="connect-link">CONTINUE PAYOUT SETUP →</button>'))+'</div>';
 return profPanel+verPanel+connPanel;
}
function studioServerFace(d,su){
 let t=d.totals||{listings:0,published:0,saves:0,views:0,followers:0};
 let c=d.commissions||{pitched:0,accepted:0,rejected:0,withdrawn:0,inProgress:0,delivered:0,acceptedOrders:[]};
 let e=d.earnings||{orders:[],grossCents:0,settledArtistShareCents:0};
 let pieceRows=d.listings&&d.listings.length?d.listings.map(srvPieceRow).join(''):'<div class="empty">Your stage is empty on the engine — post your first piece and it hangs here, counted from the server record.<div class="actions" style="justify-content:center;margin-top:14px"><a class="primary" href="#/studio/post" style="text-decoration:none">POST YOUR FIRST PIECE →</a></div></div>';
 let accOrders=c.acceptedOrders&&c.acceptedOrders.length?c.acceptedOrders.map(function(a){return '<div class="list-row"><div class="list-info"><strong>Commission order '+srvShort(a.orderId)+'</strong><small>Order status: '+safe(a.orderStatus||'—')+' · Fulfillment: '+safe(a.fulfillmentState||'—')+'</small></div><span class="badge">ACCEPTED</span></div>'}).join(''):'';
 let earnRows=e.orders&&e.orders.length?e.orders.map(function(o){return srvOrderRow(o,'seller')}).join(''):'<div class="empty">No sales on the engine record yet — when a collector checks out, the order lands here with its fee snapshot, its transfer state and its payout state, line by line.</div>';
 return srvStudioHero('sell',su)+`
<div class="studio-stats" style="margin-top:22px">
<div class="stat"><b>${t.listings||0}</b><span>YOUR PIECES — ENGINE RECORD</span></div>
<div class="stat"><b>${t.published||0}</b><span>PUBLISHED TO THE WALL</span></div>
<div class="stat"><b>${t.views||0}</b><span>VIEWS, COUNTED BY THE ENGINE</span></div>
<div class="stat"><b>${t.saves||0}</b><span>SAVES ON YOUR WORK</span></div>
<div class="stat"><b>${t.followers||0}</b><span>FOLLOWERS</span></div>
</div>
<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">On your shelves</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">MY <span class="paint">PIECES.</span></h2></div><a class="primary" href="#/studio/post" style="text-decoration:none">+ POST A PIECE</a></div>
<div class="panel studio-panel">${pieceRows}</div>
<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Commissions in motion</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">MY <span class="paint">COMMISSIONS.</span></h2></div><a class="text-link" href="#/board">THE BOARD →</a></div>
<div class="panel studio-panel"><div class="studio-stats"><div class="stat"><b>${c.pitched||0}</b><span>PITCHED</span></div><div class="stat"><b>${c.accepted||0}</b><span>ACCEPTED</span></div><div class="stat"><b>${c.inProgress||0}</b><span>IN PROGRESS</span></div><div class="stat"><b>${c.delivered||0}</b><span>DELIVERED</span></div><div class="stat"><b>${c.rejected||0}</b><span>REJECTED</span></div><div class="stat"><b>${c.withdrawn||0}</b><span>WITHDRAWN</span></div></div>${accOrders||'<div class="empty">No accepted commissions yet — pitch a brief on the Board and an acceptance becomes an order here.</div>'}</div>
<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">The money, line by line</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">SALES &amp; <span class="paint">EARNINGS.</span></h2></div></div>
<div class="panel studio-panel"><div class="earn-lines"><div class="earn-row"><span>Gross (engine orders)</span><b>${srvMoney(e.grossCents)}</b></div><div class="earn-row total"><span>Settled artist share</span><b>${srvMoney(e.settledArtistShareCents)}</b></div><div class="earn-row"><span>Paid out</span><b>$0</b><span>PAID OUT — NO REAL PAYMENT HAS MOVED</span></div></div>${earnRows}<p class="form-note" style="margin-top:10px">Transfer and payout are separate states and are always shown separately above — a transfer to your payout account is not the same event as money reaching your bank.</p></div>
${srvArtistPanels()}
</div>${srvSoundStudioBlock()}</section>`;
}
function studioServerBuyFace(d,su){
 let savedHtml=d.saved&&d.saved.length?'<div class="art-grid">'+d.saved.map(srvCard).join('')+'</div>':'<div class="empty">Nothing saved on your account yet. When a piece stops you mid-scroll, tap the heart — it waits for you here, on the record, and the artist sees the count (never your name).</div>';
 let fol=d.following||[];
 let folHtml=fol.length?fol.map(function(f){return '<div class="list-row"><div class="artist-avatar avatar-mono" style="width:46px;height:46px;font-size:17px;flex:none">'+safe(monogram(f.displayName||'A'))+'</div><div class="list-info"><strong>'+safe(f.displayName||'A PAIRED artist')+'</strong>'+(f.verified?' <span class="hm-mark">✔ VERIFIED HUMAN-MADE</span>':'')+'<small>'+safe(f.bio||'New pieces surface first in your Daily Edit')+'</small></div><a class="mini-btn" href="#/wall/'+f.accountId+'">THE WALL</a><button class="mini-btn" data-srv="follow" data-acct="'+f.accountId+'">UNFOLLOW</button></div>'}).join(''):'<div class="empty">You follow nobody yet. Follow an artist and their next piece finds you first.</div>';
 let ordHtml=d.orders&&d.orders.length?d.orders.map(function(o){return srvOrderRow(o,'buyer')}).join(''):'<div class="empty">No orders on your account yet. When you check out, the order lands here with its full record — fee snapshot, fulfillment, transfer and payout states.</div>';
 let brHtml=d.briefs&&d.briefs.length?d.briefs.map(function(b){return '<div class="list-row"><div class="list-info"><strong>'+safe(b.title)+'</strong><small>'+safe(b.category||'')+' · Budget '+srvMoney(b.budgetCents)+' · '+(b.status==='canceled'?'CLOSED':safe(b.status))+' · '+(b.pitchCount||0)+' pitch'+(b.pitchCount===1?'':'es')+'</small>'+(b.status==='canceled'?briefClosureHtml(b.closedBy,b.closedAt):'')+'</div><a class="mini-btn" href="#/brief/'+b.id+'">OPEN</a>'+(b.status==='open'?'<button class="mini-btn" data-srv="brief-cancel" data-bid="'+b.id+'">CANCEL</button>':'')+'</div>'}).join(''):'<div class="empty">No briefs posted from this account yet. Post one on the Board and the pitches land here, counted by the engine.</div>';
 return srvStudioHero('buy',su)+`
<div class="section-top buy-head" style="margin-top:6px"><div><div class="eyebrow">Your collection</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">SAVED <span class="paint">PIECES.</span></h2></div><div class="stat" style="min-width:150px"><b>${(d.saved||[]).length}</b><span>SAVED BY YOU — ENGINE RECORD</span></div></div>
${savedHtml}
<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Your people</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">FOLLOWING.</h2></div></div>
<div class="panel studio-panel">${folHtml}</div>
<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">What you bought</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">MY <span class="paint">ORDERS.</span></h2></div></div>
<div class="panel studio-panel">${ordHtml}</div>
<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Demand you posted</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">MY <span class="paint">BRIEFS.</span></h2></div><a class="text-link" href="#/board">THE BOARD →</a></div>
<div class="panel studio-panel">${brHtml}</div>
${srvShelfBlock()}</div></section>`;
}
function studioServerPost(su){
 return srvStudioHero('post',su)+`<div class="panel"><h2 style="font-size:26px;margin-bottom:6px">POST A PIECE — TO THE ENGINE.</h2><p class="sub" style="margin-bottom:16px">This posts to the production engine: the piece is created as a draft, your photo travels to storage, and then it publishes to the public wall. If any leg cannot complete, this page says exactly which one — a draft is never dressed up as a listing.</p>
<form id="srvPostForm" class="form-grid">
<div class="form-group full"><label for="srvPhoto">PHOTO OF THE PIECE *</label><input id="srvPhoto" class="field" type="file" accept="image/jpeg,image/png,image/webp"><p class="form-note" style="margin-top:6px">JPG, PNG or WEBP — the formats the engine's storage accepts.</p></div>
<div class="form-group"><label for="srvTitle">TITLE *</label><input id="srvTitle" class="field" name="title" maxlength="200" required placeholder="Name your artwork"></div>
<div class="form-group"><label for="srvPrice">PRICE (USD) *</label><input id="srvPrice" class="field" name="price" type="number" min="0.01" max="1000000" step="0.01" required placeholder="250"></div>
<div class="form-group"><label for="srvCategory">CATEGORY *</label><select id="srvCategory" class="field" name="category">${CATEGORIES.map(function(c){return '<option>'+c+'</option>'}).join('')}</select></div>
<div class="form-group"><label for="srvType">KIND *</label><select id="srvType" class="field" name="type"><option value="physical">Physical — an original that ships</option><option value="digital">Digital — a file that delivers</option></select></div>
<div class="form-group full"><label for="srvDesc">TELL THE STORY</label><textarea id="srvDesc" class="field" name="description" maxlength="4000" placeholder="What inspired this piece? What should a buyer know?"></textarea></div>
<div class="form-group full"><label class="id-check" for="srvHuman"><input type="checkbox" id="srvHuman" name="humanmade" required><span>I declare this work is human-made by me — no AI generation. This declaration rides on my listing exactly as recorded; PAIRED records it and does not independently verify it.</span></label></div>
<div class="full"><button class="primary" type="submit">POST IT TO THE ENGINE ✦</button><p id="srvPostMsg" style="margin-top:10px;line-height:1.6" role="alert"></p></div>
</form></div></div></section>`;
}
function studioServerEditPage(id){
 let l=null;
 try{let d=window.__pairedStudioSeller;if(d&&d.listings)l=d.listings.find(function(x){return x.id===id})||null}catch(e){}
 if(!l){try{pairedRefreshStudio()}catch(e){}
  try{let pc=(window.__pairedPieces||{})[id];if(pc&&srvMeId()===pc.accountId)l=pc}catch(e){}
  if(!l)return srvStudioHero('sell',get(STORE.signup,null))+(srvIsDown('studio')?srvDownInner():'<div class="panel"><p class="sub">Reading this piece from the engine… if it is yours, the edit form lands here in a moment.</p></div>')+'</div></section>'}
 return srvStudioHero('sell',get(STORE.signup,null))+`<div class="panel"><h2 style="font-size:26px;margin-bottom:6px">EDIT — ${safe(l.title)}</h2><p class="sub" style="margin-bottom:16px">Changes save to the engine record. Publishing asks the engine's guards: a title and a price above zero.</p>
<form id="srvEditForm" class="form-grid" data-lid="${l.id}">
<div class="form-group"><label for="seTitle">TITLE *</label><input id="seTitle" class="field" name="title" maxlength="200" required value="${safe(l.title)}"></div>
<div class="form-group"><label for="sePrice">PRICE (USD) *</label><input id="sePrice" class="field" name="price" type="number" min="0" max="1000000" step="0.01" required value="${(Number(l.priceCents)||0)/100}"></div>
<div class="form-group"><label for="seCategory">CATEGORY *</label><select id="seCategory" class="field" name="category">${CATEGORIES.map(function(c){return '<option'+(l.category===c?' selected':'')+'>'+c+'</option>'}).join('')}</select></div>
<div class="form-group"><label for="seType">KIND *</label><select id="seType" class="field" name="type"><option value="physical"${l.type==='physical'?' selected':''}>Physical</option><option value="digital"${l.type==='digital'?' selected':''}>Digital</option></select></div>
<div class="form-group"><label for="seStatus">STATUS *</label><select id="seStatus" class="field" name="status"><option value="draft"${l.status==='draft'?' selected':''}>Draft — studio only</option><option value="published"${l.status==='published'?' selected':''}>Published — public wall</option><option value="archived"${l.status==='archived'?' selected':''}>Archived</option></select></div>
<div class="form-group full"><label for="seDesc">TELL THE STORY</label><textarea id="seDesc" class="field" name="description" maxlength="4000">${safe(l.description||'')}</textarea></div>
<div class="full"><button class="primary" type="submit">SAVE TO THE ENGINE →</button><p id="srvEditMsg" style="margin-top:10px;line-height:1.6" role="alert"></p></div>
</form></div></div></section>`;
}
function piecePage(id){
 try{pairedRefreshPiece(id)}catch(e){}
 try{pairedRefreshStudio()}catch(e){}
 if(typeof window!=='undefined'&&window.__pairedPieceMiss&&window.__pairedPieceMiss[id])return notFound();
 let l=(typeof window!=='undefined'&&window.__pairedPieces&&window.__pairedPieces[id])||null;
 if(!l)return srvIsDown('piece:'+id)?srvDownPage('THIS PIECE.'):'<section class="section"><div class="shell"><div class="panel"><p class="sub">Reading this piece from the engine…</p></div></div></section>';
 let mine=srvMeId()&&srvMeId()===l.accountId;
 let following=srvFollowingSet()[l.accountId]?1:0;
 let saved=srvSavedSet()[l.id]?1:0;
 let buyArea='';
 if(mine)buyArea='<div class="notice">This piece is yours — manage it from <a class="text-link" href="#/studio">your Studio</a>. Artists never buy their own work here; the engine refuses it too.</div>';
 else if(l.status!=='published')buyArea='<div class="notice">This piece is not on the public wall right now — its artist holds it in the studio.</div>';
 else if(l.inventoryState==='sold')buyArea='<div class="notice">This piece has sold. Its record stays here; the wall has more.</div>';
 else if(l.inventoryState==='reserved')buyArea='<div class="notice">This piece is reserved inside a checkout right now — one of one means one buyer at a time.</div>';
 else buyArea='<div class="actions"><button class="primary" data-srv="buy" data-lid="'+l.id+'">BUY THIS PIECE →</button><button class="outline" data-srv="save" data-lid="'+l.id+'">'+(saved?'♥ SAVED':'♡ SAVE')+'</button></div><p class="buy-disclosure">Your card statement will show APEX GRID ENG. Payments are processed by Apex Grid Engineering PLLC (interim, until Paired’s own entity stands).</p><p class="form-note" style="margin-top:8px">Buying runs through the production engine. The door is built; it opens for this piece when the artist’s payout path is live and commerce is activated — until then the button answers honestly and no payment is taken.</p>';
 return '<section class="section" style="padding-top:26px"><div class="shell two-col"><div class="detail-art" style="background:'+catBg(l.category||'Painting')+'">'+(l.media&&l.media.length?'<img class="art-photo" src="'+safe(l.media[0].url)+'" alt="'+safe(l.title)+'">':srvThumb(l))+'</div><div class="detail-side"><div class="eyebrow">'+safe(l.category)+' / '+(l.type==='digital'?'Digital':'Original')+'</div><h1>'+safe(l.title)+'</h1><div class="meta">An artwork by <strong style="color:#fff">a PAIRED artist</strong> · <a class="text-link" href="#/wall/'+l.accountId+'">MORE FROM THIS ARTIST →</a></div><div style="margin-top:10px"><button class="outline" data-srv="follow" data-acct="'+l.accountId+'">'+(following?'♥ FOLLOWING':'+ FOLLOW THIS ARTIST')+'</button></div><div class="detail-price paint">'+srvMoney(l.priceCents)+'</div><p>'+safe(l.description||'')+'</p><div class="chips"><span class="chip">✦ '+(l.type==='digital'?'Digital delivery':'Ships from the artist')+'</span><span class="chip">'+safe(l.status==='published'?'On the public wall':'Studio only')+'</span><span class="chip">'+safe(l.inventoryState||'available')+'</span></div>'+buyArea+'</div></div></section>';
}
function wallPage(acct){
 try{pairedRefreshWall(acct)}catch(e){}
 try{pairedRefreshStudio()}catch(e){}
 let list=(typeof window!=='undefined'&&window.__pairedWalls&&window.__pairedWalls[acct])||null;
 let following=srvFollowingSet()[acct]?1:0;
 let head='<div class="page-hero" style="--ph:#39D0C4"><div class="shell"><div class="eyebrow">One artist · the engine wall</div><h1 class="page-title">ONE ARTIST’S <span class="paint">WALL.</span></h1><p class="sub">Every published piece from this artist, served live from the production engine.</p><div class="actions" style="margin-top:14px"><button class="primary" data-srv="follow" data-acct="'+acct+'">'+(following?'♥ FOLLOWING':'+ FOLLOW THIS ARTIST')+'</button></div></div></div>';
 if(typeof window!=='undefined'&&window.__pairedWallMiss&&window.__pairedWallMiss[acct])return notFound();
 if(!list)return head+'<section class="section"><div class="shell">'+(srvIsDown('wall:'+acct)?srvDownInner():'<div class="panel"><p class="sub">Reading the wall from the engine…</p></div>')+'</div></section>';
 return head+'<section class="section"><div class="shell">'+(list.length?'<div class="art-grid">'+list.map(srvCard).join('')+'</div>':'<div class="empty">This artist has no published pieces on the wall right now.</div>')+'</div></section>';
}
function deliverableChip(b){let t=b&&b.deliverableType;if(t!=='physical'&&t!=='digital'&&t!=='service')return '';return '<span class="chip">✦ '+(t==='physical'?'Physical artwork':t==='digital'?'Digital artwork':'Service — no artwork changes hands')+'</span>'}
function srvBriefCard(b){
 let mine=srvMeId()&&srvMeId()===b.buyerAccountId;
 return '<article class="panel brief-card"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span class="chip">✦ '+safe(b.category||'Art')+'</span><span class="badge" style="background:#1d5c38;color:#b8ffd2">● LIVE BRIEF</span>'+(mine?'<span class="badge" style="background:#39284b;color:#e9daf5">✦ YOUR BRIEF</span>':'')+'</div><h3>'+safe(b.title)+'</h3><div class="brief-meta"><span class="chip">Budget '+srvMoney(b.budgetCents)+'</span><span class="chip">◷ Posted '+srvDate(b.createdAt)+'</span>'+deliverableChip(b)+'</div><p class="brief-details">'+safe(b.description||'')+'</p><div class="brief-foot"><div class="brief-buyer"><div><b style="color:#fff">A PAIRED collector</b><p class="meta">'+(b.pitchCount||0)+' pitch'+(b.pitchCount===1?'':'es')+' so far — counted from real pitches</p></div></div><span class="row-actions"><a class="mini-btn" href="#/brief/'+b.id+'">VIEW BRIEF</a>'+(mine&&b.status==='open'?'<button class="mini-btn" data-srv="brief-cancel" data-bid="'+b.id+'">CANCEL</button>':'')+'</span></div></article>';
}
function boardServer(){
 let cat=state.boardCategory||'All categories';
 let allB=(typeof window!=='undefined'&&window.__pairedBriefs)||[];
 let briefs=allB.filter(function(b){return cat==='All categories'||b.category===cat});
 let acct=get(STORE.signup,{});let poster=acct.username?acct.username:'Guest collector';
 return `<div class="page-hero grotto-hero"><div class="shell"><div class="eyebrow">The Commission Board · live</div><h1 class="page-title">ASK FOR THE <span class="paint">IMPOSSIBLE.</span></h1><p class="sub">Dreaming of a piece that does not exist yet? Post the brief. Artists read the wall, pick the dreams they love, and pitch you right here — the conversation becomes the commission.</p><div class="actions"><button class="primary" data-action="scrollto" data-target="post-brief">POST A BRIEF ↗</button><a class="outline" href="#/artists" style="text-decoration:none;display:inline-flex;align-items:center">MEET THE ARTISTS →</a></div></div></div><section class="section" style="padding-top:0"><div class="shell"><div class="notice board-status"><b>COMMISSION BOARD LIVE</b><br><b>REAL BRIEFS. REAL PROPOSALS. ONE PLACE.</b><br>Buyers can submit commission briefs, and artists can respond to published briefs with proposals.<br>Every submission is recorded by PAIRED and can be tracked by its submission reference.<br>Submitting a brief does not assign an artist. Submitting a proposal does not guarantee acceptance.</div>${intakeLookupPanel()}</div></section><section class="section"><div class="shell"><div class="section-top"><div><div class="eyebrow">Open briefs — the live wall</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">THE <span class="paint">WALL.</span></h2></div><p class="meta" style="max-width:340px">Live briefs from collectors, served by the PAIRED engine — pitch counts are counted from real pitches. While real briefs hang, the example briefs step aside.</p></div><div class="pills">${['All categories',...CATEGORIES].map(c=>`<button class="pill ${c===cat?'active':''}" data-action="board-cat" data-cat="${safe(c)}" style="--pill-hue:${catHue(c)}"${c===cat&&PRISM_CATS.indexOf(c)>=0?' data-prism="1"':''}>${safe(c)}</button>`).join('')}</div>${briefs.length?`<div class="brief-grid">${briefs.map(srvBriefCard).join('')}</div>`:'<div class="empty">No live briefs in this category yet. Yours could be the first — post it below.</div>'}</div></section><section class="section alt" id="post-brief"><div class="shell two-col"><div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">POST A <span class="paint">BRIEF.</span></h2><p class="sub" style="margin-bottom:16px">Tell the wall what you are dreaming of. Keep contact details out of the brief — conversations stay here, where they are protected. Signed in, your brief posts straight to the live board.</p><div class="panel"><form id="briefForm" class="form-grid"><div class="form-group full"><label for="bfTitle">SUBJECT — WHAT DO YOU WANT MADE? *</label><input id="bfTitle" class="field" name="title" placeholder="e.g. A portrait of my grandmother's garden — or an emote pack for your stream" required maxlength="110"></div><div class="form-group full"><label>BRIEF TYPE *</label><div class="brief-types"><label class="type-card"><input type="radio" name="briefType" value="standard" checked> <b>STANDARD</b><span>Full brief — details, timeline, revisions agreed in the thread.</span></label><label class="type-card"><input type="radio" name="briefType" value="surprise"> <b>SURPRISE ME</b><span>Fixed price · no revisions · the artist has creative freedom (Skeb-style).</span></label></div></div><div class="form-group full"><label>GAMING-NATIVE? START FROM A SHAPE</label><div class="pills" style="margin:0">${['Emote pack','Stream overlay','Avatar / VTuber art','OC / character'].map(g=>`<button type="button" class="pill" data-action="brief-idea" data-idea="${g}">${g}</button>`).join('')}</div><p class="form-note">Tap a shape to pre-fill your brief — emote packs, stream overlays, avatar / VTuber art and OC / character commissions are royalty here.</p></div><div class="form-group"><label for="bfCategory">CATEGORY *</label><select id="bfCategory" class="field" name="category">${CATEGORIES.map(c=>`<option>${c}</option>`).join('')}</select></div><div class="form-group"><label for="bfBand">BUDGET BAND *</label><select id="bfBand" class="field" name="budgetBand">${BUDGET_BANDS.map(function(b){return '<option value="'+b.label+'">'+b.label+'</option>'}).join('')}</select></div><div class="form-group"><label for="bfSize">SIZE IN MIND *</label><input id="bfSize" class="field" name="size" placeholder="e.g. 24 × 36 in — or 'a hallway wall'" required maxlength="60"></div><div class="form-group"><label for="bfTimeline">TIMELINE *</label><select id="bfTimeline" class="field" name="timeline"><option>This week</option><option>Within a month</option><option>1–3 months</option><option>No rush — when it is right</option></select></div><div class="form-group"><label for="bfDeadline">DEADLINE DATE (OPTIONAL)</label><input id="bfDeadline" class="field" name="deadline" type="date"></div><div class="form-group full"><label for="bfDeliverable">WHAT WILL BE DELIVERED? *</label><select id="bfDeliverable" class="field" name="deliverableType" required><option value="" selected>Choose one…</option><option value="physical">A physical artwork — shipped to me</option><option value="digital">A digital artwork — delivered as files</option><option value="service">A service — no artwork changes hands</option></select></div><div class="form-group full"><label for="bfDetails">THE DETAILS *</label><textarea id="bfDetails" class="field" name="details" placeholder="Size, colors, the story behind it — anything that helps an artist picture your piece." required maxlength="700"></textarea></div><div class="full">${pairedSignedIn()?'<button class="primary" type="submit">POST MY BRIEF ✦</button>':'<button class="primary" type="submit">Save private brief</button>'}<p id="briefMsg" style="margin-top:10px;line-height:1.6" role="alert"></p><p class="form-note">Posting as <b style="color:#fff">${safe(poster)}</b>${acct.username?'':' — sign up on the Sell page to post under your own name'}. ${pairedSignedIn()?'Your brief passes the same safety check as every bio: no contact info, no rough language.':'This draft is saved on this device only — it is not posted, and no artist sees it. Your brief passes the same safety check as every bio: no contact info, no rough language.'}</p></div></form></div></div><aside><div class="steps" style="display:block"><div class="step"><span class="number">01</span>${pairedSignedIn()?'<h3>POST THE DREAM</h3><p>Name the piece, the budget, and the moment it is for. Honest briefs get honest pitches.</p>':'<h3>PREPARE THE DREAM</h3><p>Name the piece, the budget, and the moment it is for. Your brief saves as a private draft on this device.</p>'}</div><div class="step" style="margin-top:14px"><span class="number">02</span><h3>ARTISTS PITCH YOU</h3><p>Artists who love your brief pitch right on the brief — price and message, on the record.</p></div><div class="step" style="margin-top:14px"><span class="number">03</span><h3>ACCEPT. COMMISSION.</h3><p>Accept a pitch and the engine opens the commission order — fee snapshot locked, delivery tracked, release on acceptance.</p></div></div></aside></div></section>`;
}
function briefPage(id){
 try{pairedRefreshBrief(id)}catch(e){}
 if(typeof window!=='undefined'&&window.__pairedBriefMiss&&window.__pairedBriefMiss[id])return notFound();
 let det=(typeof window!=='undefined'&&window.__pairedBriefDetail)||null;
 if(!det||det.id!==id)return srvIsDown('brief:'+id)?srvDownPage('THIS BRIEF.'):'<section class="section"><div class="shell"><div class="panel"><p class="sub">Reading this brief from the engine…</p></div></div></section>';
 let b=det.brief;
 let meId=srvMeId();
 let mine=!!(meId&&meId===b.buyerAccountId);
 let pitchesHtml='';
 if(b.status!=='open')pitchesHtml='<div class="notice">This brief is '+safe(b.status)+(b.status==='awarded'?' — a pitch was accepted and the commission order is on the record.':' — it no longer takes pitches.')+'</div>';
 else if(!pairedSignedIn())pitchesHtml='<div class="panel"><h3 style="margin-bottom:8px">PITCH THIS BRIEF</h3><p class="sub" style="margin-bottom:14px">Pitches ride your account — sign in and yours lands on this brief, on the record.</p><div class="actions"><a class="primary" href="#/login" style="text-decoration:none">LOG IN ✦</a><button class="outline" data-action="join-role" data-role="artist">CREATE ACCOUNT — I’M AN ARTIST →</button></div></div>';
 else if(mine){
  let ps=det.pitches;
  if(ps===null||ps===undefined)pitchesHtml='<div class="panel"><p class="sub">Reading the pitches on your brief…</p></div>';
  else if(!ps.length)pitchesHtml='<div class="panel"><p class="sub">No pitches yet — your brief is on the wall, and artists pitch when the piece grabs them.</p></div>';
  else pitchesHtml='<div class="panel"><h3 style="margin-bottom:12px">PITCHES ON YOUR BRIEF</h3>'+ps.map(function(p){return '<div class="list-row"><div class="list-info"><strong>'+srvMoney(p.priceCents)+'</strong><small>From a PAIRED artist · '+safe(p.status)+' · '+srvDate(p.createdAt)+'</small><p style="line-height:1.65;margin-top:6px">'+safe(p.message)+'</p></div>'+(p.status==='pending'?'<span class="row-actions"><button class="mini-btn" data-srv="pitch-accept" data-pid="'+p.id+'">ACCEPT — OPEN THE COMMISSION</button><button class="mini-btn" data-srv="pitch-reject" data-pid="'+p.id+'">REJECT</button></span>':'<span class="badge">'+safe(p.status.toUpperCase())+'</span>')+'</div>'}).join('')+'</div>';
 }
 else{
  let ps=det.pitches;
  let own=ps&&ps.length?ps[0]:null;
  if(own)pitchesHtml='<div class="panel"><h3 style="margin-bottom:8px">YOUR PITCH</h3><p class="sub">'+srvMoney(own.priceCents)+' · '+safe(own.status)+' · pitched '+srvDate(own.createdAt)+'</p><p style="line-height:1.65;margin-top:8px">'+safe(own.message)+'</p>'+(own.status==='pending'?'<div class="actions" style="margin-top:12px"><button class="outline" data-srv="pitch-withdraw" data-pid="'+own.id+'">WITHDRAW MY PITCH</button></div>':'')+'</div>';
  else pitchesHtml='<div class="panel"><h3 style="margin-bottom:8px">PITCH THIS BRIEF</h3><p class="sub" style="margin-bottom:14px">Your price and your pitch, on the record. If the collector accepts, the engine opens the commission order with the fee snapshot locked.</p><form id="srvPitchForm" class="form-grid" data-bid="'+b.id+'"><div class="form-group"><label for="spPrice2">YOUR PRICE (USD) *</label><input id="spPrice2" class="field" name="price" type="number" min="1" max="1000000" step="0.01" required placeholder="300"></div><div class="form-group full"><label for="spMsg2">YOUR PITCH *</label><textarea id="spMsg2" class="field" name="message" maxlength="2000" required placeholder="How you would make it — medium, approach, timeline."></textarea></div><div class="full"><button class="primary" type="submit">PITCH IT ✦</button><p id="srvPitchMsg" style="margin-top:10px;line-height:1.6" role="alert"></p></div></form></div>';
 }
 return '<div class="page-hero grotto-hero"><div class="shell"><div class="eyebrow">The Commission Board · a live brief</div><h1 class="page-title" style="font-size:clamp(30px,4.6vw,52px)">'+safe(b.title)+'</h1><div class="brief-meta" style="margin-top:14px"><span class="chip">✦ '+safe(b.category||'Art')+'</span><span class="chip">Budget '+srvMoney(b.budgetCents)+'</span><span class="chip">'+(b.pitchCount||0)+' pitch'+(b.pitchCount===1?'':'es')+' so far</span><span class="chip">'+safe(b.status)+'</span>'+(mine?'<span class="badge" style="background:#39284b;color:#e9daf5">✦ YOUR BRIEF</span>':'')+deliverableChip(b)+'</div></div></div><section class="section"><div class="shell" style="max-width:920px"><div class="panel"><h3 style="margin-bottom:10px">THE BRIEF</h3><p style="line-height:1.8;white-space:pre-wrap">'+safe(b.description||'')+'</p><p class="meta" style="margin-top:12px">Posted '+srvDate(b.createdAt)+' by a PAIRED collector · brief '+srvShort(b.id)+'</p>'+(mine&&b.status==='open'?'<div class="actions" style="margin-top:14px"><button class="outline" data-srv="brief-cancel" data-bid="'+b.id+'">CANCEL THIS BRIEF</button></div>':'')+'</div><div style="margin-top:22px">'+pitchesHtml+'</div></div></section>';
}
function srvPostCard(p,reply){
 let mine=srvMeId()&&srvMeId()===p.authorAccountId;
 return '<div class="panel room-post'+(reply?' room-reply':'')+'"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><b style="color:#fff">'+safe(p.authorName||'A PAIRED member')+'</b>'+(mine?'<span class="badge" style="background:#39284b;color:#e9daf5">YOUR POST</span>':'')+'<span class="meta">'+srvDate(p.createdAt)+'</span></div><p style="line-height:1.75;margin-top:8px;white-space:pre-wrap">'+safe(p.body)+'</p><div class="actions" style="margin-top:10px">'+(reply?'':'<a class="mini-btn" href="#/common/thread/'+p.id+'" style="text-decoration:none">'+(p.replyCount||0)+' REPLIES — OPEN THREAD</a>')+'<button class="mini-btn" data-srv="report-toggle" data-post="'+p.id+'">REPORT</button>'+(mine?'':'<button class="mini-btn" data-srv="block" data-acct="'+p.authorAccountId+'">BLOCK AUTHOR</button>')+'</div><div id="srvRep-'+p.id+'" style="display:none;margin-top:12px"><form data-srv-report="'+p.id+'" class="form-grid"><div class="form-group full"><label>WHY ARE YOU REPORTING THIS?</label><input class="field" name="reason" maxlength="500" required placeholder="A person reads every report — say it plainly."></div><div class="full"><button class="primary" type="submit">SEND THE REPORT →</button></div></form></div></div>';
}
function roomGatherings(){
 return '<section class="section alt"><div class="shell"><div class="section-top"><div><div class="eyebrow eb-teal">Scheduled gatherings</div><h2 class="section-title" style="font-size:clamp(30px,4vw,46px)">FIRST <span class="paint">GATHERINGS.</span></h2><p class="sub">Concepts, not a calendar — no dates are promised and no attendance is invented. Every gathering is a pairing: two sides of the house, one room, a host holding the thread.</p></div></div><div class="steps">'+ROOM_GATHERINGS.map((g,i)=>'<div class="step"><span class="number">0'+(i+1)+'</span><h3>'+safe(g.name.toUpperCase())+'</h3><p>'+safe(g.line)+'</p></div>').join('')+'</div></div></section>';
}
function roomLive(){
 let room=(typeof window!=='undefined'&&window.__pairedRoom)||null;
 if(!room&&srvIsDown('room'))return srvDownPage('THE COMMON ROOM.');
 let posts=room?room.posts:null;
 let blocks=room?room.blocks:[];
 let feed=posts===null?'<div class="panel"><p class="sub">Reading the room from the engine…</p></div>':(posts.length?posts.map(function(p){return srvPostCard(p,false)}).join(''):'<div class="empty">The room is open and quiet — no posts yet. The first one is yours.</div>');
 let blockHtml=blocks.length?blocks.map(function(bl){return '<div class="list-row"><div class="list-info"><strong>'+safe(bl.displayName||'A member')+'</strong><small>Blocked '+srvDate(bl.createdAt)+' — their posts are hidden from you and yours from them.</small></div><button class="mini-btn" data-srv="unblock" data-acct="'+bl.accountId+'">UNBLOCK</button></div>'}).join(''):'<p class="sub">You have blocked nobody. Blocking is two-way: it severs the room between you in both directions.</p>';
 return '<div class="page-hero" style="--ph:#39D0C4"><div class="shell"><div class="eyebrow">The Common Room · PAIRED’s gathering place</div><h1 class="page-title">WHERE CREATORS MEET <span class="paint">CREATORS.</span></h1><p class="sub">The room where the network meets itself — painters, musicians, buyers and makers, posting on real accounts. Moderated: reports go to a person.</p><div style="margin-top:16px"><span class="badge" style="background:#1d5c38;color:#b8ffd2">MEMBER ACCESS</span><p class="meta" style="margin-top:10px">A space for signed-in PAIRED members.</p></div></div></div>'
 +'<section class="section"><div class="shell" style="max-width:920px"><div class="panel"><h3 style="margin-bottom:8px">SAY IT TO THE ROOM</h3><form id="srvRoomForm" class="form-grid"><div class="form-group full"><textarea class="field" name="body" maxlength="2000" required placeholder="A question, a piece on the wall, a pairing you are hunting — the room answers with work."></textarea></div><div class="full"><button class="primary" type="submit">POST TO THE ROOM ✦</button><p id="srvRoomMsg" style="margin-top:10px;line-height:1.6" role="alert"></p><p class="form-note">Posts ride your account and are read by the room. One post at a time — the room paces itself.</p></div></form></div><div style="margin-top:22px;display:grid;gap:16px">'+feed+'</div>'
 +'<div class="section-top" style="margin-top:38px"><div><div class="eyebrow">Your boundaries</div><h2 class="section-title" style="font-size:clamp(26px,3.4vw,38px)">PEOPLE YOU’VE <span class="paint">BLOCKED.</span></h2></div></div><div class="panel studio-panel">'+blockHtml+'</div></div></section>'+roomGatherings();
}
function roomSignedOut(){
 return '<div class="page-hero" style="--ph:#39D0C4"><div class="shell"><div class="eyebrow">The Common Room · PAIRED’s gathering place</div><h1 class="page-title">WHERE CREATORS MEET <span class="paint">CREATORS.</span></h1><p class="sub">The room where the network meets itself — painters, musicians, buyers and makers in one moderated space, posting on real accounts.</p><div style="margin-top:16px"><span class="badge" style="background:#1d5c38;color:#b8ffd2">MEMBER ACCESS</span><p class="meta" style="margin-top:10px">A space for signed-in PAIRED members.</p></div></div></div>'
 +'<section class="section"><div class="shell"><div class="panel studio-door"><div class="eyebrow">Members only</div><h2 style="font-size:28px;margin:8px 0">THE ROOM IS OPEN — TO MEMBERS.</h2><p class="sub" style="margin-bottom:16px">The Common Room is live on the PAIRED engine: members read, post and reply inside. The room is members-only reading on purpose — that is what keeps it a room and not a billboard. Sign in and you are in; posting takes ten seconds.</p><div class="actions"><a class="primary" href="#/login" style="text-decoration:none">LOG IN ✦</a><button class="outline" data-action="join-role" data-role="artist">CREATE ACCOUNT — I’M AN ARTIST →</button><button class="outline" data-action="join-role" data-role="collector">I’M A COLLECTOR →</button></div></div></div></section>'+roomGatherings();
}
function roomThreadPage(id){
 if(!pairedSignedIn())return roomSignedOut();
 try{pairedRefreshThread(id)}catch(e){}
 if(typeof window!=='undefined'&&window.__pairedThreadMiss&&window.__pairedThreadMiss[id])return notFound();
 let t=(typeof window!=='undefined'&&window.__pairedThreads&&window.__pairedThreads[id])||null;
 if(!t)return srvIsDown('thread:'+id)?srvDownPage('THIS THREAD.'):'<section class="section"><div class="shell"><div class="panel"><p class="sub">Reading this thread from the engine…</p></div></div></section>';
 return '<section class="section"><div class="shell" style="max-width:920px"><div class="actions" style="margin-bottom:16px"><a class="outline" href="#/common" style="text-decoration:none;display:inline-flex;align-items:center">← BACK TO THE ROOM</a></div>'+srvPostCard(t.post,false)+'<h3 style="margin:26px 0 14px">REPLIES</h3><div style="display:grid;gap:14px">'+(t.replies&&t.replies.length?t.replies.map(function(r){return srvPostCard(r,true)}).join(''):'<div class="empty">No replies yet — the room answers work with work. Be the first.</div>')+'</div><div class="panel" style="margin-top:22px"><h3 style="margin-bottom:8px">ANSWER THE ROOM</h3><form id="srvReplyForm" class="form-grid" data-post="'+id+'"><div class="form-group full"><textarea class="field" name="body" maxlength="2000" required placeholder="Your reply — a sketch, a demo, a price, a story."></textarea></div><div class="full"><button class="primary" type="submit">REPLY ✦</button><p id="srvReplyMsg" style="margin-top:10px;line-height:1.6" role="alert"></p></div></form></div></div></section>';
}
/* ==== v99 — C-27: the intake lifecycle on the Desk founding rows.
   The engine exposes the intake record ON the founding application
   response (verdict Q8) as a NESTED object: a.intake =
   {id, reference, status, statusLabel, actionNote, closeReason,
   closedBy, closedAt} — or a.intake === null when the application has
   NO intake record (never a partially-filled object). srvFoundingIntake
   is the ONLY reader of that object; everything downstream consumes
   its normalized return. The intake record is authoritative: its
   statusLabel renders verbatim (never a site-side mapping), the raw
   code rides secondary, and closedBy is NEVER read for display — the
   Desk says "Closed by PAIRED desk". When a row's intake is null,
   absent, or unusable (no id / no status), the accessor returns null:
   the row stays visible with its canonical decision data only,
   lifecycle actions are disabled (no phantom controls), and the
   panel carries the degraded block with RETRY INTAKE DATA. */
function srvFoundingIntake(a){
 let ix=a?a.intake:null;
 if(!ix||ix.id==null||!ix.status)return null;
 return {id:ix.id,reference:ix.reference!=null?ix.reference:null,status:ix.status,statusLabel:ix.statusLabel!=null?ix.statusLabel:null,actionNote:ix.actionNote!=null?ix.actionNote:null,closeReason:ix.closeReason!=null?ix.closeReason:null,closedAt:ix.closedAt!=null?ix.closedAt:null};
}
function srvFoundingRow(a){
 let ix=srvFoundingIntake(a);
 let closed=!!(ix&&ix.status==='CLOSED');
 let info='<div class="list-info"><strong>'+safe(a.displayName||a.email||'An applicant')+'</strong><small>'+safe(a.email||'')+' · '+safe(a.status)+(a.seatNo?' · seat #'+a.seatNo:'')+' · applied '+srvDate(a.createdAt)+'</small>'+(a.note?'<p class="track-line">'+safe(a.note)+'</p>':'');
 if(ix){
  info+='<p class="track-line">'+safe(ix.statusLabel||ix.status)+'</p>';
  info+='<p class="track-line">ENGINE STATUS: '+safe(ix.status)+'</p>';
  if(ix.reference)info+='<p class="track-line">Reference: '+safe(ix.reference)+'</p>';
  if(ix.status==='ACTION_REQUIRED'&&ix.actionNote)info+='<p class="track-line">Outstanding action: '+safe(ix.actionNote)+'</p>';
  if(closed){
   if(ix.closeReason)info+='<p class="track-line">Closure reason: '+safe(ix.closeReason)+'</p>';
   if(ix.closedAt)info+='<p class="track-line">Closed '+srvDate(ix.closedAt)+'</p>';
   info+='<p class="track-line">Closed by PAIRED desk</p>';
  }
 }
 info+='</div>';
 if(closed)return '<div class="list-row">'+info+'<span class="srv-inline"><span class="badge">APPLICATION CLOSED — NO FURTHER DECISIONS AVAILABLE</span></span></div>';
 let ctrl='';
 if(a.status==='pending')ctrl+='<input class="field" id="srvFReason-'+a.id+'" placeholder="Reason — required" maxlength="500"><button class="mini-btn" data-srv="admin-fdecide" data-fid="'+a.id+'" data-decision="approved">APPROVE</button><button class="mini-btn" data-srv="admin-fdecide" data-fid="'+a.id+'" data-decision="rejected">REJECT</button>';
 else ctrl+='<span class="badge">'+safe(a.status.toUpperCase())+'</span>';
 if(ix){
  let lc='';
  if(ix.status==='RECEIVED'||ix.status==='UNDER_REVIEW'||ix.status==='ACTION_REQUIRED'){
   lc+='<input class="field" id="srvIReason-'+ix.id+'" placeholder="Reason — required" maxlength="500">';
   if(ix.status==='RECEIVED')lc+='<button class="mini-btn" data-srv="admin-itransition" data-iid="'+ix.id+'" data-imode="mark">MARK UNDER REVIEW</button>';
   if(ix.status==='ACTION_REQUIRED')lc+='<button class="mini-btn" data-srv="admin-itransition" data-iid="'+ix.id+'" data-imode="return">RETURN TO REVIEW</button>';
   if(ix.status==='RECEIVED'||ix.status==='UNDER_REVIEW')lc+='<input class="field" id="srvIAction-'+ix.id+'" placeholder="Describe exactly what the applicant needs to provide or correct." maxlength="1000"><button class="mini-btn" data-srv="admin-irequest" data-iid="'+ix.id+'">REQUEST INFORMATION</button>';
  }
  if(a.status==='pending'){
   lc+='<span><strong>DECISION REQUIRED BEFORE CLOSURE</strong><br>This founding application still has a pending cohort decision. Approve or decline the application before closing its intake record.</span>';
  }else{
   lc+='<input class="field" id="srvICloseReason-'+ix.id+'" placeholder="Enter the reason this application is being closed." maxlength="500"><button class="mini-btn" data-srv="admin-iclose" data-iid="'+ix.id+'">CLOSE APPLICATION</button>';
  }
  if(lc)ctrl+='<span class="srv-inline">'+lc+'</span>';
 }
 return '<div class="list-row">'+info+'<span class="srv-inline">'+ctrl+'</span></div>';
}
function adminPage(){
 if(!pairedSignedIn())return '<section class="section"><div class="shell"><div class="panel"><h2 style="font-size:26px;margin-bottom:8px">THE PAIRED DESK.</h2><p class="sub">Sign in with an account that carries the admin role.</p><div class="actions" style="margin-top:14px"><a class="primary" href="#/login" style="text-decoration:none">LOG IN ✦</a></div></div></div></section>';
 try{pairedRefreshMe()}catch(e){}
 if(!srvIsAdmin()){
  if(!(typeof window!=='undefined'&&window.__pairedMe))return srvIsDown('me')?'<section class="section"><div class="shell">'+srvDownInner()+'</div></section>':'<section class="section"><div class="shell"><div class="panel"><p class="sub">Checking your role with the engine…</p></div></div></section>';
  return '<section class="section"><div class="shell"><div class="panel"><h2 style="font-size:26px;margin-bottom:8px">NOT YOUR DOOR.</h2><p class="sub">This console belongs to the PAIRED desk — your account does not carry the admin role on the engine record.</p></div></div></section>';
 }
 try{pairedRefreshAdmin()}catch(e){}
 let A=(typeof window!=='undefined'&&window.__pairedAdmin)||null;
 let head='<div class="page-hero" style="--ph:#8B7CFF"><div class="shell"><div class="eyebrow">The PAIRED desk · ops console</div><h1 class="page-title">ADMIN.</h1><p class="sub">Plain on purpose: queues from the engine, decisions with reasons. Every reason below IS the audit record — no decision lands without one.</p></div></div>';
 if(!A)return head+'<section class="section"><div class="shell">'+(srvIsDown('admin')?srvDownInner():'<div class="panel"><p class="sub">Reading the queues from the engine…</p></div>')+'</div></section>';
 let vRows=A.verifications.length?A.verifications.map(function(v){return '<div class="list-row"><div class="list-info"><strong>'+safe(v.displayName||v.email||'An artist')+'</strong><small>'+safe(v.email||'')+' · '+safe(v.state)+' · submitted '+srvDate(v.submittedAt)+'</small><p class="track-line">Shop: '+safe(v.shopUrl)+'</p></div><span class="srv-inline"><select class="field" id="srvVState-'+v.id+'"><option value="under_review">UNDER REVIEW</option><option value="verified">VERIFIED</option><option value="rejected">REJECTED</option></select><input class="field" id="srvVNotes-'+v.id+'" placeholder="Decision notes — required" maxlength="500"><button class="mini-btn" data-srv="admin-vdecide" data-vid="'+v.id+'">DECIDE</button></span></div>'}).join(''):'<div class="empty">The verification queue is empty — no open proofs.</div>';
 let f=A.founding;
 let fRows=f&&f.applications.length?((f.applications.some(function(a){return !srvFoundingIntake(a)})?'<div class="empty"><strong>INTAKE DATA UNAVAILABLE</strong><br>Founding application records are available, but the latest intake lifecycle information could not be retrieved.<br>Lifecycle actions are temporarily disabled until the intake record can be verified.<br><button class="mini-btn" data-srv="admin-iretry">RETRY INTAKE DATA</button></div>':'')+f.applications.map(function(a){return srvFoundingRow(a)}).join('')):'<div class="empty">No founding applications on the record.</div>';
 let rRows=A.reports.length?A.reports.map(function(r){return '<div class="list-row"><div class="list-info"><strong>Report '+srvShort(r.id)+'</strong><small>'+safe(r.state)+' · by '+safe(r.reporterEmail||'a member')+' · '+srvDate(r.createdAt)+'</small><p class="track-line">Reason: '+safe(r.reason)+'</p>'+(r.postBody?'<p class="track-line">Post: “'+safe(r.postBody)+'” ('+safe(r.postStatus||'')+')</p>':'')+'</div><span class="srv-inline"><input class="field" id="srvRReason-'+r.id+'" placeholder="Reason — required" maxlength="500"><button class="mini-btn" data-srv="admin-rdecide" data-rid="'+r.id+'" data-decision="actioned">ACTIONED</button><button class="mini-btn" data-srv="admin-rdecide" data-rid="'+r.id+'" data-decision="dismissed">DISMISS</button>'+(r.postId?'<button class="mini-btn" data-srv="admin-moderate" data-rid="'+r.id+'" data-post="'+r.postId+'" data-mact="hide">HIDE POST</button><button class="mini-btn" data-srv="admin-moderate" data-rid="'+r.id+'" data-post="'+r.postId+'" data-mact="remove">REMOVE POST</button><button class="mini-btn" data-srv="admin-moderate" data-rid="'+r.id+'" data-post="'+r.postId+'" data-mact="restore">RESTORE POST</button>':'')+'</span></div>'}).join(''):'<div class="empty">No open reports.</div>';
 let xRows=A.exceptions.length?A.exceptions.map(function(x){return '<div class="list-row"><div class="list-info"><strong>'+safe(x.kind)+'</strong><small>'+safe(x.state)+' · '+srvDate(x.createdAt)+(x.orderId?' · order '+srvShort(x.orderId):'')+(x.accountId?' · account '+srvShort(x.accountId):'')+'</small><p class="track-line">'+safe(typeof x.detail==='string'?x.detail:JSON.stringify(x.detail||{}))+'</p></div>'+(x.state==='open'?'<span class="srv-inline"><input class="field" id="srvXReason-'+x.id+'" placeholder="Reason — required" maxlength="500"><button class="mini-btn" data-srv="admin-exc" data-xid="'+x.id+'" data-how="acknowledge">ACKNOWLEDGE</button><button class="mini-btn" data-srv="admin-exc" data-xid="'+x.id+'" data-how="resolve">RESOLVE</button></span>':'<span class="badge">'+safe(x.state.toUpperCase())+'</span>')+'</div>'}).join(''):'<div class="empty">No open exceptions — the reconciliation loop is quiet.</div>';
 let oRows=A.orders.length?A.orders.map(function(o){return '<div class="list-row"><div class="list-info"><strong>Order '+srvShort(o.id)+'</strong><small>'+safe(o.kind)+' · '+safe(o.status)+' · '+srvMoney(o.priceCents)+' · buyer '+srvShort(o.buyerAccountId)+' · artist '+srvShort(o.artistAccountId)+'</small></div><span class="srv-inline"><input class="field" id="srvOReason-'+o.id+'" placeholder="Reason — required" maxlength="500"><button class="mini-btn" data-srv="admin-release" data-oid="'+o.id+'">RELEASE</button><button class="mini-btn" data-srv="admin-marklost" data-oid="'+o.id+'">MARK LOST</button></span></div>'}).join(''):'<div class="empty">No orders on the record.</div>';
 return head+'<section class="section"><div class="shell">'
 +'<div class="section-top"><div><div class="eyebrow">Proof queue</div><h2 class="section-title" style="font-size:clamp(26px,3.4vw,38px)">VERIFICATIONS.</h2></div></div><div class="panel studio-panel">'+vRows+'</div>'
 +'<div class="section-top" style="margin-top:34px"><div><div class="eyebrow">The cohort</div><h2 class="section-title" style="font-size:clamp(26px,3.4vw,38px)">FOUNDING APPLICATIONS.</h2></div><p class="meta">Seats claimed: '+(f?f.seatsClaimed:0)+' of '+(f?f.seatsTotal:100)+' — engine record</p></div><div class="panel studio-panel">'+fRows+'</div>'
 +'<div class="section-top" style="margin-top:34px"><div><div class="eyebrow">Moderation</div><h2 class="section-title" style="font-size:clamp(26px,3.4vw,38px)">REPORTS.</h2></div></div><div class="panel studio-panel">'+rRows+'</div>'
 +'<div class="section-top" style="margin-top:34px"><div><div class="eyebrow">Reconciliation</div><h2 class="section-title" style="font-size:clamp(26px,3.4vw,38px)">EXCEPTIONS.</h2></div></div><div class="panel studio-panel">'+xRows+'</div>'
 +'<div class="section-top" style="margin-top:34px"><div><div class="eyebrow">Money oversight</div><h2 class="section-title" style="font-size:clamp(26px,3.4vw,38px)">ORDERS.</h2></div></div><div class="panel studio-panel">'+oRows+'</div>'
 +'</div></section>';
}
function srvVerifyFormHtml(){
 let sug='PAIRED-'+Math.random().toString(36).slice(2,8).toUpperCase();
 return '<form id="srvVerifyForm" class="form-grid"><div class="form-group"><label for="srvShop2">YOUR SHOP URL *</label><input id="srvShop2" class="field" name="shopUrl" maxlength="500" required placeholder="https://www.etsy.com/shop/YourShopName"></div><div class="form-group"><label for="srvCode2">THE CODE IN YOUR SHOP *</label><input id="srvCode2" class="field" name="proofCode" maxlength="64" required value="'+sug+'"></div><div class="full"><button class="primary" type="submit">SUBMIT PROOF TO THE ENGINE →</button><p id="srvVerifyMsg" style="margin-top:10px;line-height:1.6" role="alert"></p><p class="form-note">1 · Paste the code into your shop announcement and save. 2 · Submit the same code here with your shop URL. 3 · A member of the PAIRED team matches the two on your public page — the target is a decision inside 2 business days, stated as a target, not a promise. Leave the code in place until the decision lands.</p></div></form>';
}
function verifyServerBody(v){
 let rec=v.verification||null;
 if(v.verified)return '<div class="panel" style="border:2px solid #1d5c38"><div class="eyebrow" style="color:#7CFC9A">✦ Verified — on the engine record</div><h2 style="font-size:28px;margin:8px 0">INSTANT MEMBERSHIP — ACTIVE.</h2><p class="sub">Your human-made verification stands on your PAIRED engine record'+(rec&&rec.shopUrl?' — proof matched against <b style="color:#fff">'+safe(rec.shopUrl)+'</b>':'')+'. The VERIFIED HUMAN-MADE mark in your Studio reads from this record, and nowhere else.</p><p class="sub" style="margin-top:10px">Two things ride along, unchanged by the fast lane: your first listing carries a provenance artifact — a process photo, a sketch-to-final pair, or a dated studio shot — and every listing carries your signed human-made declaration. The fast lane skips the queue, never the proof.</p><div class="actions" style="margin-top:14px"><a class="primary" href="#/studio" style="text-decoration:none;display:inline-flex;align-items:center">OPEN YOUR STUDIO →</a><a class="outline" href="#/studio/post" style="text-decoration:none;display:inline-flex;align-items:center;padding:13px 20px;border-radius:12px">POST YOUR FIRST PIECE →</a></div></div>';
 if(rec&&(rec.state==='submitted'||rec.state==='under_review'))return '<div class="panel" style="border:2px solid #ffbd24"><div class="eyebrow" style="color:#ffd76a">● Proof recorded — verification in progress</div><h2 style="font-size:28px;margin:8px 0">WITH THE PAIRED TEAM NOW.</h2><p class="sub">Your proof is recorded on the engine against <b style="color:#fff">'+safe(rec.shopUrl)+'</b> ('+safe(rec.state.replace(/_/g,' '))+', since '+srvDate(rec.submittedAt)+'). A member of the PAIRED team reads your public shop page and matches the code by hand — the target is a decision inside 2 business days, stated as a target, not a promise.</p><p class="sub" style="margin-top:10px">Leave the code in your shop announcement until this page says VERIFIED — removing it early is the one way this fails. Nothing here is instant until the check matches — we would rather say so than fake it.</p></div>';
 return '<div class="panel"><div class="eyebrow" style="color:var(--gold)">One sitting · proof on the engine</div><h2 style="font-size:28px;margin:8px 0">PROVE THE SHOP IS YOURS.</h2>'+(rec&&rec.state==='rejected'?'<p class="sub" style="margin-bottom:14px">The last proof did not match — the code was not on the public page when the team read it. A failed proof is never a rejection of you: place a fresh code and submit again.</p>':'<p class="sub" style="margin-bottom:14px">Signed in, your proof lives on your account record — submitted to the production engine, decided by a person, retained for the life of your account.</p>')+srvVerifyFormHtml()+'</div>';
}
/* — v79(b) founding copy-truth: the server variants resolve here. When
   the engine has answered, founding copy speaks about the engine record;
   signed out or engine-dark, the page keeps its exact v78 words, which
   are true of that state (the counter then counts device applications). */
function foundingCounterNote(){
 try{let f=(typeof window!=='undefined'&&window.__pairedFounding)||null;
  if(f&&typeof f.seatsClaimed==='number')return '<p class="form-note" style="margin-top:12px">Counted from the PAIRED engine’s cohort record — every claimed seat is a founding application the engine holds and a person approved. No seat is pre-sold, pre-claimed, or padded, and the demo artists below are examples of the art, never founders.</p>'}catch(e){}
 return '<p class="form-note" style="margin-top:12px">The Founding 100 cohort opens with the production launch. Until then, this counter counts only real applications stored on this device — no seat is pre-sold, pre-claimed, or padded, and the demo artists below are examples of the art, never founders. When the production engine launches, this same counter reads the real cohort.</p>';
}
function foundingApplySub(){
 if(pairedSignedIn())return '<p class="sub">Tell us who you are and what you make. Signed in, your application goes straight to the PAIRED engine — the cohort record the counter above reads — and founding applicants are first in line.</p>';
 return '<p class="sub">Tell us who you are and what you make. Anything you save here is a private draft on this device only — it is not sent to PAIRED. The real cohort opens with the production launch.</p>';
}
function foundingFormNote(){
 if(pairedSignedIn())return '<p class="form-note">Your application is sent to the PAIRED engine and held on your account record — one application per artist. A copy of the form also stays in this browser so this page can show your application status.</p>';
 return '<p class="form-note">Demo honesty: this application is stored only in this browser (slither-founding-v1) and is never sent anywhere. The real Founding 100 cohort opens with the production launch; saving here keeps a private draft on this device and shows you exactly how intake will work.</p>';
}
function foundingAppsHeading(){
 try{if(pairedSignedIn()&&srvIsDown('founding'))return '<div class="eyebrow">Your application — status held on the engine</div>'}catch(e){}
 try{let ds=foundingDisplayState();if(ds&&ds.engine)return '<div class="eyebrow">Your application — on the engine record</div>'}catch(e){}
 return '<div class="eyebrow">Your private draft on this device</div>';
}
function foundingMembershipLine(){
 if(pairedSignedIn())return 'The cohort is open on the production engine — signed in, your application goes straight to the engine record.';
 return 'The cohort opens with the production launch — applications in this demo are stored on your device.';
}
function srvAfterWrite(){try{pairedRefreshStudio(true)}catch(e){}try{pairedRefreshArtist()}catch(e){}try{pairedRefreshBriefs()}catch(e){}}
function srvBuy(lid){
 if(!pairedSignedIn()){toast('Sign in to buy — purchases ride on your account.');go('/login');return}
 toast('Asking the engine…');
 pairedApi('/v1/listings/'+lid+'/checkout',{method:'POST',timeoutMs:20000}).then(function(r){
  if(r&&r.ok&&r.data&&r.data.checkoutUrl){try{location.href=r.data.checkoutUrl}catch(e){}return}
  if(r&&r.status===503){toast('This buy door is built, but checkout is not switched on yet — buying opens artist by artist as each payout path goes live. No payment was taken.');return}
  if(r&&r.status===422){let f=((r.data&&r.data.error&&r.data.error.failed)||[]).map(srvConditionText).join(' · ');toast('This piece cannot be bought yet — '+f+'. No payment was taken.');return}
  if(r&&r.status===401){toast('Sign in to buy — purchases ride on your account.');go('/login');return}
  toast('Checkout did not answer — nothing was charged. Try again in a moment.');
 });
}
function srvSaveToggle(lid){
 if(!pairedSignedIn()){toast('Sign in to save — saves ride on your account.');go('/login');return}
 let on=srvSavedSet()[lid]?true:false;
 pairedApi('/v1/listings/'+lid+'/save',{method:on?'DELETE':'POST',timeoutMs:15000}).then(function(r){
  if(r&&r.ok){toast(on?'Removed from your saves':'Saved — it waits in your Studio ♡');srvAfterWrite()}
  else toast('The save did not land — '+srvErr(r,'try again in a moment')+'.');
 });
}
function srvFollowToggle(acct){
 if(!pairedSignedIn()){toast('Sign in to follow — follows ride on your account.');go('/login');return}
 let on=srvFollowingSet()[acct]?true:false;
 pairedApi('/v1/artists/'+acct+'/follow',{method:on?'DELETE':'POST',timeoutMs:15000}).then(function(r){
  if(r&&r.ok){toast(on?'Unfollowed':'Following — their next piece finds you first ✦');srvAfterWrite()}
  else toast('The follow did not land — '+srvErr(r,'try again in a moment')+'.');
 });
}
function srvPubToggle(lid,status){
 let req=status==='draft'?pairedApi('/v1/listings/'+lid+'/publish',{method:'POST',timeoutMs:15000}):pairedApi('/v1/listings/'+lid,{method:'PATCH',timeoutMs:15000,body:{status:'draft'}});
 req.then(function(r){
  if(r&&r.ok){toast(status==='draft'?'Published — the piece is on the public wall ✦':'Unpublished — the piece is studio-only now.');srvAfterWrite()}
  else toast('The engine refused that — '+srvErr(r,'the publish guards need a title and a price above zero')+'.');
 });
}
function srvArchive(lid){
 pairedApi('/v1/listings/'+lid+'/archive',{method:'POST',timeoutMs:15000}).then(function(r){
  if(r&&r.ok){toast('Archived — off the wall, kept on your record.');srvAfterWrite()}
  else toast('The archive did not land — '+srvErr(r,'try again in a moment')+'.');
 });
}
function srvOrderAct(oid,act){
 let val=function(id){let el=document.getElementById(id);return el?String(el.value||'').trim():''};
 let path='/v1/orders/'+oid+'/',body={};
 if(act==='start')path+='start';
 else if(act==='ship'){let carrier=val('srvCarrier-'+oid),tracking=val('srvTrack-'+oid);if(!carrier||!tracking){toast('Shipping needs a carrier and a tracking number — the engine requires both.');return}path+='ship';body={carrier:carrier,trackingNumber:tracking}}
 else if(act==='deliver'){path+='deliver';let note=val('srvNote-'+oid);if(note)body={note:note}}
 else if(act==='deliver-digital'){let ref=val('srvRef-'+oid);if(!ref){toast('Digital delivery needs its reference — the file key or link the buyer receives.');return}path+='deliver';body={deliveryRef:ref}}
 else if(act==='confirm')path+='confirm-delivery';
 else if(act==='download')path+='download';
 else if(act==='accept')path+='accept';
 else if(act==='revision'){let note=val('srvNote-'+oid);if(!note){toast('Say what should change — a revision request carries your note to the artist.');return}path+='request-revision';body={note:note}}
 else return;
 pairedApi(path,{method:'POST',timeoutMs:20000,body:body}).then(function(r){
  if(r&&r.ok){toast('Recorded on the engine ✦');srvAfterWrite()}
  else toast('That did not land — '+srvErr(r,'the order may have moved on; the Studio refreshes from the record')+'.');
 });
}
function srvPitchAct(pid,act){
 pairedApi('/v1/pitches/'+pid+'/'+act,{method:'POST',timeoutMs:20000}).then(function(r){
  if(act==='accept'){
   if(r&&r.ok){let url=r.data&&r.data.checkoutUrl;toast('Commission accepted — the order is on the record ✦');if(url){try{location.href=url}catch(e){}}try{pairedRefreshBrief(window.__pairedBriefDetail?window.__pairedBriefDetail.id:null)}catch(e){}srvAfterWrite();return}
   if(r&&r.status===503){toast('Your acceptance is recorded, but the commission checkout is not switched on yet — the pitch stays pending, no order was opened, and nothing was charged.');return}
   if(r&&r.status===422){let ec=r.data&&r.data.error&&r.data.error.code;if(ec==='tax_classification_unresolved'){toast('This brief hasn’t declared what will be delivered yet, so it can’t be accepted until the buyer adds that.');return}let f=((r.data&&r.data.error&&r.data.error.failed)||[]).map(srvConditionText).join(' · ');toast('This pitch cannot be accepted yet — '+f+'.');return}
   toast('The acceptance did not land — '+srvErr(r,'try again in a moment')+'.');return;
  }
  if(r&&r.ok){toast(act==='reject'?'Pitch rejected — the artist sees it on the record.':'Pitch withdrawn.');try{pairedRefreshBrief(window.__pairedBriefDetail?window.__pairedBriefDetail.id:null)}catch(e){}srvAfterWrite()}
  else toast('That did not land — '+srvErr(r,'try again in a moment')+'.');
 });
}
function srvBriefCancel(bid){
 pairedApi('/v1/briefs/'+bid+'/cancel',{method:'POST',timeoutMs:15000}).then(function(r){
  if(r&&r.ok){toast('Brief canceled — it leaves the wall.');try{window.__pairedBriefs=null}catch(e){}srvAfterWrite();go('/board')}
  else toast('The cancel did not land — '+srvErr(r,'only an open brief can be canceled')+'.');
 });
}
function srvReason(id){let el=document.getElementById(id);return el?String(el.value||'').trim():''}
function srvAdminVerification(vid){
 let st=document.getElementById('srvVState-'+vid);let decision=st?st.value:'under_review';
 let notes=srvReason('srvVNotes-'+vid);
 if(!notes){toast('Decision notes are required — they are the audit record.');return}
 pairedApi('/v1/admin/verifications/decide',{method:'POST',timeoutMs:20000,body:{verificationId:vid,decision:decision,evidenceNotes:notes}}).then(function(r){
  if(r&&r.ok){toast('Verification decided: '+decision+' — on the record.');try{pairedRefreshAdmin()}catch(e){}}
  else toast('The decision did not land — '+srvErr(r,'try again')+'.');
 });
}
function srvAdminFounding(fid,decision){
 let reason=srvReason('srvFReason-'+fid);
 if(!reason){toast('A reason is required — it is the audit record.');return}
 pairedApi('/v1/admin/founding/decide',{method:'POST',timeoutMs:20000,body:{applicationId:fid,decision:decision,reason:reason}}).then(function(r){
  if(r&&r.ok){toast('Founding application '+decision+' — on the record.');try{pairedRefreshAdmin()}catch(e){}try{pairedRefreshFounding()}catch(e){}}
  else toast('The decision did not land — '+srvErr(r,'try again')+'.');
 });
}
/* v99 — C-27 lifecycle handlers, modeled on srvAdminFounding: reason
   read → client-side required check → engine POST → success toast ONLY
   after the engine confirms + pairedRefreshAdmin() (which re-reads the
   affected row from the record) → failure toast with srvErr verbatim
   (a 409 carries the engine's own explanation that the transition is
   no longer valid). A failed request never re-renders, so the
   operator's typed reason stays in its input. No optimistic status. */
function srvAdminIntakeTransition(iid,mode){
 let reason=srvReason('srvIReason-'+iid);
 if(!reason){toast('A reason is required — it is the audit record.');return}
 pairedApi('/v1/admin/intake/'+iid+'/transition',{method:'POST',timeoutMs:20000,body:{to:'UNDER_REVIEW',reason:reason}}).then(function(r){
  if(r&&r.ok){toast(mode==='return'?'Application returned to UNDER REVIEW. The intake record has been updated.':'Application moved to UNDER REVIEW. The intake record has been updated.');try{pairedRefreshAdmin()}catch(e){}}
  else toast('That did not land — '+srvErr(r,'try again')+'.');
 });
}
function srvAdminIntakeRequestInfo(iid){
 let reason=srvReason('srvIReason-'+iid);
 if(!reason){toast('A reason is required — it is the audit record.');return}
 let action=srvReason('srvIAction-'+iid);
 if(!action){toast('Describe exactly what the applicant needs to provide or correct.');return}
 pairedApi('/v1/admin/intake/'+iid+'/request-info',{method:'POST',timeoutMs:20000,body:{reason:reason,action:action}}).then(function(r){
  if(r&&r.ok){toast('Information request recorded. The application is now marked ACTION REQUIRED.');try{pairedRefreshAdmin()}catch(e){}}
  else toast('That did not land — '+srvErr(r,'try again')+'.');
 });
}
function srvAdminIntakeClose(iid){
 let reason=srvReason('srvICloseReason-'+iid);
 if(!reason){toast('A reason is required — it is the audit record.');return}
 pairedApi('/v1/admin/intake/'+iid+'/close',{method:'POST',timeoutMs:20000,body:{reason:reason}}).then(function(r){
  if(r&&r.ok){toast('Application closed. The closure reason and operator record have been saved.');try{pairedRefreshAdmin()}catch(e){}}
  else toast('That did not land — '+srvErr(r,'try again')+'.');
 });
}
function srvAdminIntakeRetry(){_srvAdminFlight=null;try{pairedRefreshAdmin()}catch(e){}}
function srvAdminReport(rid,decision){
 let reason=srvReason('srvRReason-'+rid);
 if(!reason){toast('A reason is required — it is the audit record.');return}
 pairedApi('/v1/admin/reports/'+rid+'/decide',{method:'POST',timeoutMs:20000,body:{decision:decision,reason:reason}}).then(function(r){
  if(r&&r.ok){toast('Report '+decision+' — on the record.');try{pairedRefreshAdmin()}catch(e){}}
  else toast('The decision did not land — '+srvErr(r,'try again')+'.');
 });
}
function srvAdminModerate(rid,postId,mact){
 let reason=srvReason('srvRReason-'+rid);
 if(!reason){toast('A reason is required — it is the audit record.');return}
 pairedApi('/v1/admin/room/posts/'+postId+'/moderate',{method:'POST',timeoutMs:20000,body:{action:mact,reason:reason}}).then(function(r){
  if(r&&r.ok){toast('Post '+mact+' — on the record.');try{pairedRefreshAdmin()}catch(e){}}
  else toast('The moderation did not land — '+srvErr(r,'try again')+'.');
 });
}
function srvAdminException(xid,how){
 let reason=srvReason('srvXReason-'+xid);
 if(!reason){toast('A reason is required — it is the audit record.');return}
 pairedApi('/v1/admin/exceptions/'+xid+'/'+how,{method:'POST',timeoutMs:20000,body:{reason:reason}}).then(function(r){
  if(r&&r.ok){toast('Exception '+how+' — on the record.');try{pairedRefreshAdmin()}catch(e){}}
  else toast('That did not land — '+srvErr(r,'try again')+'.');
 });
}
function srvAdminOrder(oid,kind){
 let reason=srvReason('srvOReason-'+oid);
 if(!reason){toast('A reason is required — it is the audit record.');return}
 pairedApi('/v1/admin/orders/'+oid+'/'+kind,{method:'POST',timeoutMs:20000,body:{reason:reason}}).then(function(r){
  if(r&&r.ok){toast('Order '+kind+' — on the record.');try{pairedRefreshAdmin()}catch(e){}}
  else toast('That did not land — '+srvErr(r,'try again')+'.');
 });
}
function srvAction(btn){
 let a=btn.dataset.srv;
 if(a==='resend-2fa'){PairedAuth.signInResendSecondFactor().then(function(){toast('A fresh code is on its way ✦')}).catch(function(e){toast(e.message||'The resend did not land.')});return}
 if(a==='retry'){_srvDown={};try{pairedRefreshMe(true)}catch(e){}try{pairedRefreshFounding()}catch(e){}try{pairedRefreshStudio(true)}catch(e){}try{pairedRefreshArtist()}catch(e){}try{pairedRefreshVerification()}catch(e){}try{pairedRefreshBriefs()}catch(e){}try{pairedRefreshRoom(true)}catch(e){}try{pairedRefreshAdmin()}catch(e){}try{pairedRefreshSound()}catch(e){}try{pairedRefreshSoundStudio()}catch(e){}let hp=(location.hash||'').split('/');if(hp[1]==='piece')try{pairedRefreshPiece(hp[2])}catch(e){}if(hp[1]==='wall')try{pairedRefreshWall(hp[2])}catch(e){}if(hp[1]==='brief')try{pairedRefreshBrief(hp[2])}catch(e){}if(hp[1]==='common'&&hp[2]==='thread')try{pairedRefreshThread(hp[3])}catch(e){}srvRerender();return}
 if(a==='view'){let lid=btn.dataset.lid;if(lid&&pairedSignedIn()){try{pairedApi('/v1/listings/'+lid+'/view',{method:'POST',timeoutMs:8000}).then(function(){})}catch(e){}}return}
 if(a==='buy')return srvBuy(btn.dataset.lid);
 if(a==='shelf-download')return srvShelfDownload(btn.dataset.oid,btn.dataset.url);
 if(a==='save')return srvSaveToggle(btn.dataset.lid);
 if(a==='follow')return srvFollowToggle(btn.dataset.acct);
 if(a==='pub-toggle')return srvPubToggle(btn.dataset.lid,btn.dataset.status);
 if(a==='archive')return srvArchive(btn.dataset.lid);
 if(a==='order-act')return srvOrderAct(btn.dataset.oid,btn.dataset.act);
 if(a==='pitch-accept')return srvPitchAct(btn.dataset.pid,'accept');
 if(a==='pitch-reject')return srvPitchAct(btn.dataset.pid,'reject');
 if(a==='pitch-withdraw')return srvPitchAct(btn.dataset.pid,'withdraw');
 if(a==='brief-cancel')return srvBriefCancel(btn.dataset.bid);
 if(a==='block'||a==='unblock'){
  let acct=btn.dataset.acct,on=a==='block';
  pairedApi('/v1/room/blocks'+(on?'':'/'+acct),{method:on?'POST':'DELETE',timeoutMs:15000,body:on?{accountId:acct}:undefined}).then(function(r){
   if(r&&r.ok){toast(on?'Blocked — the room is severed between you, both ways.':'Unblocked.');try{window.__pairedRoom=null}catch(e){}try{pairedRefreshRoom(true)}catch(e){}srvRerender()}
   else toast('That did not land — '+srvErr(r,'try again in a moment')+'.');
  });
  return;
 }
 if(a==='report-toggle'){let box=document.getElementById('srvRep-'+btn.dataset.post);if(box)box.style.display=box.style.display==='none'?'block':'none';return}
 if(a==='connect-link'){
  pairedApi('/v1/artist/connect/onboarding-link',{method:'POST',timeoutMs:20000}).then(function(r){
   if(r&&r.ok&&r.data&&r.data.url){try{location.href=r.data.url}catch(e){}return}
   if(r&&r.status===503){toast('Payout onboarding is not yet available — your interest is recorded on the engine, and nothing was faked in the meantime.');try{pairedRefreshArtist()}catch(e){}return}
   toast('The payout door did not answer — '+srvErr(r,'try again in a moment')+'.');
  });
  return;
 }
 if(a==='admin-vdecide')return srvAdminVerification(btn.dataset.vid);
 if(a==='admin-fdecide')return srvAdminFounding(btn.dataset.fid,btn.dataset.decision);
 if(a==='admin-itransition')return srvAdminIntakeTransition(btn.dataset.iid,btn.dataset.imode);
 if(a==='admin-irequest')return srvAdminIntakeRequestInfo(btn.dataset.iid);
 if(a==='admin-iclose')return srvAdminIntakeClose(btn.dataset.iid);
 if(a==='admin-iretry')return srvAdminIntakeRetry();
 if(a==='admin-rdecide')return srvAdminReport(btn.dataset.rid,btn.dataset.decision);
 if(a==='admin-moderate')return srvAdminModerate(btn.dataset.rid,btn.dataset.post,btn.dataset.mact);
 if(a==='admin-exc')return srvAdminException(btn.dataset.xid,btn.dataset.how);
 if(a==='admin-release')return srvAdminOrder(btn.dataset.oid,'release');
 if(a==='admin-marklost')return srvAdminOrder(btn.dataset.oid,'mark-lost');
}
function srvBind(){
 document.querySelectorAll('[data-srv]').forEach(function(btn){btn.addEventListener('click',function(){try{srvAction(btn)}catch(e){}})});
 let pf=document.getElementById('srvPostForm');
 if(pf)pf.addEventListener('submit',function(e){
  e.preventDefault();
  let msg=document.getElementById('srvPostMsg');
  let say=function(t,bad){if(msg){msg.textContent=t;msg.style.color=bad?'#FF8FA3':''}};
  let fileEl=document.getElementById('srvPhoto');
  let file=fileEl&&fileEl.files&&fileEl.files[0];
  let d=new FormData(pf);
  let title=String(d.get('title')||'').trim(),price=Number(d.get('price'));
  if(!file){say('Pick the photo first — a piece hangs by its picture.',1);return}
  if(['image/jpeg','image/png','image/webp'].indexOf(file.type)<0){say('That photo format is not one the engine’s storage accepts — JPG, PNG or WEBP.',1);return}
  if(!title||!(price>0)){say('Give the piece a title and a price above zero.',1);return}
  say('Creating your draft on the engine…');
  pairedApi('/v1/listings',{method:'POST',timeoutMs:20000,body:{title:title,description:String(d.get('description')||''),category:String(d.get('category')||'Painting'),priceCents:Math.round(price*100),type:String(d.get('type')||'physical')}}).then(function(r){
   if(!r||!r.ok||!r.data||!r.data.listing){say('The draft did not land — '+srvErr(r,'try again in a moment')+'. Nothing was posted.',1);return}
   let lid=r.data.listing.id;
   say('Draft created. Asking storage for an upload door…');
   pairedApi('/v1/uploads/presign',{method:'POST',timeoutMs:20000,body:{contentType:file.type}}).then(function(pr){
    if(!pr||!pr.ok||!pr.data||!pr.data.url){say('Your piece is saved as a draft in your Studio, but storage did not open an upload door — '+srvErr(pr,'storage is not answering')+'. The draft is real; add the photo from My Pieces when storage answers.',1);srvAfterWrite();return}
    say('Uploading your photo…');
    fetch(pr.data.url,{method:'PUT',headers:{'Content-Type':file.type},body:file}).then(function(up){
     if(!up||!up.ok)throw new Error('put');
     say('Photo stored. Attaching it to the piece…');
     return pairedApi('/v1/listings/'+lid+'/media',{method:'POST',timeoutMs:20000,body:{key:pr.data.key,kind:'image'}});
    }).then(function(mr){
     if(!mr||!mr.ok){say('Your piece is saved as a draft in your Studio, but the photo upload did not complete — the photo leg is waiting on a storage setting on our side. The draft is real; publish it from My Pieces once the photo lands.',1);srvAfterWrite();return}
     say('Publishing to the wall…');
     pairedApi('/v1/listings/'+lid+'/publish',{method:'POST',timeoutMs:20000}).then(function(pub){
      if(pub&&pub.ok){toast('Published — your piece is on the wall ✦');srvAfterWrite();go('/studio')}
      else{say('Your piece is saved as a draft with its photo attached, but publishing was refused — '+srvErr(pub,'the guards need a title and a price above zero')+'. It waits in My Pieces.',1);srvAfterWrite()}
     });
    }).catch(function(){
     say('Your piece is saved as a draft in your Studio, but the photo upload did not complete — the photo leg is waiting on a storage setting on our side. The draft is real; publish it from My Pieces once the photo lands.',1);srvAfterWrite();
    });
   });
  });
 });
 let prf2=document.getElementById('srvProfileForm');
 if(prf2)prf2.addEventListener('submit',function(e){
  e.preventDefault();
  let d=new FormData(prf2);let msg=document.getElementById('srvProfileMsg');
  pairedApi('/v1/artist/profile',{method:'PATCH',timeoutMs:15000,body:{displayName:String(d.get('displayName')||''),bio:String(d.get('bio')||'')}}).then(function(r){
   if(r&&r.ok){if(msg){msg.textContent='Saved to the engine ✦';msg.style.color=''}try{pairedRefreshArtist()}catch(e){}}
   else if(msg){msg.textContent='That did not save — '+srvErr(r,'try again in a moment')+'.';msg.style.color='#FF8FA3'}
  });
 });
 let ssf=document.getElementById('srvSoundForm');
 if(ssf)ssf.addEventListener('submit',function(e){e.preventDefault();srvSoundForm(ssf)});
 let vf2=document.getElementById('srvVerifyForm');
 if(vf2)vf2.addEventListener('submit',function(e){
  e.preventDefault();
  let d=new FormData(vf2);let msg=document.getElementById('srvVerifyMsg');
  let shopUrl=String(d.get('shopUrl')||'').trim(),proofCode=String(d.get('proofCode')||'').trim();
  if(!shopUrl||!proofCode){if(msg){msg.textContent='Both the shop URL and the code are needed.';msg.style.color='#FF8FA3'}return}
  pairedApi('/v1/artist/verification',{method:'POST',timeoutMs:20000,body:{shopUrl:shopUrl,proofCode:proofCode}}).then(function(r){
   if(r&&r.ok){toast('Proof recorded on the engine — verification in progress ✦');try{pairedRefreshVerification()}catch(e){}try{pairedRefreshArtist()}catch(e){}srvRerender()}
   else if(r&&r.status===409){toast('A proof is already open on your account — the team is reading that one. This page refreshes from the record.');try{pairedRefreshVerification()}catch(e){}}
   else if(msg){msg.textContent='The proof did not land — '+srvErr(r,'try again in a moment')+'.';msg.style.color='#FF8FA3'}
  });
 });
 let ptf=document.getElementById('srvPitchForm');
 if(ptf)ptf.addEventListener('submit',function(e){
  e.preventDefault();
  let d=new FormData(ptf);let msg=document.getElementById('srvPitchMsg');
  let price=Number(d.get('price')),message=String(d.get('message')||'').trim();
  if(!(price>0)||!message){if(msg){msg.textContent='A price and a pitch — both, on the record.';msg.style.color='#FF8FA3'}return}
  pairedApi('/v1/commission-briefs/'+ptf.dataset.bid+'/proposals',{method:'POST',timeoutMs:20000,body:{priceCents:Math.round(price*100),message:message,idempotencyKey:doorIdemKey(ptf,'proposal')}}).then(function(r){
   if(r&&r.ok&&r.data&&r.data.submission){try{delete ptf.dataset.intakeKey}catch(e){} if(msg){msg.style.color='';msg.innerHTML=intakeConfirmation('proposal',r.data.submission)}toast('Proposal received — reference '+r.data.submission.reference);try{pairedRefreshBrief(ptf.dataset.bid)}catch(e){}srvAfterWrite()}
   else if(msg){msg.textContent='Your proposal was not recorded — '+srvErr(r,(r&&r.status===409)?'you already have a proposal on this brief':(r&&r.status===422)?'you cannot propose on your own brief':'try again in a moment')+'.';msg.style.color='#FF8FA3'}
  });
 });
 let rmf=document.getElementById('srvRoomForm');
 if(rmf)rmf.addEventListener('submit',function(e){
  e.preventDefault();
  let d=new FormData(rmf);let msg=document.getElementById('srvRoomMsg');
  let body=String(d.get('body')||'').trim();
  if(!body){if(msg){msg.textContent='Say something first.';msg.style.color='#FF8FA3'}return}
  pairedApi('/v1/room/posts',{method:'POST',timeoutMs:20000,body:{body:body}}).then(function(r){
   if(r&&r.ok){toast('Posted to the room ✦');try{window.__pairedRoom=null}catch(e){}try{pairedRefreshRoom(true)}catch(e){}srvRerender()}
   else if(msg){msg.textContent=(r&&r.status===429)?'The room paces itself — wait a few seconds between posts.':'The post did not land — '+srvErr(r,'try again in a moment')+'.';msg.style.color='#FF8FA3'}
  });
 });
 let rpf=document.getElementById('srvReplyForm');
 if(rpf)rpf.addEventListener('submit',function(e){
  e.preventDefault();
  let d=new FormData(rpf);let msg=document.getElementById('srvReplyMsg');
  let body=String(d.get('body')||'').trim();
  if(!body){if(msg){msg.textContent='Say something first.';msg.style.color='#FF8FA3'}return}
  pairedApi('/v1/room/posts',{method:'POST',timeoutMs:20000,body:{body:body,parentId:rpf.dataset.post}}).then(function(r){
   if(r&&r.ok){toast('Reply posted ✦');try{delete window.__pairedThreads[rpf.dataset.post]}catch(e){}try{pairedRefreshThread(rpf.dataset.post)}catch(e){}}
   else if(msg){msg.textContent=(r&&r.status===429)?'The room paces itself — wait a few seconds between posts.':'The reply did not land — '+srvErr(r,'try again in a moment')+'.';msg.style.color='#FF8FA3'}
  });
 });
 document.querySelectorAll('[data-srv-report]').forEach(function(f){
  f.addEventListener('submit',function(e){
   e.preventDefault();
   let d=new FormData(f);let reason=String(d.get('reason')||'').trim();
   if(!reason){toast('Say why — a person reads every report.');return}
   pairedApi('/v1/room/reports',{method:'POST',timeoutMs:15000,body:{postId:f.dataset.srvReport,reason:reason}}).then(function(r){
    if(r&&r.ok)toast(r.data&&r.data.deduped?'Already reported — your first report stands on the record.':'Report sent — a person reads every one.');
    else toast('The report did not land — '+srvErr(r,'try again in a moment')+'.');
   });
  });
 });
 let ef=document.getElementById('srvEditForm');
 if(ef)ef.addEventListener('submit',function(e){
  e.preventDefault();
  let d=new FormData(ef);let msg=document.getElementById('srvEditMsg');
  let lid=ef.dataset.lid;
  let price=Number(d.get('price'));
  if(!(price>=0)){if(msg){msg.textContent='Price must be a number.';msg.style.color='#FF8FA3'}return}
  let wantStatus=String(d.get('status')||'draft');
  pairedApi('/v1/listings/'+lid,{method:'PATCH',timeoutMs:20000,body:{title:String(d.get('title')||'').trim(),description:String(d.get('description')||''),category:String(d.get('category')||'Painting'),priceCents:Math.round(price*100),type:String(d.get('type')||'physical')}}).then(function(r){
   if(!r||!r.ok){if(msg){msg.textContent='That did not save — '+srvErr(r,'try again in a moment')+'.';msg.style.color='#FF8FA3'}return}
   let done=function(){toast('Saved to the engine ✦');srvAfterWrite();go('/studio')};
   if(wantStatus==='published')pairedApi('/v1/listings/'+lid+'/publish',{method:'POST',timeoutMs:15000}).then(function(pr){if(pr&&pr.ok)done();else if(msg){msg.textContent='Saved — but publishing was refused: '+srvErr(pr,'the guards need a title and a price above zero')+'.';msg.style.color='#FF8FA3'}});
   else if(wantStatus==='archived')pairedApi('/v1/listings/'+lid+'/archive',{method:'POST',timeoutMs:15000}).then(function(){done()});
   else pairedApi('/v1/listings/'+lid,{method:'PATCH',timeoutMs:15000,body:{status:'draft'}}).then(function(){done()});
  });
 });
}
/* \u2550\u2550\u2550 v96 (D-46, verdict REVIEW-VERDICT-V96-2026-12-06): the age-band
   gate \u2014 the Google/OAuth path never collects a date of birth, so it
   never ran the 13+ gate at all. Now EVERY signed-in account must hold
   a verified band ('minor' | 'adult') before the account and Studio
   surfaces render. The least invasive provable hook is render()
   itself: the post-OAuth session sync (_afterLoad \u2192 _syncSession)
   lands the returning user on their home door (#/studio or
   #/studio/buy), and render() swaps the account / studio / dashboard
   content for the confirmation step whenever no verified band is on
   the account record. The band persists through the SAME record path
   as the email cure (upsertAccount + activateAccount). An under-13
   answer blocks: the local mirror is signed out, no band is written,
   and the block page renders for the rest of the page session. */
function pairedOwnRecord(){try{let cu=PairedAuth.currentUser();if(!cu)return null;let rec=getAccounts().find(function(x){return x.clerkId===cu.id});if(rec)return rec;let su=get(STORE.signup,null);if(su&&su.clerkId===cu.id)return su;return null}catch(e){return null}}
function pairedAgeBand(){let rec=pairedOwnRecord();if(rec&&(rec.ageBand==='minor'||rec.ageBand==='adult'))return rec.ageBand;try{let su=get(STORE.signup,null);if(su&&(su.ageBand==='minor'||su.ageBand==='adult'))return su.ageBand;let k=get(STORE.known,null);if(k&&(k.ageBand==='minor'||k.ageBand==='adult'))return k.ageBand}catch(e){}return null}
/* ═══ v97 (D46-3b, verdict REVIEW-VERDICT-V97-2026-12-09): the under-13
   block, persisted. The block marker is a device-local access
   restriction, NOT an age record: it stores ONLY {blocked:true, at} —
   no name, no email, no account identifier, no date of birth, no age
   band — so it does not breach the D-46 band-only rule. It exists
   because the v96 block lived in an in-memory flag behind a
   members-only route substitution, and the under-13 sign-out raced it
   off the screen (closure walk D46-3b, run twice, 2026-12-08): the
   consequence was right, the verdict's block copy was never shown. */
const AGE_BLOCK_KEY='slither-age-blocked-v1';
function ageBlockPresent(){try{return localStorage.getItem(AGE_BLOCK_KEY)!=null}catch(e){return false}}
function ageBlockSet(){try{set(AGE_BLOCK_KEY,{blocked:true,at:Date.now()})}catch(e){}}
function ageBlockClear(){try{localStorage.removeItem(AGE_BLOCK_KEY)}catch(e){}}
function ageBlockRestore(){/* C1 boot initialization: the in-memory flag is
   re-derived from the persisted marker alongside the boot sequence, so
   neither Clerk's sign-out navigation nor a reload can erase the block.
   render() also consults the marker directly (ageBlockActive), so a
   marker written after boot is honored too. */
 if(ageBlockPresent())state.ageGateBlocked=true}
function ageBlockActive(){
 if(!state.ageGateBlocked&&!ageBlockPresent())return false;
 /* Fail-closed reconciliation (verdict Q1 safeguard): a standing block
    is reconciled ONLY by a verified 13+ band already persisted for the
    signed-in account — the record of a successful confirmation — in
    which case the marker is stale and clears. A present-but-unreadable
    marker, or one no valid band reconciles, keeps the block: the
    renderer fails closed, and the existing authenticated account
    restrictions remain in force. The marker is device-local; it is
    not a substitute for server-side age enforcement. */
 try{if(PairedAuth.currentUser()&&pairedAgeBand()){ageBlockClear();state.ageGateBlocked=false;state.ageBlockFresh=false;return false}}catch(e){}
 return true;
}
function ageGateNeeded(){try{if(state.ageGateBlocked)return true;if(!PairedAuth.currentUser())return false;return !pairedAgeBand()}catch(e){return false}}
function ageBlockPage(){
 /* v97 (D46-3b): the verdict's block copy verbatim — eyebrow ACCESS
    BLOCKED, the heading, the body. No marketing CTAs, no
    account-creation links, no form: this screen is a stop, not a door. */
 return '<section class="section fill"><div class="shell" style="max-width:640px"><div class="panel"><div class="eyebrow">ACCESS BLOCKED</div><h1 class="page-title" style="font-size:32px">YOU CANNOT CREATE A PAIRED ACCOUNT</h1><p class="sub" style="margin-top:10px;line-height:1.7">PAIRED accounts are available to people aged 13 and older. You cannot continue with account creation.</p></div></div></section>';
}
function ageGateFormPage(){
 return '<section class="section fill"><div class="shell" style="max-width:640px"><div class="panel"><div class="eyebrow">REQUIRED SIGNUP STEP</div><h1 class="page-title" style="font-size:32px">ONE LAST STEP — CONFIRM YOUR AGE</h1><p class="sub" style="margin-top:10px;line-height:1.7">PAIRED accounts are available to people aged 13 and older.<br>Please select your age range to complete your account setup.</p><form id="ageConfirmForm" class="form-grid" style="margin-top:16px"><div class="form-group full"><label>Which age range describes you?</label><div class="brief-types role-pick"><label class="type-card"><input type="radio" name="ageband" value="under13"> <b>Under 13</b></label><label class="type-card"><input type="radio" name="ageband" value="minor"> <b>13–17</b></label><label class="type-card"><input type="radio" name="ageband" value="adult"> <b>18 or older</b></label></div><p class="form-note">Your exact date of birth is not required for this step.</p></div><div class="form-group full"><label style="display:flex;gap:8px;align-items:flex-start"><input type="checkbox" name="attest" value="yes"> <span>I confirm that the age range I selected is accurate.</span></label></div><div class="full"><button class="primary" type="submit">CONFIRM AND CONTINUE</button><p id="ageGateMsg" style="margin-top:10px;line-height:1.6" role="alert"></p></div></form></div></div></section>';
}
function ageGatePage(){
 if(state.ageGateBlocked)return ageBlockPage();
 return ageGateFormPage();
}
function pairedAgeConfirm(band,attested){
 if(band!=='under13'&&band!=='minor'&&band!=='adult')return{ok:false,why:'selection',msg:'Please select your age range to continue.'};
 if(!attested)return{ok:false,why:'attest',msg:'Please confirm that the age range you selected is accurate.'};
 if(band==='under13'){
  /* v97 (D46-3b, C1+C3): the v96 order — sign out first, present later —
     made the block unreachable: sign-out's completion path leaves the
     gated routes (and may reload), stranding the in-memory flag with
     no copy shown. The verdict's sequence instead: persist the
     content-free marker FIRST, set the in-memory block, render the
     block screen, and only then initiate sign-out. The session still
     ends (the consequence is unchanged), but the block is the visible
     end state — and because the marker persists and render() gives it
     precedence over every route, it is STILL the visible state after
     sign-out lands, after navigation, and after a reload. */
  ageBlockSet();
  state.ageGateBlocked=true;state.ageBlockFresh=true;
  try{render()}catch(e){}
  try{PairedAuth.signOut()}catch(e){}
  return{ok:false,blocked:true,msg:'PAIRED accounts are available to people aged 13 and older. You cannot continue with account creation.'}}
 let rec=pairedOwnRecord();
 if(rec&&rec.username){let nr=Object.assign({},rec,{ageBand:band});upsertAccount(nr);activateAccount(nr)}
 else{try{let su=get(STORE.signup,null);if(su){su.ageBand=band;set(STORE.signup,su)}let k=get(STORE.known,null);if(k){k.ageBand=band;set(STORE.known,k)}}catch(e){}}
 /* v97 clearing rule (verdict Q1, option (a)): the block marker clears
    ONLY here — after a successful 13+ confirmation whose derived band
    has PERSISTED, proven by reading the band back. If the band cannot
    be read back, the confirmation is not claimed and the block is
    retained: fail closed. The marker never clears on sign-in,
    sign-out, navigation, reload, a timer, or an incomplete
    confirmation. */
 let persisted=false;try{persisted=pairedAgeBand()===band}catch(e){}
 if(!persisted)return{ok:false,why:'persist',msg:'We could not save your age confirmation on this device, so nothing has changed — please try again.'};
 ageBlockClear();state.ageGateBlocked=false;state.ageBlockFresh=false;
 return{ok:true,band:band};
}
function render(){let rawHash=location.hash||'#/',qPos=rawHash.indexOf('?'),path=(qPos>=0?rawHash.slice(0,qPos):rawHash).slice(1),parts=path.split('/');let page=parts[1]||'';try{if(pwaLastPath!==null&&pwaLastPath!==path)pwaNoteEngagement();pwaLastPath=path}catch(e){}if(qPos>=0&&page==='explore'){try{let qp=new URLSearchParams(rawHash.slice(qPos+1));if(qp.has('q')){state.query=qp.get('q')||'';state.category='All art'}}catch(e){}}let content=page==='explore'?explore():page==='saved'?savedPage():page==='art'?detail(parts[2]):page==='buyers'?buyersPage():page==='sellers'?sellersPage():page==='policy'?policyPage():page==='packaging'?packagingPage():page==='verify'?verifyPage():page==='sell'?sell():page==='studio'?(parts[2]==='buy'?studioBuy():parts[2]==='post'?studioPost():parts[2]==='soundpost'?studioSoundPostPage():parts[2]==='redit'?studioServerEditPage(parts[3]):parts[2]==='edit'?studioEditPage(parts[3]):(parts[2]===undefined&&PairedAuth.role()==='collector'?studioBuy():studio())):page==='dashboard'?(PairedAuth.role()==='collector'?studioBuy():studio()):page==='artists'?artists():page==='spotlight'?spotlight():page==='top'?foundingArtists():page==='login'?login():page==='account'?account():page==='alerts'?alertsPage():page==='membership'?membership():page==='founding100'?founding100():page==='artist'?artistProfile(parts[2]):page==='piece'?piecePage(parts[2]):page==='wall'?wallPage(parts[2]):page==='admin'?adminPage():page==='founders'?founders():page==='request'?requestArt():page==='board'?board():page==='brief'?briefPage(parts[2]):page==='messages'?messages():page==='cart'?basket():page==='sell-art-online'?sellArtOnline():page==='etsy-alternative'?etsyAlternative():page==='commissions'?commissionsGuide():page==='drops'?dropsPage():page==='sound'?(parts[2]==='release'?(parts[4]?notFound():soundReleasePage(parts[3])):parts[2]==='bundle'?(parts[4]?notFound():soundBundlePage(parts[3])):parts[2]==='track'?(parts[4]?notFound():soundTrack(parts[3])):parts[2]==='srvrelease'?(parts[4]?notFound():srvSoundReleasePage(parts[3])):parts[2]==='board'?(parts[3]?notFound():soundBoard()):parts[2]==='orders'?(parts[3]?notFound():(PairedAuth.currentUser()?soundOrders():signInGate('orders'))):(parts[2]===undefined||parts[2]==='')?soundHome():notFound()):page==='common'?(parts[2]==='thread'?roomThreadPage(parts[3]):(parts[2]===undefined||parts[2]===''?commonRoom():notFound())):page===''?home():notFound();if(page==='dashboard'){try{history.replaceState(null,'',PairedAuth.role()==='collector'?'#/studio/buy':'#/studio')}catch(e){}}if(ageBlockActive()){
 /* v97 (D46-3b, C2): the block takes precedence over EVERY route —
    hoisted ahead of the members-only substitution below, which is
    what stranded it in v96 (the block could only ever render on
    account/studio/dashboard, and sign-out guaranteed the browser
    left those routes). One exception, and it is the verdict's only
    clearing path: a signed-in, still band-less account on a gated
    route meets the confirmation form, so a successful 13+
    confirmation can clear the marker. Sign-in alone clears nothing
    and app content never renders while the block stands.
    state.ageBlockFresh covers the confirm's own paints (block first,
    sign-out second) until the next navigation. */
 let bcu=null;try{bcu=PairedAuth.currentUser()}catch(e){}
 if(bcu&&!state.ageBlockFresh&&!pairedAgeBand()&&(page==='account'||page==='studio'||page==='dashboard'))content=ageGateFormPage();
 else if(page!=='login')content=ageBlockPage();
 /* v98 (D-47): the login route is exempt from the substitution.
    page==='login' is the router's own value for #/login — the same
    comparison that dispatched content to login() in the ternary
    above — so the sign-in form renders on a blocked device. v97's
    precedence made recovery impossible: the block intercepted
    #/login itself, so nobody could ever sign in to reach the
    confirmation form and the verdict's clearing path (rule (a))
    could never be walked. The exemption changes nothing else: the
    login page renders exactly as it always does (form alone, no
    block notice, no marker-clearing control, no claim that signing
    in restores access), signing in alone clears nothing, and every
    other route still renders the block while the marker stands. */
}else if((page==='account'||page==='studio'||page==='dashboard')&&ageGateNeeded())content=ageGatePage();document.getElementById('app').innerHTML=header()+`<main id="main">${content}</main>`+footer()+(state.guardFor?guardModal():'');document.title=`${page==='founders'?'FOUNDER — ':page==='top'?'FOUNDING ARTISTS — ':page?page.toUpperCase()+' — ':''}PAIRED · The Artist Network`;bind();spotInit()}
function bind(){try{srvBind()}catch(e){}
document.querySelectorAll('[data-action]').forEach(button=>button.addEventListener('click',()=>{let action=button.dataset.action,id=Number(button.dataset.id),artist=button.dataset.artist;if(action==='menu')toggleMenu();if(action==='menu-close')closeMenu();if(action==='guard-close'){state.guardFor=null;render()}if(action==='search-toggle'){let hf2=document.getElementById('headerSearchForm');if(hf2){hf2.classList.toggle('open');let hi=document.getElementById('headerSearch');if(hi&&hf2.classList.contains('open'))hi.focus()}}if(state.menuOpen&&action!=='menu'&&action!=='menu-close'&&action!=='theme'&&action!=='search-toggle')state.menuOpen=false;if(action==='start-selling'){state.signupRole='artist';go('/sell')}if(action==='cart')go('/cart');if(action==='account')go('/account');if(action==='alerts')go('/alerts');if(action==='spot-prev')spotShow((state.spotIx||0)-1);if(action==='spot-next')spotShow((state.spotIx||0)+1);if(action==='spot-dot')spotShow(Number(button.dataset.ix)||0);if(action==='drop-remind')dropRemind();if(action==='login')go('/login');if(action==='theme'){let t=get(STORE.theme,'dark')==='light'?'dark':'light';set(STORE.theme,t);applyTheme();toast(t==='light'?'Light mode ✦':'Dark mode ✦')}if(action==='scrollto'){let t=document.getElementById(button.dataset.target);if(t)t.scrollIntoView({behavior:'smooth'})}if(action==='share-piece')openShareCard('piece',id);if(action==='share-artist')openShareCard('artist',artist);if(action==='copy-link'){let link=button.dataset.link||'';let copied=()=>toast('Artist link copied — share it anywhere ✦');try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(link).then(copied,()=>toast(link));else toast(link)}catch(e){toast(link)}}if(action==='saved')go('/saved');if(action==='messages')go('/messages');if(action==='category'){state.category=button.dataset.cat;state.query='';go('/explore')}if(action==='request-art'){state.requestCat=state.category;go('/request')}if(action==='follow'){let on=toggleFollow(artist);StudioDB.syncFollowsFromMirror();render();toast(on?('Following '+artist+' — their pieces can appear first in your local Daily Edit on this device. ✦'):('Unfollowed '+artist))}if(action==='like'){let piece=all().find(function(x){return String(x.id)===String(id)});if(piece&&StudioDB.isOwn(piece)){toast('This one is yours — saves are how collectors raise a hand ♡');render()}else{let a=likes();set(STORE.likes,a.includes(id)?a.filter(x=>x!==id):[...a,id]);StudioDB.syncSavesFromMirror();render();toast('Saved artwork updated ♡')}}if(action==='buy'){let bl=FLIP_LINKS[String(id)]||FLIP_LINKS[id];if(bl){try{window.open(bl,'_blank')}catch(e){}}else{toast('Artwork buying is not yet open — no payment is taken. Add the piece to your cart to walk the simulated checkout ✦')}}if(action==='release-publish'){let g=publishRelease(button.dataset.rid);render();toast(g.ok?'Release published to the catalog — sales dormant until the Sound launch ✦':(g.state==='held-for-review'?'Recorded and HELD FOR RIGHTS REVIEW — originals only at launch':'Still a draft — '+(g.reasons[0]||'the publish gate said no')))}if(action==='bundle-confirm'){let bc2=confirmBundle(button.dataset.bid,StudioDB.myKey());render();toast(bc2?(bundleIsLive(bc2)?'Both sides confirmed — the bundle is LIVE in the catalog, sales dormant ✦':'Your confirmation is recorded — the bundle publishes when both artists confirm'):'That bundle is not yours to confirm')}if(action==='shelf-download'){let sr=soundReleaseById(button.dataset.rid);let ds=soundDownloadState(StudioDB.myKey(),sr,Number(button.dataset.ix)||0);toast(ds.note||'Download state recorded')}if(action==='sound-buy'){let sl=SOUND_SALES[button.dataset.rid]||'';if(sl){try{window.open(sl,'_blank')}catch(e){}}else{toast('Music sales are dormant — this release is prepared in full, and no payment is taken until the Sound rehearsal purchase passes ✦')}}
if(action==='verify-retry'){let cur=StudioDB.proofFor(StudioDB.myKey()||'guest');if(cur&&cur.shopUrl){StudioDB.issueProof(cur.shopUrl);render();toast('A fresh code is issued — the old one is retired ✦')}else{go('/verify')}}
if(action==='verify-standard'){let pk2=StudioDB.myKey()||'guest';let cur2=StudioDB.proofFor(pk2);if(cur2&&cur2.state!=='standard-requested'&&cur2.state!=='verified'){StudioDB.requestStandardProof(cur2.id);render();toast('Verification draft saved on this device. Nothing was submitted to PAIRED.')}else if(!cur2){let inp=document.getElementById('vfShop');StudioDB.startStandardProof(inp?inp.value:'');render();toast('Verification draft saved on this device. Nothing was submitted to PAIRED.')}}
if(action==='add'){let a=cart();if(a.includes(id))toast('Already in your cart');else{set(STORE.cart,[...a,id]);render();toast('Added to your cart ✦')}}if(action==='remove'){set(STORE.cart,cart().filter(x=>x!==id));render();toast('Removed from cart')}if(action==='contact'){if(isMinorArtist(artist)){state.guardFor=artist;render()}else{StudioDB.recordInquiry(artist);state.chatTo=artist;go('/messages')}}if(action==='board-cat'){state.boardCategory=button.dataset.cat;render()}if(action==='pitch'){pitchBrief(button.dataset.brief,artist);go('/messages');toast('Prepare your proposal draft here — it stays private on this device ✦')}if(action==='brief-idea'){let ideas={'Emote pack':['Emote pack for my channel','A set of emotes for my stream — expressions: hype, laugh, love, rage, sleepy. Transparent PNGs, sized for Twitch and Discord.'],'Stream overlay':['Stream overlay for my channel','A stream overlay set — starting soon, be right back, and main scene frames — in my colors, with my mascot.'],'Avatar / VTuber art':['Avatar / VTuber art of my character','Avatar / VTuber-ready art of my character — expressive, clean linework, transparent background for streaming.'],'OC / character':['OC / character commission','An original character (OC) commission — full body, plus a small reference sheet of expressions.']};let pick=ideas[button.dataset.idea];let bt=document.getElementById('bfTitle'),bd=document.getElementById('bfDetails');if(pick&&bt)bt.value=pick[0];if(pick&&bd)bd.value=pick[1];if(bt)bt.focus();toast('Gaming-native brief started ✦')}if(action==='prop-add-row'){harvestPropDraft();let d=propDraft();if(d.labels.length<8){d.labels.push('');d.prices.push('')}render()}if(action==='prop-remove-row'){harvestPropDraft();let d=propDraft();if(d.labels.length>1){d.labels.pop();d.prices.pop()}render()}/* v89: the prop-addon / prop-accept / prop-decline / prop-counter / prop-advance handlers are REMOVED, not disabled — proposals are private drafts and no transactional state exists to act on. */if(action==='chat'){if(isMinorArtist(artist)){state.guardFor=artist;render()}else{state.chatTo=artist;render()}}if(action==='delete'){if(confirm('Delete this demo artwork?')){set(STORE.listings,get(STORE.listings,[]).filter(a=>a.id!==id));render();toast('Demo listing deleted')}}if(action==='join-role'){state.signupRole=button.dataset.role==='collector'?'collector':'artist';go('/sell');toast(state.signupRole==='artist'?'Artist door — create your account below ✦':'Collector door — create your account below ✦')}if(action==='ticket-dismiss'){PairedAuth.ticketDismiss()}if(action==='set-role'){let nr=PairedAuth.setRole(button.dataset.role);if(nr){toast(doorPickToast(nr));go(PairedAuth.homeFor(nr))}else render()}if(action==='signup-reset'){PairedAuth.signOut().then(function(){state.authStep='';go('/sell');toast('Signed out — the door is open when you are ✦')})}if(action==='clerk-google'){let gm=button.dataset.mode==='signup'?'signup':'signin';if(gm==='signup'){PairedAuth._stageProfile({role:state.signupRole||'artist'})}PairedAuth.oauth(gm).catch(function(err){toast(err.message||'The Google door did not open — the email door still works.')})}if(action==='auth-retry'){PairedAuth._bootPromise=null;PairedAuth._mode='idle';PairedAuth.boot().then(function(){render()});toast('Reaching the account service…')}if(action==='auth-restart'){state.authStep='';state.authEmail='';PairedAuth._clearPendingProfile();render()}if(action==='clerk-resend'){PairedAuth.ready().then(function(){return PairedAuth._clerk.client.signUp.prepareEmailAddressVerification({strategy:'email_code'})}).then(function(){toast('A fresh code is on its way ✦')}).catch(function(){toast('Could not resend just now — the first code may still work.')})}if(action==='logout'){PairedAuth.signOut().then(function(){go('/');toast('Logged out — see you soon ✦')})}if(action==='sound-world'){state.soundGenre=button.dataset.genre||'All worlds';render();let sw=document.getElementById('soundTrail');if(sw)sw.scrollIntoView({behavior:'smooth'})}if(action==='sound-deliver')soundDeliver(button.dataset.id,button.dataset.side);if(action==='sound-brief-pair'){state.soundBriefKind='PAIR';go('/sound/board')}if(action==='sound-brief-song'){state.soundBriefKind='SONG';go('/sound/board')}if(action==='sound-prop-addon'){let bb=soundBriefMutable(button.dataset.brief);if(bb){let pr=(bb.proposals||[]).find(function(x){return String(x.id)===String(button.dataset.id)});if(pr&&(pr.status==='PROPOSED'||pr.status==='COUNTERED')){pr.selected[button.dataset.kind]=!pr.selected[button.dataset.kind];persistSoundBrief(bb);render()}}}if(action==='sound-prop-accept'){let bb2=soundBriefMutable(button.dataset.brief);if(bb2){let pr2=(bb2.proposals||[]).find(function(x){return String(x.id)===String(button.dataset.id)});if(pr2&&(pr2.status==='PROPOSED'||pr2.status==='COUNTERED')){pr2.status='ACCEPTED';pr2.stage='ACCEPTED';persistSoundBrief(bb2);addAlert('sound','✦ Sound proposal accepted: the '+(pr2.leg==='ART'?'ARTWORK':'MUSIC')+' leg of “'+bb2.title+'” moved to ACCEPTED — the commission is in the pipeline (demo).','#/sound/board');let ord2=soundOrderFromBrief(bb2);render();toast(ord2?'Every leg is in — your Sound commission is now an order ✦ (demo)':'Proposal leg accepted — the combined total updates on the brief ✦ (demo)')}}}
if(action==='studio-respond'){let n=StudioDB.answerInquiries(studioNames(get(STORE.signup,{})));go('/messages');toast(n?('Go get them — '+n+' conversation'+(n===1?'':'s')+' marked answered as you open the threads ✦'):'Your threads are waiting ✦')}
if(action==='studio-place'){let art=StudioDB.artworkById(id);if(art&&art.ownerKey===StudioDB.myKey()){art.placements=art.placements||{};art.placements[button.dataset.place]=!art.placements[button.dataset.place];StudioDB.upsertArtwork(art);render();toast('Destinations updated — placements move independently of status ✦')}}
if(action==='studio-publish-toggle'){let art=StudioDB.artworkById(id);if(art&&art.ownerKey===StudioDB.myKey()){art.status=art.status==='published'?'unpublished':'published';StudioDB.upsertArtwork(art);render();toast(art.status==='published'?'Published to Preview ✦':'Unpublished — off the wall, still yours')}}
if(action==='studio-archive'){let art=StudioDB.artworkById(id);if(art&&art.ownerKey===StudioDB.myKey()){art.status='archived';StudioDB.upsertArtwork(art);render();toast('Archived — saved copies keep an honest state')}}
if(action==='studio-delete'){let art=StudioDB.artworkById(id);if(art&&art.ownerKey===StudioDB.myKey()&&confirm('Delete this piece from your studio? Orders and proposals that reference it keep their records.')){StudioDB.removeArtwork(id);render();toast('Piece deleted from your studio')}}
if(action==='studio-sort'){state.studioSavedSort=button.dataset.sort||'Recent';render()}
if(action==='studio-step'){studioDraftSet({step:Number(button.dataset.step)||1});render()}
if(action==='studio-draft-new'){studioDraftClear();studioDraftSet({step:1});render()}
if(action==='studio-publish'){let art=studioPublish();if(art){go('/studio');toast('Published to Preview — find it in My Pieces ✦')}else toast('The draft needs a title before it can hang')}
if(action==='checkout'){let ids=cart();if(!ids.length){toast('Your cart is empty')}else{let su0=get(STORE.signup,null);let res=StudioDB.recordCheckout(ids,su0&&su0.username?su0.username:'Guest collector');set(STORE.cart,[]);render();toast(res.made?('Demo checkout complete — '+res.made+' simulated order'+(res.made===1?'':'s')+' in the Studio ledger · no real payment moved ✦'+((res.numbers&&res.numbers.length)?' · Order '+res.numbers[0]+(res.numbers.length>1?' + '+(res.numbers.length-1)+' more':''):'')):(res.own?'You cannot buy your own work — those pieces stayed in your cart':'Demo only — nothing in the cart could be ordered'))}}if(action==='tier'){if(button.dataset.tier==='Solo')go('/explore');else{toast('Memberships join on the Membership page — checkout opens there.');go('/membership')}}}));let s=document.getElementById('searchArt');if(s)s.addEventListener('input',e=>{let p=e.target.selectionStart;state.query=e.target.value;try{history.replaceState(null,'','#/explore'+(state.query?'?q='+encodeURIComponent(state.query):''))}catch(e){}render();let next=document.getElementById('searchArt');next.focus();next.setSelectionRange(p,p)});let sa=document.getElementById('searchArtist');if(sa)sa.addEventListener('input',e=>{let p=e.target.selectionStart;state.artistQuery=e.target.value;render();let n=document.getElementById('searchArtist');if(n){n.focus();n.setSelectionRange(p,p)}});let hf=document.getElementById('homeSearchForm');if(hf)hf.addEventListener('submit',e=>{e.preventDefault();state.query=String(document.getElementById('homeSearch').value||'');state.category='All art';go('/explore'+(state.query?'?q='+encodeURIComponent(state.query):''))});let hsf=document.getElementById('headerSearchForm');if(hsf)hsf.addEventListener('submit',e=>{e.preventDefault();state.query=String(document.getElementById('headerSearch').value||'');state.category='All art';go('/explore'+(state.query?'?q='+encodeURIComponent(state.query):''))});let ssf=document.getElementById('sheetSearchForm');if(ssf)ssf.addEventListener('submit',e=>{e.preventDefault();state.query=String(document.getElementById('sheetSearch').value||'');state.category='All art';state.menuOpen=false;go('/explore'+(state.query?'?q='+encodeURIComponent(state.query):''))});let c=document.getElementById('catArt');if(c)c.addEventListener('change',e=>{state.category=e.target.value;render()});let sort=document.getElementById('sortArt');if(sort)sort.addEventListener('change',e=>{state.sort=e.target.value;render()});let f=document.getElementById('listingForm');if(f)f.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(f),artist=String(d.get('artist')).trim(),title=String(d.get('title')).trim(),price=Number(d.get('price'));if(!artist||!title||!Number.isFinite(price)||price<1||price>100000){toast('Please enter a valid artist, title, and price');return}let dims=String(d.get('dimensions')||'').trim(),yr=Number(d.get('year'));if(!dims){toast('Add the dimensions — collectors buy what they can measure');return}if(!Number.isFinite(yr)||yr<1950||yr>2026){toast('Add the year this piece was made');return}if(!d.get('attested')){toast('Tick the human-made attestation — your word rides on every listing');return}let listing={id:Date.now(),artist,title,price,category:d.get('category'),medium:d.get('medium')||'Artist original',symbol:d.get('symbol'),bg:d.get('bg'),tag:'Just listed',description:d.get('description'),kind:d.get('kind')==='PRINT'?'PRINT':'ORIGINAL',dimensions:dims,year:yr,condition:d.get('condition')||'New',shipCost:null,shipDays:'',shipping:String(d.get('shipping')||'').trim()||'Ships from the artist’s studio — timing agreed in your message thread before purchase.',returns:String(d.get('returns')||'').trim()||'Returns agreed directly with the artist in your message thread before purchase — ask first, buy sure.',attested:true,attest:String(d.get('attest')||'').trim()};set(STORE.listings,[...get(STORE.listings,[]),listing]);set(STORE.seller,{artist});toast('Your demo artwork is live!');go('/dashboard')});let spf2=document.getElementById('studioPostForm');if(spf2)spf2.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(spf2);let msg=document.getElementById('spMsg');let fail=function(t){if(msg){msg.textContent=t;msg.style.color='#FF8FA3'}};let title=String(d.get('title')||'').trim();let price=Number(d.get('price'));if(title.length<2){fail('Give the piece a title — buyers fall for names first.');return}if(!Number.isFinite(price)||price<1||price>100000){fail('Enter a price between $1 and $100,000.');return}if(!String(d.get('medium')||'').trim()||!String(d.get('dimensions')||'').trim()){fail('Medium and dimensions are part of the piece\'s identity record — add both.');return}if(!d.get('humanmade')){fail('The human-made declaration is required — your word rides on every listing.');return}let prev=studioDraftGet()||{};studioDraftSet({step:2,title:title,price:price,category:String(d.get('category')||'Painting'),medium:String(d.get('medium')).trim(),dimensions:String(d.get('dimensions')).trim(),edition:String(d.get('edition')||'One of one'),kind:String(d.get('kind')||'ORIGINAL'),description:String(d.get('description')||'').trim(),attest:String(d.get('attest')||'').trim(),img:prev.img||null,bg:prev.bg||catBg(String(d.get('category')||'Painting'))});render()});
let sph=document.getElementById('spPhoto');if(sph)sph.addEventListener('change',()=>{let file=sph.files&&sph.files[0];if(!file)return;let pc=picCheck(file);if(!pc.ok){toast(pc.why==='size'?'That image is over 8 MB — try a smaller copy.':'That file is not an image we can use — try a JPG or PNG.');return}let reader=new FileReader();reader.onload=function(){let img=new Image();img.onload=function(){let cv=document.createElement('canvas');let sc=Math.min(1,900/Math.max(img.width,img.height));cv.width=Math.max(1,Math.round(img.width*sc));cv.height=Math.max(1,Math.round(img.height*sc));cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);studioDraftSet({img:cv.toDataURL('image/jpeg',.85)});render();toast('Photo attached ✦')};img.onerror=function(){toast('That image could not be read — try a different file.')};img.src=reader.result};reader.readAsDataURL(file)});
let sdf=document.getElementById('studioDestForm');if(sdf)sdf.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(sdf);studioDraftSet({step:3,destMarketplace:!!d.get('destMarketplace'),destSound:!!d.get('destSound'),destDrop:!!d.get('destDrop')});render()});
let vf=document.getElementById('verifyForm');if(vf)vf.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(vf);let msg=document.getElementById('vfMsg');let url=String(d.get('shop')||'').trim();if(url.length<8||url.indexOf('.')<0){if(msg){msg.textContent='Enter your full Etsy shop URL — the public page our team will read.';msg.style.color='#FF8FA3'}return}let rec=StudioDB.issueProof(url);if(rec){render();toast('Your one-time code is issued — it is waiting on this page ✦')}});
let vpf=document.getElementById('verifyPlaceForm');if(vpf)vpf.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(vpf);let msg=document.getElementById('vpMsg');let ln=String(d.get('legal')||'').trim(),pn=String(d.get('payout')||'').trim();if(ln.length<2||pn.length<2){if(msg){msg.textContent='Both names are required — your legal name and the name on your payout account, the same person on both lines.';msg.style.color='#FF8FA3'}return}let cur=StudioDB.proofFor(StudioDB.myKey()||'guest');if(cur&&cur.state==='issued'){StudioDB.placeProof(cur.id,ln,pn);render();toast('Proof recorded — verification sits with the PAIRED team now ✦')}});
let sef=document.getElementById('studioEditForm');if(sef)sef.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(sef);let id=sef.dataset.id;let price=Number(d.get('price'));let msg=document.getElementById('seMsg');if(!Number.isFinite(price)||price<1){if(msg){msg.textContent='Enter a price of $1 or more.';msg.style.color='#FF8FA3'}return}let art=studioUpdateArtwork(id,{title:String(d.get('title')||'').trim(),price:Math.round(price*100)/100,medium:String(d.get('medium')||'').trim(),dimensions:String(d.get('dimensions')||'').trim(),edition:String(d.get('edition')||'One of one'),description:String(d.get('description')||'').trim(),status:String(d.get('status')||'published'),placements:{marketplace:!!d.get('destMarketplace'),sound:!!d.get('destSound'),drop:!!d.get('destDrop')}});if(art){go('/studio');toast('Changes saved — the listing moved, its history did not ✦')}});
let pf=document.getElementById('profileForm');if(pf)pf.addEventListener('submit',e=>{e.preventDefault();let bio=String(document.getElementById('pfBio').value||'').trim();let msg=document.getElementById('pfMsg');let flag=function(t){msg.textContent=t;msg.style.color='#FF8FA3'};let bc=bioCheck(bio);if(!bc.ok){flag(bc.why==='contact'?'🛡 Your bio includes contact details (an email, phone number, or link). For everyone\'s safety — especially younger artists — contact info can\'t appear in bios, so nothing was posted. Conversations stay here, where they\'re protected.':'🛡 Our safety check flagged words in your bio, so it hasn\'t been posted. Your art can be as wild as you are — the words just stay welcoming. Try a kinder wording.');return}let fileEl=document.getElementById('pfPic');let file=fileEl&&fileEl.files?fileEl.files[0]:null;let pc=picCheck(file);if(!pc.ok){flag(pc.why==='size'?'That image is over 8 MB — try a smaller copy.':'That file isn\'t an image we can use — try a JPG or PNG.');return}msg.textContent='🛡 AI safety check running…';msg.style.color='#FFD76A';let prev=get(STORE.profile,{});let finish=function(av){let finalAv=av||prev.avatar||null;set(STORE.profile,{bio:bio,avatar:finalAv,at:Date.now()});let su=get(STORE.signup,{});if(su.username){upsertMember({username:su.username,bio:bio,avatar:finalAv});upsertAccount({username:su.username,bio:bio,avatar:finalAv})}render();toast('Profile saved — passed the safety check ✦')};if(!file){finish(null);return}let reader=new FileReader();reader.onload=function(){let img=new Image();img.onload=function(){let cv=document.createElement('canvas');let sc=Math.min(1,400/Math.max(img.width,img.height));cv.width=Math.max(1,Math.round(img.width*sc));cv.height=Math.max(1,Math.round(img.height*sc));cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);finish(cv.toDataURL('image/jpeg',.85))};img.onerror=function(){flag('That image couldn\'t be read — try a different file.')};img.src=reader.result};reader.readAsDataURL(file)});
let csf=document.getElementById('clerkSignupForm');if(csf)csf.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(csf),email=String(d.get('email')||'').trim(),dob=String(d.get('dob')||''),password=String(d.get('password')||'');let msg=document.getElementById('signupMsg');let fail=authFail;
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){fail('Please enter a valid email address.');return}
let age=ageFromDob(dob,new Date());if(age===null){fail('Please enter your real date of birth — we use it only to check the 13+ rule.');return}
if(age<13){fail('PAIRED is for teenagers and adults only (13+), so we can’t create your account yet. Keep making art — the stage will be here when you turn 13.');return}
let pronouns=String(d.get('pronouns')||'');if(['She/Her','He/Him','They/Them'].indexOf(pronouns)<0){fail('Please choose your pronouns.');return}
let role=String(d.get('role')||'');if(role!=='artist'&&role!=='collector'){fail('Tell us how you are arriving — artist or collector. It only picks your home dashboard; one account walks through both doors.');return}
let username=String(d.get('username')||'').trim();let uc=usernameCheck(username);if(!uc.ok){fail(uc.why==='short'?'Usernames are 3–20 characters long.':uc.why==='chars'?'Usernames use letters, numbers, dots and underscores — and start with a letter.':uc.why==='bad'?'That username isn’t allowed — it contains a word we don’t host here. Try a clean variation that’s uniquely you.':uc.why==='reserved'?'That name is reserved for the PAIRED team.':'That username is already taken — try adding a number or your favorite art word.');return}
if(password.length<8){fail('Give your account a password of at least 8 characters — Clerk holds it; PAIRED never sees it.');return}
PairedAuth._stageProfile({username:username,email:email,ageBand:(age<18?'minor':'adult'),pronouns:pronouns,role:role})
if(msg){msg.textContent='Creating your account…';msg.style.color=''}
PairedAuth.signUpStart(email,password).then(function(){state.authStep='verify';state.authEmail=email;render();toast('Account started — your code is on its way ✦')}).catch(function(err){fail(err.message||'Sign-up was interrupted — try again.')})});
let cvf=document.getElementById('clerkVerifyForm');if(cvf)cvf.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(cvf),code=String(d.get('code')||'').trim();let msg=document.getElementById('signupMsg');let fail=authFail;if(code.length<6){fail('Enter the 6-digit code from your email.');return}let pend=PairedAuth._pendingProfile();
PairedAuth.signUpVerify(code,{username:pend.username||'',role:(pend.role==='collector'?'collector':'artist')}).then(function(){state.authStep='';state.authEmail='';state.authError='';go(PairedAuth.homeFor(PairedAuth.role()||pend.role||'artist'));toast('Account created — welcome to PAIRED ✦')}).catch(function(err){fail(err.message||'That code did not work — check it and try again.')})});
let agf=document.getElementById('ageConfirmForm');if(agf)agf.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(agf);let res=pairedAgeConfirm(String(d.get('ageband')||''),!!d.get('attest'));let msg=document.getElementById('ageGateMsg');if(res.ok){toast('Age confirmed — welcome to PAIRED ✦');go(PairedAuth.homeFor(PairedAuth.role()||PairedAuth.rolePreference()||'artist'))}else{if(msg){msg.textContent=res.msg;msg.style.color='#FF8FA3'}if(res.blocked)render()}});
let clf2=document.getElementById('clerkLoginForm');if(clf2)clf2.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(clf2),email=String(d.get('email')||'').trim(),password=String(d.get('password')||'');let msg=document.getElementById('loginMsg');let fail=authFail;if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)||!password){fail('Enter your email and password.');return}if(msg){msg.textContent='Signing you in…';msg.style.color=''}
PairedAuth.signInStart(email,password).then(function(res){if(res&&res.needsSecondFactor){state.authStep='second-factor';state.authEmail=email;state.authError='';render();return}let r=PairedAuth.role();go(r?PairedAuth.homeFor(r):'/account');toast('Welcome back ✦')}).catch(function(err){fail(err.message||'Sign-in was interrupted — try again.')})});
let c2f=document.getElementById('clerkSecondFactorForm');if(c2f)c2f.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(c2f),code=String(d.get('code')||'').trim();let fail=authFail;if(!code){fail('Enter the code from your email.');return}let msg=document.getElementById('loginMsg');if(msg){msg.textContent='Checking your code…';msg.style.color=''}PairedAuth.signInSecondFactor(code).then(function(){state.authStep='';state.authError='';let r=PairedAuth.role();go(r?PairedAuth.homeFor(r):'/account');toast('Welcome back ✦')}).catch(function(err){fail(err.message||'That code did not land — try again.')})});
let drb=document.getElementById('doorRetryBtn');if(drb)drb.addEventListener('click',function(){if(_doorArtistVals)submitDoorArtistReal(_doorArtistVals)});
let prf=document.getElementById('proposalForm');if(prf)prf.addEventListener('submit',e=>{e.preventDefault();let d=harvestPropDraft();let items=[];d.labels.forEach(function(l,i){let price=Number(d.prices[i]);if(String(l).trim()&&Number.isFinite(price)&&price>0)items.push({label:String(l).trim(),price:price})});let msg=document.getElementById('propMsg');let fail=function(t){if(msg){msg.textContent=t;msg.style.color='#FF8FA3'}};if(!items.length){fail('Add at least one priced line item — itemized proposals are the whole point.');return}let briefs=allBriefs();let brief=briefs.find(b=>String(b.id)===String(d.briefId));let briefTitle=brief?brief.title:'Custom commission';let bc=bioCheck(items.map(i=>i.label).join(' ')+' '+(d.revNote||'')+' '+briefTitle);if(!bc.ok){fail(bc.why==='contact'?'🛡 Contact details can’t ride inside a proposal — keep the conversation (and the payment) here, where it is protected.':'🛡 Our safety check flagged words in your proposal, so it has not been saved. Try a kinder wording.');return}let tier=currentArtistTier();let artist=String(d.artist||'').trim()||(USERNAMES[state.chatTo]?state.chatTo:(get(STORE.signup,{}).username||'Demo artist'));let p={id:Date.now(),contact:state.chatTo,artist:artist,briefId:d.briefId||'',briefTitle:briefTitle,items:items,days:Math.max(1,Number(d.days)||14),revisions:Math.max(0,Number(d.revisions)||0),revNote:String(d.revNote||'').trim(),offered:{rush:!!d.rush,privacy:!!d.privacy,commercial:!!d.commercial},mult:Number(d.mult)||2,selected:{rush:false,privacy:false,commercial:false},tier:tier,status:'DRAFT',stage:'DRAFT',at:Date.now()};saveProposal(p);state.propDraft=null;render();toast('Your proposal is saved privately on this device. The buyer has not received it.')});
let chat=document.getElementById('chatForm');if(chat)chat.addEventListener('submit',e=>{e.preventDefault();let val=chat.elements.text.value.trim();if(!val)return;let box=get(STORE.messages,{});box[state.chatTo]=[...(box[state.chatTo]||[]),{text:val,at:Date.now()}];set(STORE.messages,box);render();toast('Saved in your local demo inbox — not delivered')});
let bf=document.getElementById('briefForm');if(bf)bf.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(bf),title=String(d.get('title')||'').trim(),details=String(d.get('details')||'').trim(),band=BUDGET_BANDS.find(function(x){return x.label===String(d.get('budgetBand')||'')}),budget=band?band.rep:0,size=String(d.get('size')||'').trim(),dtype=String(d.get('deliverableType')||'');let msg=document.getElementById('briefMsg');let fail=function(t){msg.textContent=t;msg.style.color='#FF8FA3'};if(title.length<3||!details){fail('Give your brief a title and a few details — artists pitch what they can picture.');return}if(!band){fail('Pick a budget band — artists pitch honestly when the range is honest.');return}if(size.length<2){fail('Give the size you have in mind — even a rough one helps an artist picture the piece.');return}if(dtype!=='physical'&&dtype!=='digital'&&dtype!=='service'){fail('Choose what will be delivered — a physical artwork, a digital artwork, or a service.');return}let bc=bioCheck(title+' '+details+' '+size);if(!bc.ok){fail(bc.why==='contact'?'🛡 Your brief includes contact details (an email, phone number, or link). For everyone’s safety, contact info can’t appear in briefs — conversations stay here, where they’re protected.':'🛡 Our safety check flagged words in your brief, so it was not saved. Try a kinder wording — the wall stays welcoming.');return}
if(pairedSignedIn()){let desc=details+'\n\nSize in mind: '+size+' · Timeline: '+String(d.get('timeline')||'Within a month')+(String(d.get('deadline')||'')?(' · Needed by '+String(d.get('deadline'))):'')+(String(d.get('briefType')||'standard')==='surprise'?' · Surprise-me brief: fixed price, no revisions — the artist has creative freedom.':'');if(msg){msg.textContent='Posting to the live board…';msg.style.color=''}pairedApi('/v1/commission-briefs',{method:'POST',timeoutMs:20000,body:{title:title,description:desc,budgetCents:Math.round(budget*100),category:String(d.get('category')||'Painting'),deliverableType:dtype,idempotencyKey:doorIdemKey(bf,'brief')}}).then(function(r){if(r&&r.ok&&r.data&&r.data.submission){try{delete bf.dataset.intakeKey}catch(e){} try{window.__pairedBriefs=null}catch(e){}try{pairedRefreshBriefs()}catch(e){}try{pairedRefreshIntake(true)}catch(e){}if(msg){msg.style.color='';msg.innerHTML=intakeConfirmation('brief',r.data.submission)}toast('Brief received — reference '+r.data.submission.reference)}else{fail('PAIRED did not record that brief — '+(((r&&r.data&&r.data.error&&(r.data.error.message||r.data.error.code))||(r?('the server answered '+r.status):'the server is not answering right now')))+'. Nothing was submitted; try again in a moment.')}});return}
let acct=get(STORE.signup,{});let brief={id:Date.now(),title:title,category:String(d.get('category')||'Painting'),budget:budget,budgetBand:band.label,size:size,deadline:String(d.get('deadline')||''),timeline:String(d.get('timeline')||'Within a month'),deliverableType:dtype,details:details,buyer:acct.username||'Guest collector',mine:true,pitches:0,type:String(d.get('briefType')||'standard'),at:Date.now()};set(STORE.briefs,[brief,...get(STORE.briefs,[])]);state.boardCategory='All categories';go('/board');toast('Your commission brief is saved on this device only. No artist has received it.')})
let sbf=document.getElementById('soundBriefForm');if(sbf)sbf.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(sbf),title=String(d.get('title')||'').trim(),details=String(d.get('details')||'').trim(),budget=Number(d.get('budget'));let msg=document.getElementById('soundBriefMsg');let fail=function(t){if(msg){msg.textContent=t;msg.style.color='#FF8FA3'}};if(title.length<3||!details){fail('Give your brief a title and a few details — makers pitch what they can hear.');return}if(!Number.isFinite(budget)||budget<1||budget>100000){fail('Please enter a budget between $1 and $100,000.');return}let bc=bioCheck(title+' '+details);if(!bc.ok){fail(bc.why==='contact'?'🛡 Your brief includes contact details (an email, phone number, or link). For everyone’s safety, contact info can’t appear in briefs — conversations stay here, where they’re protected.':'🛡 Our safety check flagged words in your brief, so it was not saved. Try a kinder wording — the wall stays welcoming.');return}let acct=get(STORE.signup,{});let brief={id:Date.now(),kind:String(d.get('sbKind')||'SONG')==='PAIR'?'PAIR':'SONG',title:title,genre:String(d.get('genre')||'Soul'),budget:budget,timeline:String(d.get('timeline')||'Within a month'),details:details,buyer:acct.username||'Guest collector',mine:true,pitches:0,proposals:[],at:Date.now()};let ss=soundStore();ss.briefs=[brief,...ss.briefs];saveSound(ss);state.soundBriefKind=brief.kind;render();toast('Your Sound brief is on the board ✦ (demo)')});
let spf=document.getElementById('soundPropForm');if(spf)spf.addEventListener('submit',e=>{e.preventDefault();let g=function(id){let el=document.getElementById(id);return el?el.value:''};let msg=document.getElementById('soundPropMsg');let fail=function(t){if(msg){msg.textContent=t;msg.style.color='#FF8FA3'}};let brief=soundBriefMutable(g('spBrief'));if(!brief){fail('Pick the brief this proposal answers.');return}let leg=g('spLeg')==='ART'?'ART':'MUSIC';if(brief.kind==='SONG')leg='MUSIC';let artist=String(g('spArtist')||'').trim();if(!artist){fail('Name the maker making this offer.');return}let items=[];document.querySelectorAll('[data-slabel]').forEach(function(el,i){let priceEls=document.querySelectorAll('[data-sprice]');let price=priceEls&&priceEls[i]?Number(priceEls[i].value):NaN;if(String(el.value||'').trim()&&Number.isFinite(price)&&price>0)items.push({label:String(el.value).trim(),price:price})});if(!items.length){fail('Add at least one priced line item — itemized proposals are the whole point.');return}let bc=bioCheck(items.map(i=>i.label).join(' '));if(!bc.ok){fail('🛡 Our safety check flagged words in your proposal, so it has not been saved. Try a kinder wording.');return}let c=function(id){let el=document.getElementById(id);return el?!!el.checked:false};let pr={id:Date.now(),leg:leg,artist:artist,items:items,days:Math.max(1,Number(g('spDays'))||14),revisions:Math.max(0,Number(g('spRevisions'))||0),revNote:'',offered:{rush:c('spRush'),privacy:c('spPrivacy'),commercial:c('spCommercial')},mult:Number(g('spMult'))||2,selected:{rush:false,privacy:false,commercial:false},tier:creatorTier(artist),status:'PROPOSED',stage:'PROPOSED',at:Date.now()};brief.proposals=[...(brief.proposals||[]),pr];persistSoundBrief(brief);openThread(artist);render();toast('Demo proposal saved on the brief — not sent to a musician ✦')});
let rf=document.getElementById('releaseForm');if(rf)rf.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(rf);let msg=document.getElementById('releaseMsg');let fail=function(t){if(msg){msg.textContent=t;msg.style.color='#FF8FA3'}};
let title=String(d.get('rTitle')||'').trim();if(title.length<2){fail('Give the release a title — songs travel by name.');return}
let price=Number(d.get('rPrice'));if(!Number.isFinite(price)||price<1||price>100000){fail('Enter a price between $1 and $100,000.');return}
let lines=String(d.get('rTracks')||'').split('\n').map(function(s){return s.trim()}).filter(Boolean);if(!lines.length){fail('Add at least one track — one line per track: Title | seconds | MB | preview start.');return}
let tracks=lines.map(function(ln){let p=ln.split('|').map(function(s){return s.trim()});return{title:p[0]||'Untitled track',durationSec:Math.max(1,Number(p[1])||180),sizeMB:Math.max(0.1,Number(p[2])||8),previewStartSec:Math.max(0,Number(p[3])||0),previewDurSec:30}});
let coverKind=String(d.get('rCoverKind')||'own');let licenseRef=String(d.get('rLicenseRef')||'').trim();
let rel=createRelease({title:title,creditLine:String(d.get('rCredit')||'').trim(),type:String(d.get('rType')||'single'),genre:String(d.get('rGenre')||'Soul'),explicit:!!d.get('rExplicit'),releaseDate:String(d.get('rDate')||''),price:Math.round(price*100)/100,coverArt:{kind:coverKind,artworkId:coverKind==='paired'?(String(d.get('rCoverArt')||'')||undefined):undefined,licenseRef:licenseRef||undefined},contentKind:String(d.get('rContentKind')||'original'),tracks:tracks,rightsDeclaration:{at:Date.now(),recording:!!d.get('declRec'),composition:!!d.get('declComp'),coverLicenseRef:licenseRef||undefined}});
if(!rel){fail('Sign in first — a release needs its artist.');return}
let g=publishRelease(rel.id);render();toast(g.ok?('“'+rel.title+'” is in the catalog — PREVIEW clips live, sales dormant ✦'):(g.state==='held-for-review'?'Recorded and HELD FOR RIGHTS REVIEW — originals only at launch':'Saved as a draft — '+(g.reasons[0]||'the publish gate said no')))});let bunf=document.getElementById('bundleForm');if(bunf)bunf.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(bunf);let msg=document.getElementById('bundleMsg');let fail=function(t){if(msg){msg.textContent=t;msg.style.color='#FF8FA3'}};
let b=createBundle({musicReleaseId:String(d.get('bRelease')||''),visualArtworkId:String(d.get('bArt')||''),price:Number(d.get('bPrice')),musicPct:Number(d.get('bMusicPct'))});
if(!b){fail('Pick one of your PUBLISHED releases and a visual artwork, a price of $1+, and a music share of 1–99% — the split must sum to 100.');return}
render();toast(bundleIsLive(b)?'Both sides already confirmed — the bundle is LIVE in the catalog ✦':'Bundle proposed — it publishes only when BOTH artists confirm ✦')});
let ff=document.getElementById('foundingForm');if(ff)ff.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(ff);let res=submitFoundingApplication({name:d.get('name'),email:d.get('email'),category:d.get('category'),work:d.get('work'),commissions:d.get('commissions'),why:d.get('why')});if(!res.ok){let msg=document.getElementById('foundingMsg');if(msg){msg.textContent=res.msg;msg.style.color='#FF8FA3'}return}go('/founding100');toast('Private draft saved on this device. PAIRED has not received your application.')});
let rqf=document.getElementById('requestForm');if(rqf)rqf.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(rqf);let res=submitRequest({name:d.get('name'),email:d.get('email'),category:d.get('category'),budget:d.get('budget'),details:d.get('details')});if(!res.ok){let msg=document.getElementById('requestMsg');if(msg){msg.textContent=res.msg;msg.style.color='#FF8FA3'}return}render();toast('You are on the request list — artists see real demand first ✦')});
 let daf=document.getElementById('doorArtistForm');if(daf)daf.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(daf);let vals={name:d.get('name'),email:d.get('email'),category:d.get('category'),work:d.get('work'),commissions:d.get('commissions'),why:d.get('why')};
 if(!pairedSignedIn()){let res=submitFoundingApplication(vals);if(!res.ok){let msg=document.getElementById('doorArtistMsg');if(msg){msg.textContent=res.msg;msg.style.color='#FF8FA3'}return}render();let msg=document.getElementById('doorArtistMsg');if(msg)msg.innerHTML='Your draft is saved on this device. <b>Sign in to submit it to PAIRED</b> — applications are sent from your account, so your reference and status live in one place.';toast('Private draft saved — sign in to submit it to PAIRED.');return}
 submitDoorArtistReal(vals)});
let dbf=document.getElementById('doorBuyerForm');if(dbf)dbf.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(dbf);let vals={name:d.get('name'),email:d.get('email'),interest:d.get('interest')};
 if(String(vals.name||'').trim().length<2||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(vals.email||'').trim())){let msg=document.getElementById('doorBuyerMsg');if(msg){msg.textContent='Tell us your name and a valid email — your submission reference is tied to that email.';msg.style.color='#FF8FA3'}return}
 submitDoorCollectorReal(dbf,vals)});
let dcf=document.getElementById('doorCollabForm');if(dcf)dcf.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(dcf);let vals={name:d.get('name'),email:d.get('email'),craft:d.get('craft'),pair:d.get('pair')};
 if(!pairedSignedIn()){let res=submitDoorInterest('collab',{name:vals.name,email:vals.email,interest:String(vals.craft||'')+' · hopes to pair with: '+String(vals.pair||'')});if(!res.ok){let msg=document.getElementById('doorCollabMsg');if(msg){msg.textContent=res.msg;msg.style.color='#FF8FA3'}return}render();let msg=document.getElementById('doorCollabMsg');if(msg)msg.innerHTML='Your draft is saved on this device. <b>Sign in to submit it to PAIRED</b> — proposals are sent from your account, so your reference and status live in one place.';toast('Private draft saved — sign in to submit it to PAIRED.');return}
 submitDoorCollabReal(dcf,vals)});
document.querySelectorAll('[data-door-draft]').forEach(function(b){b.addEventListener('click',function(){let kind=b.getAttribute('data-door-draft');let f=b.closest('form');if(!f)return;let d=new FormData(f);
 if(kind==='artist'){let res=submitFoundingApplication({name:d.get('name'),email:d.get('email'),category:d.get('category'),work:d.get('work'),commissions:d.get('commissions'),why:d.get('why')});if(!res.ok){let msg=document.getElementById('doorArtistMsg');if(msg){msg.textContent=res.msg;msg.style.color='#FF8FA3'}return}render();toast('Private draft saved on this device. PAIRED has not received your application.');return}
 let res=submitDoorInterest(kind,{name:d.get('name'),email:d.get('email'),interest:kind==='buyer'?d.get('interest'):String(d.get('craft')||'')+' · hopes to pair with: '+String(d.get('pair')||'')});if(!res.ok){let msg=document.getElementById(kind==='buyer'?'doorBuyerMsg':'doorCollabMsg');if(msg){msg.textContent=res.msg;msg.style.color='#FF8FA3'}return}render();toast('Private draft saved on this device. PAIRED has not received it.')})});
let ilf=document.getElementById('intakeLookupForm');if(ilf)ilf.addEventListener('submit',function(e){e.preventDefault();let d=new FormData(ilf);let msg=document.getElementById('intakeLookupMsg');let ref=String(d.get('reference')||'').trim(),email=String(d.get('email')||'').trim();if(msg){msg.textContent='Checking with PAIRED…';msg.style.color=''}
 pairedApi('/v1/intake/lookup',{method:'POST',body:{reference:ref,email:email}}).then(function(r){let s=r&&r.ok&&r.data?r.data.submission:null;
  if(s){if(msg){msg.style.color='';msg.innerHTML='<b>'+safe(s.reference)+'</b> · '+safe(s.type)+' · Status: '+safe(intakeLabel(s.type,s.status))+'<br>Received '+safe(intakeWhen(s.receivedAt))+(s.status==='ACTION_REQUIRED'&&s.actionNote?'<br><span class="gold">Action needed: '+safe(s.actionNote)+'</span>':'')}}
  else if(msg){msg.textContent='No submission matches that reference and email. Check both and try again.';msg.style.color='#FF8FA3'}})});
let rmf=document.getElementById('roomForm');if(rmf)rmf.addEventListener('submit',e=>{e.preventDefault();let d=new FormData(rmf);let res=submitDoorInterest('room',{name:d.get('name'),email:d.get('email'),interest:d.get('interest')});if(!res.ok){let msg=document.getElementById('roomMsg');if(msg){msg.textContent=res.msg;msg.style.color='#FF8FA3'}return}render();toast('You are on the Common Room interest list ✦ (demo — stored on this device)')});}
window.addEventListener('hashchange',()=>{state.menuOpen=false;state.ageBlockFresh=false;window.scrollTo(0,0);render()});try{PairedAuth.captureTicket()}catch(e){}render();

window.keepCalc=function(v){var p=Number(v)||0;document.getElementById('keepVal').textContent=p;var ids=['keepH','keepP','keepV'];TIER_DATA.forEach(function(t,i){var el=document.getElementById(ids[i]);if(el)el.textContent='$'+Math.round(p*(1-t.fee/100))});};

// Preview-proof navigation: tabs are links whose default action is a hash change,
// which some preview windows swallow. Intercept and route through go() instead.
document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href^="#/"]'):null;if(!a)return;e.preventDefault();go(a.getAttribute('href').slice(1));});

// ——— PWA STAGE 0 — the installable front door ———
// Progressive enhancement only: if any piece is unavailable (file:// preview,
// an older browser, a test stub), the site runs exactly as before. No push,
// no notification permission — installing is the whole offer at this stage.
const PWA_DISMISS_MS=30*24*60*60*1000; // a dismissal buys 30 quiet days
let pwaPrompt=null;        // the captured beforeinstallprompt event (Chromium family)
let pwaBarElCache=null;    // the coaching bar element, built once, lives on <body>
/* v57 — ENGAGEMENT GATE: the install bar is earned, never an ambush. It may
   only appear after the visitor has actually engaged — a second route view
   this session, or 20 seconds on site — so it NEVER overlays a hero or any
   first screen. Dismissal still buys the same 30 quiet days. */
let pwaT0=Date.now();
let pwaEngagedFlag=false;
/* pwaLastPath is declared just above render() — the boot render at the
   hashchange wiring runs BEFORE this block, and a let declared here would
   still be in its TDZ there (silently swallowed by render's try/catch). */
function pwaEngagedNow(){try{
  if(pwaEngagedFlag)return true;
  try{if(window.sessionStorage&&window.sessionStorage.getItem('slither-engaged-v1')){pwaEngagedFlag=true;return true}}catch(e){}
  return (Date.now()-pwaT0)>=20000;
}catch(e){return false}}
function pwaNoteEngagement(){try{
  if(pwaEngagedFlag)return;
  pwaEngagedFlag=true;
  try{if(window.sessionStorage)window.sessionStorage.setItem('slither-engaged-v1','1')}catch(e){}
  pwaMaybeShowBar();
}catch(e){}}
function pwaStandalone(){try{return !!((window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||(window.navigator&&window.navigator.standalone===true))}catch(e){return false}}
function pwaDismissedRecently(){try{let t=Number(get(STORE.install,0))||0;return t>0&&(Date.now()-t)<PWA_DISMISS_MS}catch(e){return false}}
function pwaIsIOS(){try{let ua=(window.navigator&&window.navigator.userAgent)||'';return /iphone|ipad|ipod/i.test(ua)||(ua.indexOf('Macintosh')>-1&&typeof document!=='undefined'&&'ontouchend' in document)}catch(e){return false}}
function pwaRegisterSW(){try{
  if(typeof navigator==='undefined'||!('serviceWorker' in navigator))return false;
  if(!/^https?:$/.test(location.protocol||''))return false; // http(s) only — never file:// or previews
  navigator.serviceWorker.register('sw.js').catch(function(){});
  return true;
}catch(e){return false}}
function pwaBar(){try{
  if(pwaBarElCache)return pwaBarElCache;
  let el=document.createElement('div');
  el.id='ppInstallBar';el.className='install-bar';el.hidden=true;
  document.body.appendChild(el);
  pwaBarElCache=el;
  return el;
}catch(e){return null}}
function pwaShowBar(ios){
  let el=pwaBar();if(!el)return;
  try{
    el.innerHTML=ios
      ?'<div class="install-copy"><b>Install PAIRED</b><span>Keep the Board in your pocket — tap <b>Share</b>, then <b>Add to Home Screen</b>.</span></div><button type="button" class="small-btn install-ok">GOT IT</button><button type="button" class="install-x" aria-label="Dismiss install tip">✕</button>'
      :'<div class="install-copy"><b>Install PAIRED</b><span>Keep the Board in your pocket — your marketplace, one tap from your home screen.</span></div><button type="button" class="primary install-go">INSTALL</button><button type="button" class="install-x" aria-label="Dismiss install tip">✕</button>';
    el.hidden=false;
    let x=el.querySelector('.install-x');if(x&&x.addEventListener)x.addEventListener('click',pwaDismissBar);
    let goBtn=el.querySelector('.install-go');if(goBtn&&goBtn.addEventListener)goBtn.addEventListener('click',pwaInstallNow);
    let ok=el.querySelector('.install-ok');if(ok&&ok.addEventListener)ok.addEventListener('click',pwaDismissBar);
  }catch(e){}
}
function pwaHideBar(){try{if(pwaBarElCache)pwaBarElCache.hidden=true;else{let el=document.getElementById('ppInstallBar');if(el)el.hidden=true}}catch(e){}}
function pwaDismissBar(){try{set(STORE.install,Date.now())}catch(e){} pwaHideBar()}
function pwaInstallNow(){
  let p=pwaPrompt;if(!p)return;
  try{p.prompt();if(p.userChoice&&typeof p.userChoice.then==='function')p.userChoice.then(function(){pwaPrompt=null;pwaHideBar()})}catch(e){pwaHideBar()}
}
function pwaMaybeShowBar(){
  if(pwaStandalone())return;          // already installed — never coach
  if(pwaDismissedRecently())return;   // dismissed — quiet for 30 days, no nag loops
  if(!pwaEngagedNow())return;         // v57: not engaged yet — never a first-screen ambush
  if(pwaPrompt){pwaShowBar(false);return}
  if(pwaIsIOS())pwaShowBar(true);     // iOS Safari fires no prompt — coach the Share path
}
function pwaInit(){
  try{window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();pwaPrompt=e;pwaMaybeShowBar()})}catch(e){}
  try{window.addEventListener('appinstalled',function(){pwaPrompt=null;pwaHideBar()})}catch(e){}
  pwaRegisterSW();
  pwaT0=Date.now();
  let pwaT=setTimeout(function(){try{pwaMaybeShowBar()}catch(e){}},20000); // v57: the 20-second engagement path
  if(pwaT&&pwaT.unref)pwaT.unref();
  pwaMaybeShowBar(); // covers iOS, where the prompt event never fires
}
try{pwaInit()}catch(e){}
try{PairedAuth.boot()}catch(e){}
try{askInit()}catch(e){}
