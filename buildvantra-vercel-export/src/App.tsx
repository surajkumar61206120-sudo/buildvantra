import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ClipboardList,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Package,
  Phone,
  Truck,
  X,
} from 'lucide-react';
import buildvantraLogo from './assets/buildvantra-logo-trimmed.png';
import heroPhoto from './assets/buildvantra-site-hero.jpg';
import materialsPhoto from './assets/buildvantra-materials.jpg';

type Material = 'Cement' | 'TMT Steel' | 'Bricks' | 'Sand' | 'Pipes' | 'Waterproofing' | 'Other';
type Stage = 'Planning' | 'Foundation' | 'Structure' | 'Brickwork' | 'Finishing' | 'Renovation';

const materials: Material[] = ['Cement', 'TMT Steel', 'Bricks', 'Sand', 'Pipes', 'Waterproofing', 'Other'];
const stages: Stage[] = ['Planning', 'Foundation', 'Structure', 'Brickwork', 'Finishing', 'Renovation'];
// Replace this value with the business WhatsApp number before deployment.
// WhatsApp click-to-chat URLs use the international number without the leading +.
const WHATSAPP_NUMBER = '919990436126';
const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello BUILDVANTRA Enterprises, I would like to share a construction material requirement.')}`;

function scrollToQuote() {
  document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className={`flex items-center gap-2.5 ${light ? 'text-[#fbf8f1]' : 'text-[#0e1a2d]'}`} data-testid="link-wordmark">
      <img src={buildvantraLogo} alt="BUILDVANTRA Enterprises logo" className="h-10 w-[31px] object-contain" />
      <span className="leading-[.88]">
        <span className="block font-display text-[17px] font-bold tracking-[.04em]">BUILDVANTRA</span>
        <span className={`mt-1 block text-[8px] font-bold tracking-[.28em] ${light ? 'text-[#d6a622]' : 'text-[#947529]'}`}>ENTERPRISES</span>
      </span>
    </a>
  );
}

function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <p className={`flex items-center gap-2 text-[10px] font-bold tracking-[.17em] ${light ? 'text-[#d6a622]' : 'text-[#90742a]'}`}>
      <span className="h-1.5 w-1.5 bg-current" /> {children}
    </p>
  );
}

function QuoteForm({ submitted, setSubmitted }: { submitted: boolean; setSubmitted: (value: boolean) => void }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    location: '',
    materials: [] as Material[],
    stage: '' as Stage | '',
    message: '',
  });
  const [formError, setFormError] = useState('');

  const update = <K extends keyof typeof form>(key: K, value: typeof form[K]) => setForm((current) => ({ ...current, [key]: value }));
  const toggleMaterial = (material: Material) => {
    setForm((current) => ({
      ...current,
      materials: current.materials.includes(material)
        ? current.materials.filter((item) => item !== material)
        : [...current.materials, material],
    }));
    setFormError('');
  };
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (form.materials.length === 0) {
      setFormError('Please select at least one material.');
      return;
    }

    const whatsappMessage = [
      'New Website Enquiry',
      '',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Project Location: ${form.location}`,
      `Materials Needed: ${form.materials.join(', ')}`,
      `Project Stage: ${form.stage}`,
      `Requirement / Message: ${form.message}`,
    ].join('\n');

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex min-h-[480px] flex-col justify-center" data-testid="status-quote-success">
        <span className="flex h-12 w-12 items-center justify-center bg-[#0e1a2d] text-[#d6a622]"><Check size={24} /></span>
        <h3 className="mt-7 max-w-md font-display text-4xl leading-[.95] text-[#0e1a2d]">Thank you. Your requirement has been received. Our team will contact you shortly.</h3>
        <button onClick={() => setSubmitted(false)} className="mt-7 inline-flex w-fit items-center gap-2 border-b border-[#0e1a2d] pb-1 text-[10px] font-bold tracking-[.12em]" data-testid="button-submit-another">SUBMIT ANOTHER REQUIREMENT <ArrowRight size={14} /></button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" data-testid="form-material-quote">
      <div className="flex items-start justify-between border-b border-[#ddd4c4] pb-4">
        <div>
          <p className="font-display text-3xl leading-none text-[#0e1a2d]">Tell us what you need</p>
          <p className="mt-2 text-xs text-[#62665f]">We will call to understand the requirement.</p>
        </div>
        <span className="font-mono-bv pt-1 text-[9px] text-[#947529]">QUOTE / 01</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-[10px] font-bold tracking-[.08em] text-[#303b43]">FULL NAME
          <input required value={form.name} onChange={(event) => update('name', event.target.value)} className="form-input mt-2" placeholder="Your name" data-testid="input-full-name" />
        </label>
        <label className="block text-[10px] font-bold tracking-[.08em] text-[#303b43]">PHONE NUMBER
          <input required type="tel" value={form.phone} onChange={(event) => update('phone', event.target.value)} className="form-input mt-2" placeholder="+91" data-testid="input-phone-number" />
        </label>
      </div>
      <label className="block text-[10px] font-bold tracking-[.08em] text-[#303b43]">PROJECT LOCATION
        <input required value={form.location} onChange={(event) => update('location', event.target.value)} className="form-input mt-2" placeholder="Area, Gurgaon or NCR" data-testid="input-project-location" />
      </label>
      <fieldset>
        <legend className="text-[10px] font-bold tracking-[.08em] text-[#303b43]">WHAT DO YOU NEED?</legend>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {materials.map((material) => (
            <label key={material} className="material-choice flex cursor-pointer items-center gap-2 border border-[#d3caba] bg-[#f6f1e7] px-2.5 py-2.5 text-[11px]">
              <input type="checkbox" checked={form.materials.includes(material)} onChange={() => toggleMaterial(material)} className="sr-only" data-testid={`input-material-${material.toLowerCase().replaceAll(' ', '-')}`} />
              <span className="choice-mark flex h-3.5 w-3.5 shrink-0 items-center justify-center border border-[#aaa594] text-transparent"><Check size={10} strokeWidth={3} /></span>
              {material}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="text-[10px] font-bold tracking-[.08em] text-[#303b43]">PROJECT STAGE</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {stages.map((stage) => (
            <label key={stage} className="stage-choice flex cursor-pointer items-center gap-2 border border-[#d3caba] bg-[#f6f1e7] px-2.5 py-2 text-[11px]">
              <input required={!form.stage} type="radio" name="stage" value={stage} checked={form.stage === stage} onChange={() => update('stage', stage)} className="sr-only" data-testid={`input-stage-${stage.toLowerCase()}`} />
              <span className="choice-mark h-3 w-3 rounded-full border border-[#aaa594]" />{stage}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block text-[10px] font-bold tracking-[.08em] text-[#303b43]">REQUIREMENT / MESSAGE
        <textarea required value={form.message} onChange={(event) => update('message', event.target.value)} className="form-input mt-2 min-h-[84px] resize-y" placeholder="Quantities, timeline, or anything else we should know." data-testid="input-requirement-message" />
      </label>
      {formError && <p className="text-xs text-[#9a3e2b]" role="alert" data-testid="status-form-error">{formError}</p>}
      <button type="submit" className="flex w-full items-center justify-center gap-3 bg-[#0e1a2d] px-5 py-4 text-[11px] font-bold tracking-[.13em] text-[#fbf8f1] transition-colors hover:bg-[#1b2a44]" data-testid="button-submit-quote">GET MY MATERIAL QUOTE <ArrowRight size={15} /></button>
      <p className="text-center text-[10px] text-[#77786f]">Your details are shared with BUILDVANTRA Enterprises for a follow-up.</p>
    </form>
  );
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <div className="site-shell bg-[#f6f1e7] text-[#0e1a2d]" id="top">
      <header className={`nav-wrap fixed left-0 top-0 z-40 w-full ${scrolled ? 'scrolled' : ''}`}>
        <div className="container-bv flex h-[72px] items-center justify-between">
          <Wordmark light />
          <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
            <a href="#materials" className="text-[10px] font-bold tracking-[.12em] text-white/70 hover:text-white" data-testid="link-materials">MATERIALS</a>
            <a href="#process" className="text-[10px] font-bold tracking-[.12em] text-white/70 hover:text-white" data-testid="link-process">HOW IT WORKS</a>
            <a href="#contact" className="text-[10px] font-bold tracking-[.12em] text-white/70 hover:text-white" data-testid="link-contact">CONTACT</a>
            <button onClick={scrollToQuote} className="flex items-center gap-2 bg-[#d6a622] px-4 py-3 text-[10px] font-bold tracking-[.1em] text-[#0e1a2d]" data-testid="button-nav-quote">GET A MATERIAL QUOTE <ArrowRight size={14} /></button>
          </nav>
          <button className="text-white md:hidden" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMobileOpen(!mobileOpen)} data-testid="button-mobile-menu">{mobileOpen ? <X size={23} /> : <Menu size={23} />}</button>
        </div>
        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#0e1a2d] px-5 py-5 md:hidden">
            <nav className="container-bv flex flex-col gap-5" aria-label="Mobile navigation">
              <a href="#materials" onClick={closeMobile} className="text-xs font-bold tracking-[.13em] text-white/80" data-testid="link-mobile-materials">MATERIALS</a>
              <a href="#process" onClick={closeMobile} className="text-xs font-bold tracking-[.13em] text-white/80" data-testid="link-mobile-process">HOW IT WORKS</a>
              <a href="#contact" onClick={closeMobile} className="text-xs font-bold tracking-[.13em] text-white/80" data-testid="link-mobile-contact">CONTACT</a>
              <button onClick={() => { closeMobile(); scrollToQuote(); }} className="flex items-center justify-center gap-2 bg-[#d6a622] px-4 py-3 text-xs font-bold tracking-[.1em] text-[#0e1a2d]" data-testid="button-mobile-quote">GET A MATERIAL QUOTE <ArrowRight size={14} /></button>
            </nav>
          </div>
        )}
      </header>

      <main>
        <section className="relative min-h-[100dvh] overflow-hidden bg-[#0e1a2d] pt-[72px] text-[#fbf8f1]">
          <div className="hero-photo absolute inset-0 opacity-90" style={{ backgroundImage: `linear-gradient(90deg, rgba(14,26,45,.96) 0%, rgba(14,26,45,.82) 38%, rgba(14,26,45,.27) 100%), url(${heroPhoto})` }} aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e1a2d] via-transparent to-transparent opacity-80" aria-hidden="true" />
          <div className="container-bv relative z-10 grid min-h-[calc(100dvh-72px)] items-center gap-12 py-14 lg:grid-cols-[1fr_420px] lg:gap-24 lg:py-20">
            <div className="max-w-[650px]">
              <div className="fade-up"><Eyebrow light>CONSTRUCTION MATERIAL SUPPLY · GURGAON &amp; NCR</Eyebrow></div>
              <h1 className="fade-up fade-up-1 mt-6 max-w-2xl font-display text-[clamp(3.8rem,9vw,7.7rem)] font-semibold uppercase leading-[.82] tracking-[-.02em] text-balance">Everything your site needs.<br /><span className="text-[#d6a622]">One contact.</span></h1>
              <p className="fade-up fade-up-2 mt-7 max-w-[490px] text-[15px] leading-7 text-white/75 md:text-lg">BUILDVANTRA helps homeowners, contractors, and builders source essential construction materials and coordinate the next delivery from one practical point of contact.</p>
              <div className="fade-up fade-up-3 mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <button onClick={scrollToQuote} className="flex items-center gap-3 bg-[#d6a622] px-5 py-4 text-[11px] font-bold tracking-[.12em] text-[#0e1a2d] hover:bg-[#e2b838]" data-testid="button-hero-quote">GET A MATERIAL QUOTE <ArrowRight size={16} /></button>
                <a href={whatsappHref} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[11px] font-bold tracking-[.1em] text-white/85 hover:text-[#d6a622]" data-testid="link-hero-whatsapp"><MessageCircle size={16} /> WHATSAPP YOUR REQUIREMENT</a>
              </div>
              <div className="mt-12 flex items-center gap-3 text-xs text-white/55"><MapPin size={15} className="text-[#d6a622]" /> Based in DLF Phase-3, Gurgaon · Serving NCR</div>
            </div>
            <div id="quote" className="scroll-mt-24 bg-[#fbf8f1] p-5 text-[#0e1a2d] shadow-[0_20px_55px_rgba(4,12,25,.25)] sm:p-7">
              <QuoteForm submitted={submitted} setSubmitted={setSubmitted} />
            </div>
          </div>
        </section>

        <section id="materials" className="bg-[#fbf8f1] py-20 md:py-28">
          <div className="container-bv">
            <div className="grid gap-10 border-b border-[#d5ccbc] pb-12 md:grid-cols-[.85fr_1.15fr] md:items-end md:gap-20">
              <div><Eyebrow>THE ESSENTIALS, IN ONE PLACE</Eyebrow><h2 className="mt-5 max-w-xl font-display text-5xl uppercase leading-[.88] tracking-[-.015em] md:text-7xl">Materials that keep a build moving.</h2></div>
              <p className="max-w-lg text-base leading-7 text-[#555d61]">Tell us what your project needs, whether it is one material for tomorrow or a broader requirement for the next stage. We work around your site, not a fixed catalogue.</p>
            </div>
            <div className="grid gap-0 border-b border-[#d5ccbc] md:grid-cols-2 lg:grid-cols-3">
              {[
                ['01', 'Cement', 'For foundations, slabs, masonry and everyday site work.'],
                ['02', 'TMT Steel', 'Reinforcement steel for the structure taking shape.'],
                ['03', 'Bricks', 'Reliable masonry essentials for walls and partitions.'],
                ['04', 'Sand', 'Construction sand for concrete, plaster and masonry.'],
                ['05', 'Pipes', 'Plumbing and site pipe requirements, as specified.'],
                ['06', 'Waterproofing', 'Products for roofs, wet areas and exposed surfaces.'],
              ].map(([number, title, copy]) => (
                <div key={title} className="group border-b border-[#d5ccbc] py-7 md:border-r md:px-8 md:py-9 md:nth-[3n+1]:pl-0 md:nth-[3n]:border-r-0">
                  <div className="flex items-start justify-between"><span className="font-mono-bv text-[10px] text-[#a17e21]">{number}</span><Package size={19} strokeWidth={1.4} className="text-[#a17e21] transition-transform group-hover:translate-x-1" /></div>
                  <h3 className="mt-8 font-display text-4xl uppercase leading-none">{title}</h3>
                  <p className="mt-3 max-w-[230px] text-sm leading-6 text-[#687075]">{copy}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 grid items-center gap-8 md:grid-cols-[1.15fr_.85fr] md:gap-16">
              <div className="material-photo min-h-[260px] bg-[#273344]" style={{ backgroundImage: `linear-gradient(0deg, rgba(14,26,45,.28), rgba(14,26,45,.03)), url(${materialsPhoto})` }} role="img" aria-label="Construction materials arranged at a building site" />
              <div><p className="max-w-md font-display text-3xl uppercase leading-[.95] md:text-4xl">One requirement. A clearer next step.</p><p className="mt-5 max-w-md text-sm leading-6 text-[#687075]">Have quantities, preferred brands, or a delivery window in mind? Include them in the quote form and we will start there.</p><button onClick={scrollToQuote} className="mt-7 flex items-center gap-2 border-b border-[#0e1a2d] pb-1 text-[10px] font-bold tracking-[.12em]" data-testid="button-materials-quote">SHARE YOUR REQUIREMENT <ArrowRight size={14} /></button></div>
            </div>
          </div>
        </section>

        <section id="process" className="bg-[#e9e1d1] py-20 md:py-28">
          <div className="container-bv">
            <div className="grid gap-8 md:grid-cols-[.7fr_1.3fr] md:items-end md:gap-20"><div><Eyebrow>HOW IT WORKS</Eyebrow><h2 className="mt-5 max-w-md font-display text-5xl uppercase leading-[.87] md:text-7xl">A straightforward way to source.</h2></div><p className="max-w-md text-base leading-7 text-[#555d61]">No complicated process. Share the requirement, discuss what is needed, and coordinate the next step with a single team.</p></div>
            <div className="mt-14 grid border-t border-[#cfc4b1] md:grid-cols-3">
              {[
                { icon: ClipboardList, title: 'Share the list', copy: 'Tell us the material, quantity, project stage, and site location.' },
                { icon: Package, title: 'Discuss the requirement', copy: 'We help clarify the request and the practical next step for your site.' },
                { icon: Truck, title: 'Coordinate delivery', copy: 'Keep the sourcing and delivery conversation connected as work moves ahead.' },
              ].map(({ icon: Icon, title, copy }, index) => (
                <div key={title} className="border-b border-[#cfc4b1] py-8 md:border-r md:px-8 md:py-10 md:first:pl-0 md:last:border-r-0">
                  <div className="flex items-center justify-between"><span className="font-mono-bv text-[10px] text-[#a17e21]">0{index + 1}</span><Icon size={21} strokeWidth={1.3} className="text-[#a17e21]" /></div>
                  <h3 className="mt-10 font-display text-3xl uppercase leading-none">{title}</h3><p className="mt-4 max-w-[240px] text-sm leading-6 text-[#687075]">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#fbf8f1] py-20 md:py-28">
          <div className="container-bv grid items-start gap-12 md:grid-cols-[.72fr_1.28fr] md:gap-20">
            <div><Eyebrow>MONTHLY MATERIAL &amp; EXPENSE VIEW</Eyebrow><h2 className="mt-5 max-w-md font-display text-5xl uppercase leading-[.87] md:text-6xl">A simple view of the month.</h2><p className="mt-6 max-w-sm text-sm leading-6 text-[#687075]">For ongoing requirements, a simple monthly view can make material requests and expenses easier to review. This is a sample only, not customer data.</p></div>
            <div className="border border-[#cfc4b1] bg-[#f6f1e7] p-5 sm:p-7" data-testid="card-sample-report">
              <div className="flex flex-col gap-2 border-b border-[#d5ccbc] pb-5 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-[10px] font-bold tracking-[.12em] text-[#a17e21]">SAMPLE REPORT</p><h3 className="mt-2 font-display text-3xl uppercase">September material view</h3></div><span className="text-[10px] text-[#77786f]">ILLUSTRATION ONLY</span></div>
              <div className="mt-6 grid gap-8 sm:grid-cols-[.8fr_1.2fr]">
                <div><p className="text-[10px] font-bold tracking-[.08em] text-[#687075]">SAMPLE MATERIAL EXPENSE</p><p className="mt-2 font-display text-4xl">₹ 2,84,600</p><div className="mt-6 flex h-20 items-end gap-1.5 border-b border-l border-[#cfc4b1] pl-2">{[35, 58, 43, 67, 51, 78].map((height, index) => <span key={index} className="w-full bg-[#d6a622]" style={{ height: `${height}%`, opacity: index === 5 ? 1 : .55 }} />)}</div><div className="mt-1 flex justify-between pl-2 text-[9px] text-[#8c897f]"><span>W1</span><span>W2</span><span>W3</span><span>W4</span></div></div>
                <div className="border-t border-[#d5ccbc] pt-4 sm:border-l sm:border-t-0 sm:pl-7 sm:pt-0"><p className="text-[10px] font-bold tracking-[.08em] text-[#687075]">SAMPLE BREAKDOWN</p><div className="mt-5 space-y-4">{[['Cement', '₹ 86,400', '30%'], ['TMT Steel', '₹ 1,12,300', '39%'], ['Bricks + sand', '₹ 52,700', '18%'], ['Other requirements', '₹ 33,200', '13%']].map(([label, value, width]) => <div key={label}><div className="flex justify-between text-xs"><span>{label}</span><span className="font-mono-bv text-[9px] text-[#687075]">{value}</span></div><div className="mt-1.5 h-1 bg-[#dfd6c6]"><div className="h-1 bg-[#0e1a2d]" style={{ width }} /></div></div>)}</div></div>
              </div>
              <p className="mt-6 border-t border-[#d5ccbc] pt-4 text-[10px] text-[#8c897f]">Sample visual for demonstration. Does not represent customer data.</p>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-[#0e1a2d] py-20 text-[#fbf8f1] md:py-24">
          <div className="container-bv">
            <div className="grid gap-12 md:grid-cols-[.95fr_1.05fr] md:items-end md:gap-20"><div><Eyebrow light>GET IN TOUCH</Eyebrow><h2 className="mt-5 max-w-lg font-display text-6xl uppercase leading-[.82] md:text-8xl">Talk to the team.</h2><p className="mt-6 max-w-sm text-sm leading-6 text-white/60">For a material requirement, call us or send the details on WhatsApp. We are based in Gurgaon and serve Gurgaon &amp; NCR.</p></div><div className="grid gap-7 border-t border-white/15 pt-7 sm:grid-cols-2"><a href="tel:+919990436126" className="group" data-testid="link-contact-phone"><span className="flex items-center gap-2 text-[10px] font-bold tracking-[.14em] text-[#d6a622]"><Phone size={14} /> CALL</span><span className="mt-2 block text-lg text-white/85 group-hover:text-[#d6a622]">+91 9990436126</span></a><a href="mailto:buildvantra@gmail.com" className="group" data-testid="link-contact-email"><span className="flex items-center gap-2 text-[10px] font-bold tracking-[.14em] text-[#d6a622]"><Mail size={14} /> EMAIL</span><span className="mt-2 block break-all text-lg text-white/85 group-hover:text-[#d6a622]">buildvantra@gmail.com</span></a><div className="sm:col-span-2"><span className="flex items-center gap-2 text-[10px] font-bold tracking-[.14em] text-[#d6a622]"><MapPin size={14} /> OFFICE</span><p className="mt-2 text-lg leading-7 text-white/85">S-13/13, DLF Phase-3,<br />Gurgaon, Haryana</p></div></div></div>
            <div className="mt-16 flex flex-col gap-7 border-t border-white/15 pt-7 sm:flex-row sm:items-end sm:justify-between"><div><Wordmark light /><p className="mt-5 text-xs text-white/40">Construction materials, sourced around the way your project moves.</p></div><a href={whatsappHref} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[10px] font-bold tracking-[.12em] text-[#d6a622] hover:text-white" data-testid="link-footer-whatsapp"><MessageCircle size={16} /> WHATSAPP YOUR REQUIREMENT <ArrowRight size={14} /></a></div>
            <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-4 text-[9px] font-bold tracking-[.12em] text-white/30 sm:flex-row sm:justify-between"><span>© BUILDVANTRA ENTERPRISES</span><span>GURGAON &amp; NCR</span></div>
          </div>
        </section>
      </main>
      <a href="tel:+919990436126" className="fixed bottom-4 right-4 z-30 flex items-center gap-2 bg-[#d6a622] px-4 py-3 text-[10px] font-bold tracking-[.1em] text-[#0e1a2d] shadow-lg md:hidden" data-testid="link-mobile-call"><Phone size={15} /> CALL BUILDVANTRA</a>
    </div>
  );
}

export default App;