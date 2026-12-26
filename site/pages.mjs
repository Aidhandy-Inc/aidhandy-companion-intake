const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSerohAoLwb57SUB79ycG0EbS4UUCNJir9_AtAXQHS7CXsSkog/viewform';
const LIST = 'mailto:support@aidhandy.com?subject=Traveler%20launch%20list&body=Please%20let%20me%20know%20when%20AidHandy%20opens%20for%20travelers.%0A%0AThe%20airports%20I%20fly%20from%3A%20';
const LISTA = 'mailto:support@aidhandy.com?subject=Lista%20de%20viajeros&body=Av%C3%ADsenme%20cuando%20AidHandy%20abra%20para%20viajeros.%0A%0ALos%20aeropuertos%20que%20uso%3A%20';
const elderly = '<img src="/assets/elderly.webp" width="1024" height="1024" alt="A companion lifts a suitcase off the baggage belt for an older couple">';
const family = '<img src="/assets/family.webp" width="1024" height="1024" alt="A companion walks through the terminal with a mother and her two children">';
const familyEs = family.replace(/alt="[^"]*"/, 'alt="Una acompañante camina por la terminal con una madre y sus dos hijos"');
const qa = a => a.map(([q, r]) => `<details><summary>${q}</summary><p>${r}</p></details>`).join('\n');
const form = (title, note, open, frame) => `<div class="form" id="FORMID"><div><h2>${title}</h2><p>${note}</p></div>
<iframe src="${FORM}?embedded=true" title="${frame}" loading="lazy"></iframe>
<div><a href="${FORM}" target="_blank" rel="noopener noreferrer">${open}</a></div></div>`;

const travelerQs = [
  ['What does a companion do?', 'A companion helps you find the gate, keep track of gate changes, board and settle into your seat, and keeps you company during the trip. They are a passenger on the same flight as you.'],
  ['Is this medical care?', 'No. All AidHandy support is non-medical. Companions don’t provide medical care or hands-on personal care.'],
  ['Can a companion push my wheelchair?', 'Please request wheelchair help from your airline when you book. U.S. airlines have to provide it at no charge. A companion can be with you alongside that service.'],
  ['How much will it cost?', 'Prices will be shown before you confirm a booking. We’ll share more before launch.'],
  ['When can I book?', 'We plan to launch in Spring 2027, starting at major U.S. airports.'],
];
const companionQs = [
  ['How do companions get paid?', 'Companions are paid for each trip they accept and complete. Rates are being finalized and will be shared during onboarding. You may also be able to earn more by offering optional extras, such as an airport escort or help at arrival and baggage claim.'],
  ['What are the requirements?', 'You must be 18 or older, complete identity verification and a background check, and be comfortable using a smartphone app. Most of all, we look for people who are kind, patient and reliable. No travel industry experience is required.'],
  ['Do I need to book extra flights?', 'No. You’re matched with travelers on flights you’ve already booked, for work or personal travel. You only accept the trips that fit your plans, and there are no shifts.'],
  ['Which airports will AidHandy cover?', 'We’ll start with major U.S. airports, and we’re recruiting across the country. In the application form, tell us which major airports you fly from most.'],
  ['Do I need medical training?', 'No. Companions provide friendly, non-medical travel support only.'],
  ['Is this a job or contract work?', 'Companions work with AidHandy as independent contractors, so you decide which trips to take.'],
  ['Does it cost anything to apply?', 'No. Applying is free and there is no commitment. It takes about 2 minutes.'],
  ['What happens after I apply?', 'We review your application, complete identity verification and a background check, and walk you through onboarding. We’ll email you with launch updates and next steps.'],
];
const closing = `<section class="band pale"><div class="in two"><div class="stack"><h2>Flying soon, or flying often?</h2><p class="lead">Travelers can ask to hear from us at launch. Companions can apply today.</p></div><div class="acts" style="margin:0"><a class="btn" href="/companions.html#apply">Apply as a companion</a><a class="btn alt" href="${LIST}">Email us to join the traveler list</a></div></div></section>`;

export const pages = [
{ file: 'index.html', track: true, title: 'AidHandy: a friendly companion on your flight', desc: 'AidHandy matches travelers who would like a little help with verified companions already booked on the same flight. Launching Spring 2027 in the U.S.', body: `
<section class="hero"><div class="in"><div>
<h1>Someone kind, on the same flight as you</h1>
<p class="lead">AidHandy matches travelers who would like a little help with friendly, verified companions already booked on their flight. From the gate to the seat, you’re not on your own.</p>
<div class="acts"><a class="btn" href="/travelers.html">I’d like a companion</a><a class="btn alt" href="/companions.html">I want to be a companion</a></div>
<p class="when">Launching Spring 2027 at major U.S. airports. Companion applications are open now.</p>
</div><div class="win">${elderly}</div></div></section>

<section class="band"><div class="in"><h2>What your companion helps with</h2>
<ol class="path">
<li><h3>Finding the gate</h3><p>They help you get there, and keep an eye out for gate changes.</p></li>
<li><h3>Boarding</h3><p>They stay with you through the line and onto the plane.</p></li>
<li><h3>Settling in</h3><p>Help finding your seat, and friendly company during the trip.</p></li>
<li class="opt"><h3>Arrival, if you want it</h3><p>Optional extras include an airport escort and help at baggage claim.</p></li>
</ol></div></section>

<section class="split"><div class="pale stack"><h2>For travelers</h2><p class="lead">For older adults, first-time flyers and anyone flying alone who would feel better with a calm person beside them.</p><p>You stay independent and in charge of your trip. Your companion supports you and doesn’t take over.</p><div class="acts"><a class="btn alt" href="/travelers.html">How it works for travelers</a></div></div>
<div class="deep stack"><h2>For companions</h2><p class="lead">Already flying for work or family? Help a traveler on your own flight, and get paid for it.</p><p>Accept only the trips that fit your plans. No shifts, and no extra flights to book.</p><div class="acts"><a class="btn" href="/companions.html">See how you can earn</a></div></div></section>

<section class="band"><div class="in two"><div class="win">${family}</div><div class="stack"><h2>Checked before the first trip</h2><p class="lead">Every companion completes identity verification, a background check and onboarding before they help anyone.</p>
<ul class="tick"><li>Identity verification</li><li>Background check</li><li>Onboarding with AidHandy</li></ul><div class="acts"><a class="btn alt" href="/safety.html">Read about safety</a></div></div></div></section>
${closing}` },

{ file: 'travelers.html', track: true, title: 'For travelers: a companion on your flight | AidHandy', desc: 'Get help finding the gate, boarding and settling in from a verified companion who is already booked on your flight. Launching Spring 2027.', body: `
<section class="hero"><div class="in"><div><h1>Fly with a friendly companion</h1><p class="lead">Busy terminals, gate changes and crowded boarding lines are easier with company. Your AidHandy companion is already booked on your flight and is there to help.</p>
<div class="acts"><a class="btn" href="${LIST}">Email us to join the launch list</a></div><p class="when">Bookings open in Spring 2027, starting at major U.S. airports.</p></div><div class="win">${family}</div></div></section>
<section class="band"><div class="in"><h2>How it will work</h2><ol class="path three">
<li><h3>Tell us your flight</h3><p>Share your flight details and the kind of help you’d like.</p></li>
<li><h3>Get matched</h3><p>We match you with a verified companion booked on the same flight. You see the price before you confirm.</p></li>
<li><h3>Travel together</h3><p>Your companion helps you from the gate to your seat, with optional help on arrival.</p></li></ol></div></section>
<section class="band pale"><div class="in two" style="align-items:start"><div class="stack"><h2>What’s included</h2><ul class="tick"><li>Finding the gate and following gate changes</li><li>Getting through boarding</li><li>Settling in on board</li><li>Friendly, respectful company</li><li>Optional: airport escort, arrival and baggage claim help</li></ul></div>
<div class="stack"><h2>What’s not</h2><ul class="tick no"><li>Medical care of any kind</li><li>Hands-on personal care</li><li>Wheelchair service, which your airline has to provide at no charge if you ask</li></ul></div></div></section>
<section class="band"><div class="in faq"><h2 style="margin-top:0">Questions from travelers</h2>${qa(travelerQs)}</div></section>
<section class="band deep"><div class="in two"><div class="stack"><h2>Hear from us when bookings open</h2><p class="lead">Send us a short email with the airports you use, and we’ll write to you at launch.</p></div><div><a class="btn" href="${LIST}">Email us to join the launch list</a></div></div></section>` },

{ file: 'companions.html', track: true, og: 'og-image-us.jpg', title: 'Earn money on flights you already take | AidHandy', desc: 'Help a traveler on your own flight and get paid for it. AidHandy, a proudly U.S.-owned company, is recruiting companions across the U.S. Free to apply.', body: `
<section class="hero"><div class="in" style="align-items:start"><div><h1>Earn money on flights you’re already taking</h1><p class="lead">Help an older adult, a first-time flyer or someone traveling alone find the gate, board and settle in. You were going anyway, and now you get paid for it.</p>
<ul class="tick" style="margin-top:24px"><li>Accept only the trips that fit your plans</li><li>No shifts, and no extra flights to book</li><li>Free to apply, with no commitment</li><li>Recruiting in all 50 states, ahead of our Spring 2027 launch</li><li>Proudly U.S.-owned</li></ul>
<div class="acts"><a class="btn" href="${FORM}" target="_blank" rel="noopener noreferrer">Open the application form</a></div></div>
${form('Apply as a companion', 'Takes about 2 minutes.', 'Open the form in a new tab', 'AidHandy companion application').replace('FORMID', 'apply')}</div></section>
<section class="band"><div class="in"><h2>From application to first trip</h2><ol class="path three"><li><h3>Apply</h3><p>Fill out the short form. It’s free.</p></li><li><h3>Get verified</h3><p>We review your application, complete identity verification and a background check, and walk you through onboarding.</p></li><li><h3>Start helping</h3><p>When a traveler is booked on a flight you’re taking, accept the trip if it suits you, and get paid for it.</p></li></ol></div></section>
<section class="band deep"><div class="in"><h2>Who makes a good companion?</h2><div class="facts"><div><h3>People who fly often</h3><p>Frequent flyers, business travelers, travel nurses, flight attendants and airline staff.</p></div><div><h3>People with patience</h3><p>Kind, calm and reliable matters more than experience. No travel industry background is needed.</p></div><div><h3>People who start early</h3><p>Companions who apply now are reviewed and onboarded first, ready for the first bookings.</p></div></div></div></section>
<section class="band"><div class="in faq"><h2 style="margin-top:0">Questions from companions</h2>${qa(companionQs)}<div class="acts"><a class="btn" href="#apply">Apply as a companion</a></div></div></section>` },

{ file: 'safety.html', title: 'Safety and trust | AidHandy', desc: 'How AidHandy checks companions, keeps support non-medical and protects your phone number.', body: `
<section class="hero"><div class="in"><div><h1>You should know who’s traveling with you</h1><p class="lead">Every companion completes identity verification, a background check and onboarding before their first trip.</p></div><div class="win">${elderly}</div></div></section>
<section class="band"><div class="in"><h2>What we do before a trip</h2><ol class="path three"><li><h3>Verify identity</h3><p>We confirm that companions are who they say they are.</p></li><li><h3>Check background</h3><p>Companions complete a background check through AidHandy’s screening process.</p></li><li><h3>Onboard</h3><p>We walk companions through what the role covers, and what it doesn’t.</p></li></ol></div></section>
<section class="band pale"><div class="in"><h2>What to expect during a trip</h2><div class="facts"><div><h3>Your number can stay private</h3><p>After a booking is confirmed, AidHandy may connect you both through a private number, so you can text without sharing your own.</p></div><div><h3>You stay in control</h3><p>Companions support your trip and respect your independence. They don’t take over.</p></div><div><h3>Non-medical support only</h3><p>Companions don’t provide medical care or hands-on personal care.</p></div></div></div></section>
<section class="band deep"><div class="in two"><div class="stack"><h2>In an emergency, call 911</h2><p class="lead">At the airport or on board, contact airport or airline staff. AidHandy messages are not monitored for emergencies.</p></div><p>For a concern that isn’t urgent, email <a href="mailto:support@aidhandy.com">support@aidhandy.com</a>. No screening can remove every risk, and our <a href="/terms.html">terms of service</a> explain its limits.</p></div></section>` },

{ file: 'faq.html', title: 'Questions and answers | AidHandy', desc: 'Answers for travelers and companions about how AidHandy works, cost, pay, requirements and launch.', body: `
<div class="in page faq"><h1>Questions and answers</h1><h2>For travelers</h2>${qa(travelerQs)}<h2>For companions</h2>${qa(companionQs)}<p style="margin-top:36px">Didn’t find your answer? Email <a href="mailto:support@aidhandy.com">support@aidhandy.com</a>.</p></div>` },

{ file: 'about.html', title: 'About AidHandy', desc: 'AidHandy is a U.S. travel platform that matches travelers with friendly, verified companions on the same flight.', body: `
<section class="hero"><div class="in"><div><h1>Nobody should have to face flying alone</h1><p class="lead">AidHandy is a proudly U.S.-owned travel platform that matches travelers who would like a little help with friendly, verified companions already booked on the same flight.</p></div><div class="win">${family}</div></div></section>
<section class="band"><div class="in two" style="align-items:start"><h2>Why we exist</h2><div class="stack"><p class="lead">Busy terminals, gate changes and crowded boarding lines can be overwhelming, especially for older adults, first-time flyers and people traveling alone. Many of them don’t need medical help. They need a calm, friendly person beside them.</p><p>At the same time, thousands of people fly every week for work or family. AidHandy connects the two: a traveler gets reassurance, and a companion earns on a flight they were already taking.</p></div></div></section>
<section class="band pale"><div class="in"><h2>What guides us</h2><div class="facts"><div><h3>Dignity</h3><p>Travelers stay independent and in control of their journey. Companions support, they don’t take over.</p></div><div><h3>Trust</h3><p>Every companion completes identity verification, a background check and onboarding before their first trip.</p></div><div><h3>Privacy</h3><p>No medical services or sensitive health data are involved in what we do.</p></div></div></div></section>
<section class="band deep"><div class="in two"><div class="stack"><h2>Launching Spring 2027</h2><p class="lead">We’re recruiting companions nationwide now, so travelers can be matched on as many routes as possible when we open at major U.S. airports.</p></div><div><a class="btn" href="/companions.html#apply">Apply as a companion</a></div></div></section>` },

{ file: 'contact.html', title: 'Contact AidHandy', desc: 'Get in touch with AidHandy for traveler support, companion questions, partnerships and privacy requests.', body: `
<section class="pagehead"><div class="in page stack"><h1>Contact us</h1><p class="lead">We aim to answer within 1 business day. This page is not for emergencies. In an emergency, call 911.</p></div></section>
<section class="band"><div class="in contact"><div><h3>Travelers and companions</h3><p><a href="mailto:support@aidhandy.com">support@aidhandy.com</a></p><p>Questions about applying, launch or your account. Urgent flight changes get priority.</p></div><div><h3>Press and partnerships</h3><p><a href="mailto:partnerships@aidhandy.com">partnerships@aidhandy.com</a></p><p>Media inquiries, airport partners and integrations.</p></div><div><h3>Privacy</h3><p><a href="mailto:privacy@aidhandy.com">privacy@aidhandy.com</a></p><p>For data requests, include your name, contact details and whether you want access, deletion or a correction.</p></div></div>
<div class="in" style="margin-top:48px"><p>AidHandy Inc., United States. Operating domestically at launch.</p></div></section>` },

{ file: 'thankyou.html', noindex: true, title: 'Thank you | AidHandy', desc: 'Thanks for joining AidHandy.', body: `
<section class="hero"><div class="in" style="grid-template-columns:1fr"><div><h1>Thanks for joining AidHandy</h1><p class="lead">We’ve received your information. We’ll email you with launch updates and next steps.</p><div class="acts"><a class="btn" href="/">Back to the home page</a></div></div></div></section>` },

{ file: 'es.html', lang: 'es', track: true, title: 'AidHandy: compañía amable en tu vuelo', desc: 'AidHandy conecta a viajeros que quieren un poco de ayuda con acompañantes verificados que ya tienen reservado el mismo vuelo. Lanzamiento en primavera de 2027.', body: `
<section class="hero"><div class="in"><div><h1>Alguien amable, en tu mismo vuelo</h1><p class="lead">AidHandy conecta a viajeros que quieren un poco de ayuda con acompañantes amables y verificados que ya tienen reservado el mismo vuelo.</p><div class="acts"><a class="btn" href="#postulate">Quiero ser acompañante</a><a class="btn alt" href="#viajeros">Quiero viajar acompañado</a></div><p class="when">Lanzamiento en primavera de 2027 en los principales aeropuertos de EE. UU.</p></div><div class="win">${familyEs}</div></div></section>
<section class="band" id="viajeros"><div class="in"><h2>Para viajeros</h2><p class="lead" style="margin-top:14px">Para personas mayores, quienes vuelan por primera vez y quienes viajan solos.</p><ol class="path"><li><h3>Encontrar la puerta</h3><p>Te ayuda a llegar y está atento a los cambios de puerta.</p></li><li><h3>Abordar</h3><p>Te acompaña en la fila y hasta el avión.</p></li><li><h3>Acomodarte</h3><p>Ayuda para encontrar tu asiento y buena compañía.</p></li><li class="opt"><h3>Llegada, si la quieres</h3><p>Servicios opcionales en el aeropuerto y en la recogida de equipaje.</p></li></ol>
<p style="margin-top:32px">El apoyo no es médico. Todos los acompañantes completan la verificación de identidad y de antecedentes antes de su primer viaje.</p><div class="acts"><a class="btn alt" href="${LISTA}">Escríbenos para recibir noticias del lanzamiento</a></div></div></section>
<section class="band pale" id="acompanantes"><div class="in two" style="align-items:start"><div class="stack"><h2>Para acompañantes</h2><p class="lead">Gana dinero en vuelos que ya ibas a tomar, ayudando a un viajero desde la puerta hasta su asiento.</p><ul class="tick"><li>Acepta solo los viajes que se ajusten a tus planes</li><li>Sin turnos y sin comprar vuelos adicionales</li><li>Postularte es gratis y sin compromiso</li><li>Reclutamos en todo EE. UU.</li><li>Empresa estadounidense</li></ul></div>
${form('Postúlate como acompañante', 'Toma unos 2 minutos. El formulario está en inglés.', 'Abrir el formulario en una pestaña nueva', 'Solicitud de acompañante de AidHandy').replace('FORMID', 'postulate')}</div></section>
<section class="band" id="preguntas"><div class="in faq"><h2 style="margin-top:0">Preguntas frecuentes</h2>${qa([
  ['¿Cómo se les paga a los acompañantes?', 'Los acompañantes reciben pago por cada viaje que aceptan y completan. Las tarifas se están definiendo y se compartirán durante la incorporación.'],
  ['¿Cuáles son los requisitos?', 'Debes tener 18 años o más, completar la verificación de identidad y de antecedentes, y sentirte cómodo usando una aplicación en tu teléfono. Buscamos personas amables, pacientes y confiables. No se requiere experiencia en la industria de viajes.'],
  ['¿Cuándo empieza AidHandy?', 'Planeamos lanzar en la primavera de 2027, empezando en los principales aeropuertos de EE. UU.'],
  ['¿Qué aeropuertos cubrirá AidHandy?', 'Empezaremos por los principales aeropuertos de EE. UU. En el formulario, indícanos desde qué aeropuertos vuelas con más frecuencia.'],
  ['¿Necesito formación médica?', 'No. Los acompañantes solo brindan apoyo amable y no médico. No brindan atención médica ni cuidado personal directo.'],
  ['¿Es un empleo o un contrato?', 'Los acompañantes trabajan con AidHandy como contratistas independientes, así que tú decides qué viajes tomar.'],
  ['¿Qué pasa después de postularme?', 'Revisamos tu solicitud, verificamos tu identidad y tus antecedentes, y te guiamos en la incorporación. Te enviaremos correos con noticias del lanzamiento y los próximos pasos.'],
])}</div></section>` },

{ file: 'privacy-policy.html', legal: true, title: 'Privacy Policy | AidHandy', desc: 'How AidHandy collects, uses, and protects your data. SMS consent, data rights, and compliance.' },
{ file: 'terms.html', legal: true, title: 'Terms of Service | AidHandy', desc: 'AidHandy Terms of Service governing your use of the marketplace.' },
{ file: 'cookie-policy.html', legal: true, title: 'Cookie Policy | AidHandy', desc: 'AidHandy Cookie Policy describing how we use cookies and how users can manage them.' },
{ file: 'messaging-terms.html', legal: true, title: 'Messaging Terms &amp; Conditions | AidHandy', desc: 'AidHandy SMS Messaging Terms: what we text, how to opt in and out, message frequency, rates, help and privacy.' },
{ file: 'data-deletion.html', legal: true, title: 'Delete your AidHandy account | AidHandy', desc: 'How to delete your AidHandy account and personal information.' },
];
