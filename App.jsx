import { useMemo, useState } from "react"
import { ArrowRight, BatteryCharging, Cable, Check, ChevronDown, Instagram, Laptop, MapPin, Menu, MessageCircle, Minus, Phone, Plus, Search, ShieldCheck, ShoppingBag, Star, Sun, Trash2, X, Zap } from "lucide-react"
import { categories, gallery, products } from "./data/products.js"

const WA = "2348143573814"
const wa = (text) => "https://wa.me/" + WA + "?text=" + encodeURIComponent(text)
const generalMsg = "Hello KOLAS ENERGY TECHNOLOGY, I need help choosing a power solution. Please assist me."
const pages = [
  { id: "home", label: "Home" },
  { id: "shop", label: "Shop" },
  { id: "about", label: "About & Gallery" },
  { id: "contact", label: "Contact" }
]
const reviews = [
  { name: "John Ikani", text: "Praised Kolas Energy for its power solutions, value for money and customer service." },
  { name: "Kingsley Nnamdi", text: "Praised the laptop power bank for extending his laptop’s working time and powering other devices." },
  { name: "Abdulraheem Nasir", text: "Praised the affordability and fast-charging performance of Kolas power banks." }
]
const faqs = [
  ["What types of power banks do you sell?", "Options change with stock. Chat with us on WhatsApp and tell us the device you want to charge, and we will confirm current options and prices."],
  ["Do you sell laptop power banks?", "Yes, laptop power banks are one of the product interests customers ask us about. Send your laptop model on WhatsApp so compatibility can be checked."],
  ["What is a portable power station?", "It is a rechargeable battery unit with outlets and ports for powering or charging devices during electricity interruptions. Capacity and output differ by model."],
  ["How do I choose the right power station?", "List the devices you want to power and how long you need them to run. Send that list to us and we will help you compare suitable options."],
  ["Can a power station power a television?", "It depends on the television’s power use and the power station’s confirmed output and capacity. Ask us with your TV size and model before buying."],
  ["How can I check product prices?", "Prices are confirmed on WhatsApp or by phone, so you get the current price and availability."],
  ["How do I place an enquiry?", "Tap any WhatsApp button, view a product and enquire, or add products to your enquiry list and send the full list to us."],
  ["Where is KOLAS ENERGY TECHNOLOGY located?", "41 Royce Road, Owerri 460212, Imo State, Nigeria."]
]

function Logo({ go }) {
  return <button onClick={() => go("home")} className="flex items-center gap-3 text-left" aria-label="KOLAS ENERGY TECHNOLOGY home">
    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-electric text-white shadow-soft"><Zap size={24} fill="currentColor" /></span>
    <span className="leading-none"><span className="block text-lg font-black tracking-wide">KOLAS</span><span className="block text-[10px] font-bold tracking-[0.22em] text-electric">ENERGY TECHNOLOGY</span></span>
  </button>
}

function ProductCard({ product, onView, onAdd }) {
  return <article className="overflow-hidden rounded-[1.7rem] bg-white shadow-soft ring-1 ring-slate-100">
    <button onClick={() => onView(product)} className="block w-full text-left">
      <img src={product.image} alt={product.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />
    </button>
    <div className="p-5">
      <p className="text-xs font-bold uppercase tracking-wider text-electric">{product.category} · Sample</p>
      <h3 className="mt-2 text-lg font-extrabold">{product.name}</h3>
      <p className="mt-2 min-h-[3rem] text-sm leading-6 text-slate-600">{product.short}</p>
      <p className="mt-3 font-extrabold text-navy">Price on request</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button onClick={() => onView(product)} className="rounded-full bg-navy px-3 py-3 text-sm font-bold text-white">View Details</button>
        <button onClick={() => onAdd(product)} className="rounded-full bg-slate-100 px-3 py-3 text-sm font-bold text-navy">Add to Enquiry</button>
      </div>
      <a href={wa("Hello KOLAS ENERGY TECHNOLOGY, I’m interested in " + product.name + ". Please provide more information and the current price.")} target="_blank" rel="noreferrer" className="mt-2 flex items-center justify-center gap-2 rounded-full bg-mint px-3 py-3 text-sm font-bold text-white"><MessageCircle size={17} /> WhatsApp Enquiry</a>
    </div>
  </article>
}

export default function App() {
  const [page, setPage] = useState("home")
  const [menu, setMenu] = useState(false)
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All")
  const [sort, setSort] = useState("featured")
  const [selected, setSelected] = useState(null)
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)
  const [form, setForm] = useState({ name: "", phone: "", message: "" })

  const go = (id) => { setPage(id); setMenu(false); window.scrollTo({ top: 0, behavior: "smooth" }) }
  const add = (product) => setCart((items) => {
    const found = items.find((i) => i.id === product.id)
    if (found) return items.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
    return [...items, { ...product, qty: 1 }]
  })
  const changeQty = (id, delta) => setCart((items) => items.map((i) => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i))
  const removeItem = (id) => setCart((items) => items.filter((i) => i.id !== id))
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0)
  const cartMsg = "Hello KOLAS ENERGY TECHNOLOGY, I’m interested in these products:\n" + cart.map((i) => "- " + i.name + " x " + i.qty).join("\n") + "\nPlease provide current prices and availability."

  const visible = useMemo(() => {
    let list = products.filter((p) => (category === "All" || p.category === category) && (p.name + " " + p.category + " " + p.short).toLowerCase().includes(query.toLowerCase()))
    if (sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    if (sort === "za") list = [...list].sort((a, b) => b.name.localeCompare(a.name))
    return list
  }, [query, category, sort])

  const shopCategory = (cat) => { setCategory(cat); go("shop") }

  return <div className="min-h-screen">
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur ring-1 ring-slate-100">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Logo go={go} />
        <nav className="hidden items-center gap-7 font-semibold lg:flex">
          {pages.map((p) => <button key={p.id} onClick={() => go(p.id)} className={page === p.id ? "text-electric" : "text-navy"}>{p.label}</button>)}
        </nav>
        <div className="flex items-center gap-2">
          <button aria-label="Search products" onClick={() => go("shop")} className="grid h-11 w-11 place-items-center rounded-full bg-slate-100"><Search size={20} /></button>
          <button aria-label="Open enquiry list" onClick={() => setCartOpen(true)} className="relative grid h-11 w-11 place-items-center rounded-full bg-slate-100"><ShoppingBag size={20} />{cartCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-mint text-xs font-bold text-white">{cartCount}</span>}</button>
          <button onClick={() => go("shop")} className="hidden rounded-full bg-electric px-5 py-3 font-bold text-white sm:block">Shop Now</button>
          <button aria-label="Open menu" onClick={() => setMenu(!menu)} className="grid h-11 w-11 place-items-center rounded-full bg-navy text-white lg:hidden">{menu ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {menu && <nav className="grid gap-1 px-4 pb-4 lg:hidden">{pages.map((p) => <button key={p.id} onClick={() => go(p.id)} className="rounded-2xl bg-slate-50 px-4 py-3 text-left font-bold">{p.label}</button>)}</nav>}
    </header>

    <main>
      {page === "home" && <>
        <section className="bg-navy text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold"><Star size={16} className="text-yellow-300" fill="currentColor" /> 5.0 Google rating · 10 reviews</p>
              <h1 className="mt-6 text-5xl font-black leading-[1.02] sm:text-6xl">Reliable Power.<br /><span className="text-cyanx">Smarter Living.</span></h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-200">Discover dependable power banks, portable power stations and energy equipment designed to keep your essential devices powered wherever life takes you.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => go("shop")} className="inline-flex items-center gap-2 rounded-full bg-electric px-6 py-4 font-bold">Explore Products <ArrowRight size={18} /></button>
                <a href={wa(generalMsg)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-mint px-6 py-4 font-bold"><MessageCircle size={19} /> Chat With Us</a>
              </div>
              <div className="mt-9 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-3xl bg-white/10 p-4"><p className="text-2xl font-black">5.0/5</p><p className="text-xs text-slate-300">Google rating</p></div>
                <div className="rounded-3xl bg-white/10 p-4"><p className="text-2xl font-black">10</p><p className="text-xs text-slate-300">Google reviews</p></div>
                <div className="rounded-3xl bg-white/10 p-4"><p className="text-2xl font-black">Owerri</p><p className="text-xs text-slate-300">Imo State</p></div>
              </div>
            </div>
            <div className="relative">
              <img src="/gallery/user-laptop-power-bank.png" onError={(e) => { e.currentTarget.src = "/gallery/extra-power-station.webp" }} alt="Portable power equipment from KOLAS ENERGY TECHNOLOGY" className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft" />
              <div className="absolute bottom-4 left-4 right-4 rounded-3xl bg-white p-4 text-navy shadow-soft sm:right-auto">
                <p className="font-black">Not sure what you need?</p>
                <p className="text-sm text-slate-600">Tell us your devices. We’ll help you choose.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <p className="font-bold uppercase tracking-wider text-electric">Shop by category</p>
          <h2 className="mt-2 text-3xl font-black sm:text-4xl">Power for every part of your day</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[[BatteryCharging, "Power Banks"], [Laptop, "Laptop Power Banks"], [Zap, "Portable Power Stations"], [Sun, "Solar Power Equipment"], [Cable, "Accessories"]].map(([Icon, label]) =>
              <button key={label} onClick={() => shopCategory(label)} className="rounded-[1.7rem] bg-white p-6 text-left shadow-soft ring-1 ring-slate-100">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-electric"><Icon size={24} /></span>
                <span className="mt-4 block font-extrabold">{label}</span>
                <span className="mt-1 block text-sm text-slate-500">View options</span>
              </button>)}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><p className="font-bold uppercase tracking-wider text-electric">Featured</p><h2 className="mt-2 text-3xl font-black sm:text-4xl">Start with these options</h2><p className="mt-2 text-slate-600">Sample listings. Confirm current stock and price on WhatsApp.</p></div>
            <button onClick={() => go("shop")} className="rounded-full bg-navy px-5 py-3 font-bold text-white">View Shop</button>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{products.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} onView={setSelected} onAdd={add} />)}</div>
        </section>

        <section className="bg-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
            <img src="/gallery/user-store-panels.png" onError={(e) => { e.currentTarget.src = "/gallery/extra-store.webp" }} alt="Solar panels and power equipment in store" loading="lazy" className="aspect-[4/3] w-full rounded-[2rem] object-cover" />
            <div>
              <p className="font-bold uppercase tracking-wider text-electric">Why choose us</p>
              <h2 className="mt-2 text-3xl font-black sm:text-4xl">Help choosing, not just selling</h2>
              <div className="mt-7 grid gap-4">
                {["Power equipment options for phones, laptops and essential devices", "Customer-focused assistance before you buy", "Easy product enquiries by WhatsApp or phone", "Convenient communication from anywhere", "Guidance to identify a suitable power solution"].map((item) =>
                  <p key={item} className="flex gap-3 rounded-3xl bg-slate-50 p-4 font-semibold"><Check className="shrink-0 text-mint" />{item}</p>)}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <p className="font-bold uppercase tracking-wider text-electric">Customer reviews</p>
          <h2 className="mt-2 text-3xl font-black sm:text-4xl">Rated 5.0/5 from 10 Google reviews</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">{reviews.map((r) =>
            <article key={r.name} className="rounded-[1.7rem] bg-white p-6 shadow-soft ring-1 ring-slate-100">
              <p className="flex gap-1 text-yellow-400">{[1,2,3,4,5].map((s) => <Star key={s} size={18} fill="currentColor" />)}</p>
              <p className="mt-4 leading-7 text-slate-700">{r.text}</p>
              <p className="mt-5 font-extrabold">{r.name}</p><p className="text-sm text-slate-500">Google review summary</p>
            </article>)}</div>
        </section>

        <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
          <h2 className="text-center text-3xl font-black sm:text-4xl">Frequently asked questions</h2>
          <div className="mt-8 grid gap-3">{faqs.map(([q, a], i) =>
            <div key={q} className="overflow-hidden rounded-3xl bg-white ring-1 ring-slate-100">
              <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-extrabold">{q}<ChevronDown className={openFaq === i ? "rotate-180 transition" : "transition"} /></button>
              {openFaq === i && <p className="px-5 pb-5 leading-7 text-slate-600">{a}</p>}
            </div>)}</div>
        </section>
      </>}

      {page === "shop" && <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <p className="font-bold uppercase tracking-wider text-electric">Shop</p>
        <h1 className="mt-2 text-4xl font-black sm:text-5xl">Product catalogue</h1>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600">Sample listings are clearly labelled. Prices and availability are confirmed on WhatsApp, so you never rely on outdated information.</p>
        <div className="mt-8 grid gap-3 rounded-[1.7rem] bg-white p-4 shadow-soft ring-1 ring-slate-100 md:grid-cols-[1fr_220px]">
          <label className="flex items-center gap-3 rounded-full bg-slate-50 px-4 py-3"><Search size={19} className="text-slate-400" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search power banks, laptop, solar..." className="w-full bg-transparent font-semibold outline-none" /></label>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full bg-slate-50 px-4 py-3 font-bold outline-none" aria-label="Sort products">
            <option value="featured">Sort: Featured</option><option value="az">Name: A to Z</option><option value="za">Name: Z to A</option>
          </select>
        </div>
        <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">{categories.map((cat) =>
          <button key={cat} onClick={() => setCategory(cat)} className={"shrink-0 rounded-full px-5 py-3 font-bold " + (category === cat ? "bg-navy text-white" : "bg-white text-navy ring-1 ring-slate-200")}>{cat}</button>)}</div>
        {visible.length === 0
          ? <div className="mt-10 rounded-[1.7rem] bg-white p-10 text-center"><p className="text-xl font-black">No sample product matches that search.</p><a className="mt-4 inline-block rounded-full bg-mint px-5 py-3 font-bold text-white" href={wa(generalMsg)} target="_blank" rel="noreferrer">Ask on WhatsApp</a></div>
          : <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{visible.map((p) => <ProductCard key={p.id} product={p} onView={setSelected} onAdd={add} />)}</div>}
      </section>}

      {page === "about" && <>
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-wider text-electric">About us</p>
            <h1 className="mt-2 text-4xl font-black sm:text-5xl">Dependable power, explained simply</h1>
            <p className="mt-5 leading-8 text-slate-600">When electricity is interrupted, work, study and daily life should not have to stop. KOLAS ENERGY TECHNOLOGY supplies power-related equipment from Owerri, Imo State, including power banks, laptop power banks and portable power solutions.</p>
            <p className="mt-4 leading-8 text-slate-600">Tell us what you need to power and for how long. We will help you identify a suitable option and confirm the current price and availability before you decide.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={wa("Hello KOLAS ENERGY TECHNOLOGY, please recommend a power solution for my devices.")} target="_blank" rel="noreferrer" className="rounded-full bg-mint px-6 py-4 font-bold text-white">Get a Recommendation</a>
              <button onClick={() => go("shop")} className="rounded-full bg-navy px-6 py-4 font-bold text-white">Explore Products</button>
            </div>
          </div>
          <img src="/gallery/user-power-tank.png" onError={(e) => { e.currentTarget.src = "/gallery/extra-store.webp" }} alt="Power equipment and solar panel at KOLAS ENERGY TECHNOLOGY" className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft" />
        </section>
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
          <p className="font-bold uppercase tracking-wider text-electric">Gallery</p>
          <h2 className="mt-2 text-3xl font-black sm:text-4xl">Inside KOLAS ENERGY TECHNOLOGY</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{gallery.map((item) =>
            <figure key={item.label} className="overflow-hidden rounded-[1.7rem] bg-white shadow-soft ring-1 ring-slate-100">
              <img src={item.src} onError={(e) => { if (e.currentTarget.src.indexOf(item.fallback) === -1) e.currentTarget.src = item.fallback }} alt={item.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <figcaption className="p-4 font-extrabold">{item.label}</figcaption>
            </figure>)}</div>
        </section>
      </>}

      {page === "contact" && <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <p className="font-bold uppercase tracking-wider text-electric">Contact</p>
        <h1 className="mt-2 text-4xl font-black sm:text-5xl">Talk to KOLAS</h1>
        <div className="mt-9 grid gap-6 lg:grid-cols-2">
          <div className="grid gap-4">
            <div className="rounded-[1.7rem] bg-navy p-7 text-white">
              <h2 className="text-2xl font-black">KOLAS ENERGY TECHNOLOGY</h2>
              <p className="mt-4 flex gap-3 leading-7 text-slate-200"><MapPin className="shrink-0 text-cyanx" />41 Royce Road, Owerri 460212, Imo State, Nigeria</p>
              <p className="mt-3 flex gap-3 text-slate-200"><Phone className="shrink-0 text-cyanx" />0814 357 3814</p>
              <p className="mt-3 flex gap-3 text-slate-200"><Instagram className="shrink-0 text-cyanx" />@kolas_energy_technology</p>
              <p className="mt-3 flex gap-3 text-slate-200"><ShieldCheck className="shrink-0 text-cyanx" />Opening hours: please confirm by phone or WhatsApp before visiting.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <a href="tel:+2348143573814" className="rounded-full bg-electric px-4 py-4 text-center font-bold text-white">Call Now</a>
              <a href={wa(generalMsg)} target="_blank" rel="noreferrer" className="rounded-full bg-mint px-4 py-4 text-center font-bold text-white">WhatsApp</a>
              <a href="https://www.instagram.com/kolas_energy_technology/" target="_blank" rel="noreferrer" className="rounded-full bg-white px-4 py-4 text-center font-bold ring-1 ring-slate-200">Instagram</a>
            </div>
            <a href="https://www.google.com/maps/search/?api=1&query=KOLAS+ENERGY+TECHNOLOGY+41+Royce+Road+Owerri" target="_blank" rel="noreferrer" className="overflow-hidden rounded-[1.7rem] bg-white shadow-soft ring-1 ring-slate-100">
              <img src="/gallery/user-store-panels.png" onError={(e) => { e.currentTarget.src = "/gallery/extra-store.webp" }} alt="KOLAS ENERGY TECHNOLOGY store" loading="lazy" className="aspect-[16/8] w-full object-cover" />
              <span className="flex items-center justify-between p-5 font-extrabold">Open location in Google Maps <ArrowRight /></span>
            </a>
          </div>
          <form className="h-fit rounded-[1.7rem] bg-white p-6 shadow-soft ring-1 ring-slate-100" onSubmit={(e) => { e.preventDefault(); window.open(wa("Hello KOLAS ENERGY TECHNOLOGY, my name is " + (form.name || "a customer") + ". " + form.message + (form.phone ? " My phone number is " + form.phone + "." : "")), "_blank") }}>
            <h2 className="text-2xl font-black">Send an enquiry</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">This form opens WhatsApp with your message ready. No payment is taken on this website.</p>
            <label className="mt-5 block font-bold">Your name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-2 w-full rounded-2xl bg-slate-50 px-4 py-3 font-semibold outline-none ring-1 ring-slate-100" placeholder="Full name" /></label>
            <label className="mt-4 block font-bold">Phone number<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-2 w-full rounded-2xl bg-slate-50 px-4 py-3 font-semibold outline-none ring-1 ring-slate-100" placeholder="0800 000 0000" /></label>
            <label className="mt-4 block font-bold">What do you need?<textarea required rows="5" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-2 w-full rounded-2xl bg-slate-50 px-4 py-3 font-semibold outline-none ring-1 ring-slate-100" placeholder="Example: I need a power bank for my laptop. Please recommend one and confirm the price." /></label>
            <button className="mt-5 w-full rounded-full bg-mint px-5 py-4 font-bold text-white">Send via WhatsApp</button>
          </form>
        </div>
      </section>}
    </main>

    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div><p className="text-xl font-black">KOLAS</p><p className="text-xs font-bold tracking-[0.22em] text-cyanx">ENERGY TECHNOLOGY</p><p className="mt-4 leading-7 text-slate-300">Power banks, laptop power banks, portable power stations and energy equipment in Owerri.</p></div>
        <div><p className="font-black">Quick Links</p><div className="mt-4 grid gap-2 text-slate-300">{pages.map((p) => <button key={p.id} onClick={() => go(p.id)} className="text-left">{p.label}</button>)}</div></div>
        <div><p className="font-black">Categories</p><div className="mt-4 grid gap-2 text-slate-300">{categories.slice(1).map((cat) => <button key={cat} onClick={() => shopCategory(cat)} className="text-left">{cat}</button>)}</div></div>
        <div><p className="font-black">Contact</p><p className="mt-4 leading-7 text-slate-300">41 Royce Road, Owerri 460212, Imo State, Nigeria<br />0814 357 3814<br />@kolas_energy_technology</p>
          <div className="mt-4 flex gap-2">
            <a aria-label="WhatsApp" href={wa(generalMsg)} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full bg-white/10"><MessageCircle size={20} /></a>
            <a aria-label="Instagram" href="https://www.instagram.com/kolas_energy_technology/" target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full bg-white/10"><Instagram size={20} /></a>
            <a aria-label="Call" href="tel:+2348143573814" className="grid h-11 w-11 place-items-center rounded-full bg-white/10"><Phone size={20} /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-sm text-slate-400">© {new Date().getFullYear()} KOLAS ENERGY TECHNOLOGY · Reliable Power. Smarter Living.</div>
    </footer>

    <a href={wa(generalMsg)} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-40 grid h-16 w-16 place-items-center rounded-full bg-mint text-white shadow-soft"><MessageCircle size={30} /></a>

    {selected && <div className="fixed inset-0 z-50 grid place-items-end bg-navy/70 p-0 sm:place-items-center sm:p-6" role="dialog" aria-modal="true">
      <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-[2rem] bg-white sm:rounded-[2rem]">
        <div className="relative"><img src={selected.image} alt={selected.name} className="aspect-[16/9] w-full object-cover" />
          <button aria-label="Close product details" onClick={() => setSelected(null)} className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white"><X /></button></div>
        <div className="p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-electric">{selected.category} · Sample listing</p>
          <h2 className="mt-2 text-3xl font-black">{selected.name}</h2>
          <p className="mt-3 leading-7 text-slate-600">{selected.short}</p>
          <div className="mt-5 grid gap-3 rounded-3xl bg-slate-50 p-5 text-sm leading-6">
            <p><strong>Details:</strong> {selected.details}</p>
            <p><strong>Capacity:</strong> To be confirmed for the exact model.</p>
            <p><strong>Compatible devices:</strong> Ask us with your device model.</p>
            <p><strong>Price:</strong> Price on request.</p>
            <p><strong>Availability:</strong> Confirm current stock on WhatsApp.</p>
          </div>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            <button onClick={() => { add(selected); setSelected(null); setCartOpen(true) }} className="rounded-full bg-navy px-5 py-4 font-bold text-white">Add to Enquiry List</button>
            <a href={wa("Hello KOLAS ENERGY TECHNOLOGY, I’m interested in " + selected.name + ". Please provide more information and the current price.")} target="_blank" rel="noreferrer" className="rounded-full bg-mint px-5 py-4 text-center font-bold text-white">WhatsApp Enquiry</a>
          </div>
        </div>
      </div>
    </div>}

    {cartOpen && <div className="fixed inset-0 z-50 bg-navy/70" role="dialog" aria-modal="true">
      <div className="ml-auto flex h-full w-full max-w-md flex-col bg-white p-6">
        <div className="flex items-center justify-between"><h2 className="text-2xl font-black">Enquiry List</h2><button aria-label="Close enquiry list" onClick={() => setCartOpen(false)} className="grid h-11 w-11 place-items-center rounded-full bg-slate-100"><X /></button></div>
        <p className="mt-2 text-sm leading-6 text-slate-600">This is an enquiry list, not a payment checkout. Prices are confirmed on WhatsApp.</p>
        <div className="mt-6 flex-1 overflow-y-auto">
          {cart.length === 0 ? <p className="rounded-3xl bg-slate-50 p-6 text-center font-bold">Your enquiry list is empty.</p> :
            <div className="grid gap-3">{cart.map((item) =>
              <div key={item.id} className="flex gap-3 rounded-3xl bg-slate-50 p-3">
                <img src={item.image} alt={item.name} className="h-20 w-20 rounded-2xl object-cover" />
                <div className="flex-1"><p className="font-extrabold">{item.name}</p><p className="text-sm text-slate-500">Price on request</p>
                  <div className="mt-2 flex items-center gap-3">
                    <button aria-label="Decrease quantity" onClick={() => changeQty(item.id, -1)} className="grid h-8 w-8 place-items-center rounded-full bg-white"><Minus size={16} /></button>
                    <strong>{item.qty}</strong>
                    <button aria-label="Increase quantity" onClick={() => changeQty(item.id, 1)} className="grid h-8 w-8 place-items-center rounded-full bg-white"><Plus size={16} /></button>
                    <button aria-label="Remove item" onClick={() => removeItem(item.id)} className="ml-auto text-red-500"><Trash2 size={18} /></button>
                  </div>
                </div>
              </div>)}</div>}
        </div>
        {cart.length > 0 && <a href={wa(cartMsg)} target="_blank" rel="noreferrer" className="mt-5 rounded-full bg-mint px-5 py-4 text-center font-bold text-white">Send Enquiry on WhatsApp</a>}
      </div>
    </div>}
  </div>
}
