"use client";

import Navbar from "./Components/Navbar";
import ProductCard from "./Components/ProductCard";
import Footer from "./Components/Footer";
import { useState } from "react";

export default function Home() {

  const [showFilter, setShowFilter] = useState(true);

  const products = [
    {id:1,name:"PPXOC MILKYWAY DRESS",price:"Sign in to see pricing",img:"https://picsum.photos/400?1"},
    {id:2,name:"PPXOC MILKYWAY DRESS",price:"Sign in to see pricing",img:"https://picsum.photos/400?2"},
    {id:3,name:"PRODUCT NAME",price:"Sign in to see pricing",img:"https://picsum.photos/400?3"},
    {id:4,name:"PRODUCT NAME",price:"Sign in to see pricing",img:"https://picsum.photos/400?4"},
    {id:5,name:"PRODUCT NAME",price:"Sign in to see pricing",img:"https://picsum.photos/400?5"},
    {id:6,name:"PRODUCT NAME",price:"Sign in to see pricing",img:"https://picsum.photos/400?6"},
    {id:7,name:"PRODUCT NAME",price:"Sign in to see pricing",img:"https://picsum.photos/400?7"},
    {id:8,name:"PRODUCT NAME",price:"Sign in to see pricing",img:"https://picsum.photos/400?8"},
  ];

  return (
    <div>
      <Navbar />

      {/* HERO */}
      <section className="hero">
        <h1>DISCOVER OUR PRODUCTS</h1>
        <p>Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus scelerisque.</p>
      </section>

      {/* TOP BAR */}
      <div className="topbar">

        <div className="left-top">
          <span className="items">3425 ITEMS</span>

          <span className="hide-filter" onClick={()=>setShowFilter(!showFilter)}>
            <span className="arrow-left">‹</span>
            {showFilter ? "HIDE FILTER" : "SHOW FILTER"}
          </span>
        </div>

        {/* SORT */}
        <div className="sort-wrapper">

          <div className="sort-btn">
            RECOMMENDED
            <svg className="chevron-icon" width="14" height="14" viewBox="0 0 20 20">
              <path d="M5 7l5 5 5-5" stroke="#333" strokeWidth="2" fill="none" strokeLinecap="round"/>
            </svg>
          </div>

          <div className="dropdown">
            <p className="active">✔ Recommended</p>
            <p>Newest First</p>
            <p>Popular</p>
            <p>Price : High to Low</p>
            <p>Price : Low to High</p>
          </div>

        </div>
      </div>

      {/* MAIN */}
      <div className="main">

        {/* SIDEBAR (toggle) */}
        {showFilter && (
          <div className="sidebar">

            <label className="checkbox">
              <input type="checkbox"/> CUSTOMIZABLE
            </label>

            <Filter title="IDEAL FOR">
              <label className="checkbox"><input type="checkbox"/> Men</label>
              <label className="checkbox"><input type="checkbox"/> Women</label>
              <label className="checkbox"><input type="checkbox"/> Baby & Kids</label>
            </Filter>

            <Filter title="OCCASION"/>
            <Filter title="WORK"/>
            <Filter title="FABRIC"/>
            <Filter title="SEGMENT"/>
            <Filter title="SUITABLE FOR"/>
            <Filter title="RAW MATERIALS"/>
            <Filter title="PATTERN"/>

          </div>
        )}

        {/* PRODUCTS */}
        <div className={`products ${!showFilter ? "full" : ""}`}>
          {products.map((p)=>(
            <ProductCard key={p.id} name={p.name} price={p.price} img={p.img}/>
          ))}
        </div>

      </div>

      <Footer/>
    </div>
  );
}

/* FILTER COMPONENT */
function Filter({title, children}:any){
  const [open, setOpen] = useState(false);

  return(
    <div className="filter-block">

      <div className="filter-top" onClick={()=>setOpen(!open)}>
        <h4>{title}</h4>

        <svg className={`chev ${open ? "rotate" : ""}`} width="16" height="16" viewBox="0 0 20 20">
          <path d="M5 7l5 5 5-5" stroke="#333" strokeWidth="2" fill="none" strokeLinecap="round"/>
        </svg>
      </div>

      <p className="all-text">All</p>

      {open && (
        <div className="filter-body">
          {children}
        </div>
      )}
    </div>
  )
}
