function Head() {
  return <>
    <div className="Head">
      <i class="bi bi-geo-alt-fill"></i>
      <p className="para">Allow location access for local store menu and promos</p>
      <div><button className="btn">Set Location</button></div>
    </div>
    <div className="nav">
      <div id="l1">
        <img src="https://online.kfc.co.in/static/media/kfcLogo.492728c6.svg"></img>
        <ul>
          <li>Menu</li>
          <li>Deals</li>
        </ul>
      </div>
      <div className="bar">
        <div className="signin">
          <i class="bi bi-person-circle"></i>
          <span>Sign in</span>
            <img src="https://images.ctfassets.net/wtodlh47qxpt/6qtBVFuno7pdwOQ9RIvYm9/d13e9b7242980972cf49beddde2cc295/bucket_cart_icon.svg" alt="bucket" />
        </div>
    
      </div>
    </div>
  </>
}
export default Head