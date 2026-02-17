import "../globals.css";


export default function Navbar(){
  return(
    <header className="header">

      {/* top strip */}
      <div className="top-strip">
        <p>Lorem ipsum dolor</p>
        <p>Lorem ipsum dolor</p>
        <p>Lorem ipsum dolor</p>
      </div>

      {/* main nav */}
      <div className="nav-main">

        {/* left logo */}
<div className="nav-left">
  <img src="/payments/logo.png" alt="logo" className="brand-logo"/>
</div>


        {/* center logo */}
        <div className="nav-logo">LOGO</div>

       <div className="nav-icons">

  {/* search */}
  <svg width="20" height="20" viewBox="0 0 24 24">
    <circle cx="11" cy="11" r="7" stroke="#222" strokeWidth="1.5" fill="none"/>
    <line x1="16.5" y1="16.5" x2="21" y2="21" stroke="#222" strokeWidth="1.5"/>
  </svg>

  {/* heart */}
  <svg width="20" height="20" viewBox="0 0 24 24">
    <path d="M12 21s-7-4.5-7-10a4 4 0 018-1 4 4 0 018 1c0 5.5-7 10-7 10z"
      stroke="#222" strokeWidth="1.5" fill="none"/>
  </svg>

  {/* bag */}
  <svg width="20" height="20" viewBox="0 0 24 24">
    <path d="M6 7h12l-1 13H7L6 7z" stroke="#222" strokeWidth="1.5" fill="none"/>
    <path d="M9 7V5a3 3 0 016 0v2" stroke="#222" strokeWidth="1.5" fill="none"/>
  </svg>

  {/* user */}
<svg 
  className="user-icon"
  xmlns="http://www.w3.org/2000/svg" 
  viewBox="0 0 640 640"
  width="20"
  height="20"
>
  <path d="M320 312C386.3 312 440 258.3 440 192C440 125.7 386.3 72 320 72C253.7 72 200 125.7 200 192C200 258.3 253.7 312 320 312zM290.3 368C191.8 368 112 447.8 112 546.3C112 562.7 125.3 576 141.7 576L498.3 576C514.7 576 528 562.7 528 546.3C528 447.8 448.2 368 349.7 368L290.3 368z" 
  fill="none" 
  stroke="#222" 
  strokeWidth="40"/>
</svg>


  {/* language */}
  <div className="lang-box">
    ENG
    <svg className="lang-arrow" width="14" height="14" viewBox="0 0 20 20">
      <path d="M5 7l5 5 5-5" stroke="#222" strokeWidth="2" fill="none" strokeLinecap="round"/>
    </svg>
  </div>

</div>


      </div>

      {/* menu */}
      <div className="menu">
        <p>SHOP</p>
        <p>SKILLS</p>
        <p>STORIES</p>
        <p>ABOUT</p>
        <p>CONTACT US</p>
      </div>

    </header>
  )
}
