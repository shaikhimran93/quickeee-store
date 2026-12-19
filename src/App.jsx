
import { useState } from 'react'
import './App.css'
import Bag from './Bag'
import Coupons from './Coupons'
import Checkout from './Checkout'
import Success from './Success'

const products = [
  ['Nike','Air Max Pulse',8999,11999,25],
  ['Adidas','Ultraboost Light',9499,12999,27],
  ['Puma','RS-X Heritage',5999,7999,25],
  ['New Balance','574 Classic',6499,8999,28],
  ['Nike','Air Force 1',7499,9999,25],
  ['Adidas','Forum Low',6999,8999,22],
  ['Puma','Suede Classic',4499,5999,25],
  ['Reebok','Club C 85',5499,7499,27],
  ['Nike','Dunk Low',8499,10999,23],
  ['Adidas','Gazelle Indoor',7999,9999,20],
  ['Puma','Velocity Nitro',6499,8499,24],
  ['New Balance','9060',11999,14999,20]
].map((p,i)=>({
  id:i+1,brand:p[0],name:p[1],price:p[2],mrp:p[3],discount:p[4]
}))

function App() {
  const [bag,setBag] = useState(()=>{
    try{return JSON.parse(localStorage.getItem('quickeeeBag'))||[]}
    catch{return []}
  })

  const [page,setPage] = useState('home')
  const [sizes,setSizes] = useState({})
  const [coupon,setCoupon] = useState(null)
  const [order,setOrder] = useState(null)

  // Product search, filter and sorting
  const [search,setSearch] = useState('')
  const [brand,setBrand] = useState('All')
  const [sort,setSort] = useState('default')

  const saveBag = updated => {
    setBag(updated)
    localStorage.setItem('quickeeeBag',JSON.stringify(updated))
  }

  const subtotal = bag.reduce((s,i)=>s+i.price*i.quantity,0)
  const mrp = bag.reduce((s,i)=>s+i.mrp*i.quantity,0)

  const couponDiscount = coupon
    ? coupon.type==='percent'
      ? Math.min(Math.round(subtotal*coupon.value/100),coupon.cap||Infinity)
      : coupon.value
    : 0

  const delivery = subtotal>=999?0:49
  const total = Math.max(0,subtotal-couponDiscount)+delivery
  const count = bag.reduce((s,i)=>s+i.quantity,0)

  function addToBag(product) {
    const size=sizes[product.id]||'UK 8'
    const found=bag.find(i=>i.id===product.id&&i.size===size)

    const updated=found
      ? bag.map(i=>i.id===product.id&&i.size===size
        ? {...i,quantity:i.quantity+1}:i)
      : [...bag,{...product,size,quantity:1}]

    saveBag(updated)
  }

  let filteredProducts=products.filter(p=>{
    const matchesSearch=
      `${p.brand} ${p.name}`.toLowerCase().includes(search.toLowerCase())
    const matchesBrand=brand==='All'||p.brand===brand
    return matchesSearch&&matchesBrand
  })

  if(sort==='low') filteredProducts.sort((a,b)=>a.price-b.price)
  if(sort==='high') filteredProducts.sort((a,b)=>b.price-a.price)
  if(sort==='discount') filteredProducts.sort((a,b)=>b.discount-a.discount)

  if(page==='bag') return <Bag
    bag={bag} setBag={saveBag}
    onBack={()=>setPage('home')}
    onCoupons={()=>setPage('coupons')}
    onCheckout={()=>setPage('checkout')}
    coupon={coupon} setCoupon={setCoupon}
    subtotal={subtotal} mrp={mrp}
    couponDiscount={couponDiscount}
    delivery={delivery} total={total}
  />

  if(page==='coupons') return <Coupons
    bag={bag} coupon={coupon}
    setCoupon={setCoupon}
    onBack={()=>setPage('bag')}
  />

  if(page==='checkout') return <Checkout
    bag={bag} total={total}
    onBack={()=>setPage('bag')}
    onSuccess={method=>{
      setOrder({
        id:'QK'+Date.now().toString().slice(-8),
        amount:total,
        method,
        date:new Date().toLocaleString('en-IN')
      })
      setPage('success')
    }}
  />

  if(page==='success') return <Success
    order={order} bag={bag}
    onContinue={()=>{
      saveBag([])
      setCoupon(null)
      setPage('home')
    }}
  />

  return (
    <div className="app">
      <header className="navbar">
        <h1>SOLECRAFT<span>.</span></h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#products">Sneakers</a>
          <a href="#footer">About</a>
        </nav>
        <button className="bag-btn" onClick={()=>setPage('bag')}>
          Bag ({count})
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div>
            <p className="eyebrow">THE NEW COLLECTION · 2026</p>
            <h2>Step into<br/>your <span>own style.</span></h2>
            <p>Discover sneakers made for every move.</p>
            <button className="shop-btn"
              onClick={()=>document.getElementById('products').scrollIntoView({behavior:'smooth'})}>
              Explore Collection ↓
            </button>
          </div>
          <img src="/src/assets/hero.png" alt="Sneaker collection"/>
        </section>

        <section className="products" id="products">
          <div className="section-heading">
            <div>
              <p className="eyebrow">CURATED FOR YOU</p>
              <h2>Fresh arrivals.</h2>
            </div>
            <span>{filteredProducts.length} products</span>
          </div>

          <div className="product-tools">
            <input
              type="search"
              placeholder="Search sneakers or brands..."
              value={search}
              onChange={e=>setSearch(e.target.value)}
            />

            <select value={brand} onChange={e=>setBrand(e.target.value)}>
              <option value="All">All Brands</option>
              <option value="Nike">Nike</option>
              <option value="Adidas">Adidas</option>
              <option value="Puma">Puma</option>
              <option value="New Balance">New Balance</option>
              <option value="Reebok">Reebok</option>
            </select>

            <select value={sort} onChange={e=>setSort(e.target.value)}>
              <option value="default">Sort: Recommended</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="discount">Highest Discount</option>
            </select>
          </div>

          {filteredProducts.length===0 ? (
            <div className="empty-bag">
              <h2>No sneakers found</h2>
              <p>Try another search or brand.</p>
              <button className="add-btn" onClick={()=>{
                setSearch('')
                setBrand('All')
                setSort('default')
              }}>Clear Filters</button>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map(p=>(
                <article className="product-card" key={p.id}>
                  <div className="product-image">
                    <span className="discount">{p.discount}% OFF</span>
                    <span className="shoe-icon">👟</span>
                  </div>
                  <p className="brand">{p.brand}</p>
                  <h3>{p.name}</h3>
                  <div className="price">
                    <strong>₹{p.price.toLocaleString('en-IN')}</strong>
                    <del>₹{p.mrp.toLocaleString('en-IN')}</del>
                  </div>
                  <select
                    value={sizes[p.id]||'UK 8'}
                    onChange={e=>setSizes({...sizes,[p.id]:e.target.value})}
                    aria-label={`Select size for ${p.name}`}
                  >
                    {['UK 6','UK 7','UK 8','UK 9','UK 10'].map(s=>
                      <option key={s}>{s}</option>
                    )}
                  </select>
                  <button className="add-btn" onClick={()=>addToBag(p)}>
                    Add to Bag +
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer id="footer">Made with ❤️ by Shaikh Imran</footer>
    </div>
  )
}

export default App
