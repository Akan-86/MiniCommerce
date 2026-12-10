import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Headphones,
  Heart,
  Laptop,
  MapPin,
  Menu,
  Search,
  ShoppingCart,
  Sparkles,
  Star,
  Watch,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = ["All deals", "Electronics", "Home & living", "Accessories", "New arrivals"];

const products = [
  {
    name: "Studio Wireless Headphones",
    category: "Audio",
    price: "$129.00",
    oldPrice: "$159.00",
    rating: "4.8",
    reviews: "1,204",
    badge: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
    alt: "Black wireless headphones",
  },
  {
    name: "Minimal Everyday Watch",
    category: "Accessories",
    price: "$89.00",
    oldPrice: "",
    rating: "4.7",
    reviews: "862",
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
    alt: "Minimal watch with a light face",
  },
  {
    name: "Pocket Film Camera",
    category: "Tech",
    price: "$74.50",
    oldPrice: "$99.00",
    rating: "4.9",
    reviews: "537",
    badge: "20% OFF",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85",
    alt: "Compact camera on a neutral background",
  },
  {
    name: "Arc Desk Lamp",
    category: "Home",
    price: "$56.00",
    oldPrice: "",
    rating: "4.6",
    reviews: "319",
    badge: "",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",
    alt: "Modern desk lamp in a warm interior",
  },
];

function Rating({ score, reviews }: { score: string; reviews: string }) {
  return (
    <div className="flex items-center gap-1.5 text-xs text-slate-500">
      <span className="flex items-center gap-0.5 font-semibold text-slate-800">
        {score} <Star className="size-3 fill-amber-400 text-amber-400" />
      </span>
      <span>({reviews})</span>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f5f6f8] text-slate-950">
      <div className="bg-[#111827] text-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-2 text-xs sm:px-8">
          <p className="flex items-center gap-2"><Sparkles className="size-3.5 text-amber-400" /> Small finds. Big everyday upgrades.</p>
          <p className="hidden text-white/70 sm:block">Free delivery on orders over $50</p>
        </div>
      </div>

      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-4 py-4 sm:gap-8 sm:px-8">
          <button className="rounded-md p-2 text-slate-600 hover:bg-slate-100 lg:hidden" aria-label="Open menu"><Menu className="size-5" /></button>
          <Link href="/" className="shrink-0 text-2xl font-semibold tracking-[-0.06em] sm:text-3xl">morrow<span className="text-amber-500">.</span></Link>

          <div className="hidden min-w-0 flex-1 md:block">
            <label className="flex h-11 items-center overflow-hidden rounded-lg border border-slate-300 bg-slate-50 transition focus-within:border-slate-500">
              <span className="flex h-full items-center gap-2 border-r border-slate-200 px-3 text-sm text-slate-600"><Menu className="size-4" /><span className="hidden lg:inline">All</span><ChevronDown className="size-3" /></span>
              <input className="h-full min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-slate-400" placeholder="Search Morrow" aria-label="Search products" />
              <button className="flex h-full items-center justify-center bg-amber-400 px-4 text-slate-950 hover:bg-amber-300" aria-label="Search"><Search className="size-5" /></button>
            </label>
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-3">
            <button className="hidden items-center gap-2 rounded-md px-2 py-1.5 text-left hover:bg-slate-50 xl:flex"><MapPin className="size-4 text-slate-500" /><span><span className="block text-[10px] text-slate-500">Deliver to</span><span className="block text-xs font-semibold">Your location</span></span></button>
            <Link href="/login" className="hidden rounded-md px-2 py-1.5 hover:bg-slate-50 sm:block"><span className="block text-[10px] text-slate-500">Hello, sign in</span><span className="flex items-center gap-1 text-xs font-semibold">Account <ChevronDown className="size-3" /></span></Link>
            <Link href="/login" className="rounded-md p-2 text-slate-700 hover:bg-slate-100" aria-label="Saved items"><Heart className="size-5" /></Link>
            <Link href="/login" className="relative rounded-md p-2 text-slate-900 hover:bg-slate-100" aria-label="Shopping cart"><ShoppingCart className="size-6" /><span className="absolute right-0.5 top-0.5 flex size-4 items-center justify-center rounded-full bg-amber-400 text-[10px] font-bold">0</span></Link>
          </div>
        </div>
        <div className="border-t border-slate-100 md:hidden"><label className="mx-4 my-3 flex h-10 items-center overflow-hidden rounded-lg border border-slate-300 bg-slate-50"><input className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm outline-none" placeholder="Search Morrow" aria-label="Search products" /><button className="h-full bg-amber-400 px-3" aria-label="Search"><Search className="size-4" /></button></label></div>
      </header>

      <nav className="border-b border-slate-200 bg-white" aria-label="Shop categories">
        <div className="mx-auto flex max-w-[1440px] items-center gap-7 overflow-x-auto px-4 py-3 text-sm sm:px-8">{categories.map((category, index) => <Link key={category} href="#featured" className={`whitespace-nowrap transition hover:text-amber-700 ${index === 0 ? "font-semibold text-slate-950" : "text-slate-600"}`}>{category}</Link>)}<Link href="/login?screen_hint=signup" className="ml-auto hidden whitespace-nowrap font-semibold text-slate-800 hover:text-amber-700 sm:block">Join Morrow <ArrowRight className="ml-1 inline size-4" /></Link></div>
      </nav>

      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-8 sm:py-8">
        <section className="relative isolate overflow-hidden rounded-2xl bg-[#e8edf2] px-6 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16">
          <div className="absolute inset-y-0 right-0 -z-10 hidden w-[58%] bg-[radial-gradient(ellipse_at_62%_50%,rgba(255,255,255,0.9),rgba(232,237,242,0)_62%)] lg:block" />
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_.85fr]">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm"><span className="size-1.5 rounded-full bg-amber-500" /> THE EVERYDAY EDIT</span>
              <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">A little better, <span className="text-slate-500">every day.</span></h1>
              <p className="mt-5 max-w-md text-base leading-7 text-slate-600">Useful things, thoughtful design, and good value. Discover your next everyday favorite.</p>
              <div className="mt-7 flex flex-wrap items-center gap-3"><Button className="h-11 rounded-lg bg-slate-950 px-5 text-white hover:bg-slate-800" render={<Link href="#featured" />}>Shop featured <ArrowRight className="ml-2 size-4" /></Button><span className="text-xs text-slate-500">Curated for the way you live</span></div>
            </div>
            <div className="relative mx-auto flex h-56 w-full max-w-lg items-center justify-center sm:h-72 lg:h-80">
              <div className="absolute h-48 w-48 rounded-full bg-white/70 blur-2xl sm:h-64 sm:w-64" />
              <img className="relative z-10 h-full w-full rounded-2xl object-cover shadow-xl" src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=85" alt="A selection of modern everyday electronics" />
              <div className="absolute bottom-3 left-3 z-10 flex items-center gap-3 rounded-xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur sm:bottom-5 sm:left-5"><span className="flex size-10 items-center justify-center rounded-lg bg-amber-100 text-amber-800"><Laptop className="size-5" /></span><span><span className="block text-[10px] uppercase tracking-wide text-slate-500">Picked for you</span><span className="block text-sm font-semibold">Everyday tech</span></span></div>
            </div>
          </div>
        </section>

        <section className="py-8 sm:py-10" aria-label="Shop departments">
          <div className="mb-5 flex items-end justify-between"><div><p className="text-xs font-semibold uppercase tracking-[.14em] text-slate-500">Find your thing</p><h2 className="mt-1 text-xl font-semibold tracking-tight">Shop by department</h2></div><Link href="#featured" className="text-sm font-medium text-slate-700 hover:text-amber-700">View all <ArrowRight className="ml-1 inline size-4" /></Link></div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { title: "Tech & gadgets", detail: "Everyday upgrades", icon: Laptop, tone: "bg-slate-100" },
              { title: "Audio", detail: "Listen your way", icon: Headphones, tone: "bg-blue-50" },
              { title: "Accessories", detail: "The finishing touch", icon: Watch, tone: "bg-amber-50" },
              { title: "Home & living", detail: "Make space yours", icon: Sparkles, tone: "bg-emerald-50" },
            ].map(({ title, detail, icon: Icon, tone }) => <Link key={title} href="#featured" className="group flex min-h-24 items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"><span className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${tone}`}><Icon className="size-5 text-slate-800" /></span><span><span className="block text-sm font-semibold">{title}</span><span className="mt-1 block text-xs text-slate-500">{detail}</span></span><ArrowRight className="ml-auto hidden size-4 text-slate-400 group-hover:block" /></Link>)}
          </div>
        </section>

        <section id="featured" className="scroll-mt-32 pb-10">
          <div className="mb-5 flex items-end justify-between"><div><p className="text-xs font-semibold uppercase tracking-[.14em] text-slate-500">Good picks, good prices</p><h2 className="mt-1 text-2xl font-semibold tracking-tight">Popular right now</h2></div><Link href="/login?screen_hint=signup" className="text-sm font-medium text-slate-700 hover:text-amber-700">See all products <ArrowRight className="ml-1 inline size-4" /></Link></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {products.map((product) => <article key={product.name} className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg">
              <div className="relative aspect-square overflow-hidden bg-slate-100"><img className="size-full object-cover transition duration-500 group-hover:scale-105" src={product.image} alt={product.alt} loading="lazy" />{product.badge && <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-[9px] font-bold tracking-wide text-slate-800 shadow-sm">{product.badge}</span>}<button className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-slate-500 shadow-sm transition hover:text-rose-500" aria-label={`Save ${product.name}`}><Heart className="size-4" /></button></div>
              <div className="p-3.5 sm:p-4"><p className="text-[10px] font-medium uppercase tracking-wider text-slate-500">{product.category}</p><h3 className="mt-1 min-h-10 text-sm font-medium leading-5 text-slate-900">{product.name}</h3><div className="mt-1"><Rating score={product.rating} reviews={product.reviews} /></div><div className="mt-3 flex items-baseline gap-2"><span className="text-lg font-bold">{product.price}</span>{product.oldPrice && <span className="text-xs text-slate-400 line-through">{product.oldPrice}</span>}</div><Link href="/login?screen_hint=signup" className="mt-3 flex h-9 w-full items-center justify-center rounded-lg bg-amber-400 text-xs font-semibold text-slate-950 transition hover:bg-amber-300">Shop this item</Link></div>
            </article>)}
          </div>
        </section>

        <section className="mb-8 flex flex-col justify-between gap-5 rounded-2xl bg-[#111827] px-6 py-7 text-white sm:flex-row sm:items-center sm:px-10"><div><p className="text-xs font-semibold uppercase tracking-[.14em] text-amber-400">Good things in your inbox</p><h2 className="mt-2 text-xl font-semibold">Get the latest finds and member-only offers.</h2></div><Button className="h-10 shrink-0 rounded-lg bg-amber-400 px-5 font-semibold text-slate-950 hover:bg-amber-300" render={<Link href="/login?screen_hint=signup" />}>Create your account</Button></section>
      </div>

      <footer className="border-t border-slate-200 bg-white"><div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8"><Link href="/" className="text-base font-semibold tracking-[-0.05em] text-slate-900">morrow<span className="text-amber-500">.</span></Link><p>Thoughtful finds for everyday life.</p><p>© {new Date().getFullYear()} Morrow</p></div></footer>
    </main>
  );
}
