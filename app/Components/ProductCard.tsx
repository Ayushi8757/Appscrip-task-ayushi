export default function ProductCard({name, price, img}:any){
  return(
    <div className="product-card">

      <img src={img} alt={name} className="product-img"/>

      <h3>{name}</h3>

      <p className="price-text">
        <a href="#" className="signin-link">Sign in</a> or Create an account to see pricing
      </p>

      <span className="heart">♡</span>

    </div>
  )
}
