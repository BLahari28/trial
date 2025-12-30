import {offerData} from "../data"
import SaveOrder from "./SaveOrder"
function Categories() {
    return <>
        <h2>BROWSE MENU CATEGORIES</h2>
        <div className="item">
            <div className="l1">
                <img src="https://images.ctfassets.net/wtodlh47qxpt/wAKmOMcpTm0yfspLrl20B/a49799960b22ba96b733f54971d96825/KFC-category-EPIC-Bucket-1_All-in-one-bucket-delivery_-28th-JAN_1.jpg?fm=webp&fit=fill" alt="" />
                <h1 id="text">EPIC BUCKET OF THE DAY</h1>
            </div>
            <div className="sub-item">
                <div className="product">
                    <img src="https://images.ctfassets.net/wtodlh47qxpt/4AcPJzGNNxfXiF1rWvlydj/2a8548a717ff678fbfb0d881b7367ba8/KFC-Gold-Burger-White-Category-23MAY_4.jpg?fm=webp&fit=fill" alt="" />
                    <img src="https://images.ctfassets.net/wtodlh47qxpt/7zQ4a4xD9BW9Qyl03WlTqR/bbcea04b544b8700ea7fe7834d85feb7/KFC-Box-Meals.jpg?fm=webp&fit=fill" alt="" />
                </div>
                <div className="product" >
                    <img src="https://images.ctfassets.net/wtodlh47qxpt/5iYMlSgO8gr09Rjbn185qs/8f330ee5eb94ba4eff4f4552e361218d/KFC-Variety-Bucket.jpg?fm=webp&fit=fill" alt="" />
                    <img src="https://images.ctfassets.net/wtodlh47qxpt/169o6qKazOgakFLMKkHUGY/d9d657af816a140bdaf3f5a7d64e3ef7/KFC-Veg.jpg?fm=webp&fit=fill" alt="" />
                </div>
            </div>
        </div>
        <div className="sub-category">
            <div><img src="https://images.ctfassets.net/wtodlh47qxpt/2A4wJjZ8ZvCyj7RSxI3iTk/f403b8ceb2f120bf7ef36d5a913ddf6f/KFC-White-Chicken-Bucket.jpg?fm=webp&fit=fill" alt="" />
                <h4>Chicken Buckets</h4></div>
            <div><img src="https://images.ctfassets.net/wtodlh47qxpt/3NdeHBtjjYPHMAoOTpEZ0w/d6c6fadd15bcfa8f6bc969aa02207f0c/KFC-Burger.jpg?fm=webp&fit=fill" alt="" />
                <h4>Burger</h4></div>
            <div><img src="https://images.ctfassets.net/wtodlh47qxpt/5VQAImh8fghx8cYtmjRBxu/050c6b65545546ecca314321a5dddc15/CAT89?fm=webp&fit=fill" alt="" />
                <h4>Snacks</h4></div>
            <div><img src="https://images.ctfassets.net/wtodlh47qxpt/7tEmaFwdTOKmVNf724nD21/cb386eac4c508bce817d3daa22a1d3b6/KFC-rice-bowl.jpg?fm=webp&fit=fill" alt="" />
                <h4>Rice Bowlz</h4></div>
        </div>
        <div className="newitem">
            <div id="firstimg">
                <img src="https://images.ctfassets.net/wtodlh47qxpt/1cS5c1DDcmYuwT0g2edC3f/48712d8b753b8cb6c6abd662398fec70/KFC-Beverages.jpg?fm=webp&fit=fill" alt="" />
                <h4>BEVARAGES&DESSERTS</h4>
            </div>
            <div id="secondimg">
                <img src="https://online.kfc.co.in/static/media/Finger_lickInDesk.a7d05386.svg" alt="" />
            </div>
        </div>
        <div>
            <svg xmlns="http://www.w3.org/2000/svg" width="94" height="33" viewBox="0 0 80 42" fill="none" class="injected-svg" data-src="/static/media/Stripes_OffersIcon.891e24c1.svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                <rect width="16.4103" height="41.0256" fill="#E4002B"></rect>
                <rect x="32.8203" width="16.4103" height="41.0256" fill="#E4002B"></rect>
                <rect x="63.5898" width="16.4103" height="41.0256" fill="#E4002B"></rect>
            </svg>
        </div>
        <div className="offers">
            <h1>Save More as you order</h1>
        </div>
        {/* <div className="orders">
            <div className="orders-card">
                <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/ADDCHK99.jpg?ver=75.87" alt="" />
                <h4>FREE CLASSIC ZINGER</h4>
                <p>Min.Order Value 499</p>
                <p><a href="">View Details</a></p>
                <button>Apply Offer</button>
            </div>
            <div className="orders-card">
                <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/ADDCHK99.jpg?ver=75.87" alt="" />
                <h4>FREE CLASSIC ZINGER</h4>
                <p>Min.Order Value 499</p>
                <p><a href="">View Details</a></p>
                <button>Apply Offer</button>
            </div>
            <div className="orders-card">
                <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/ADDCHK99.jpg?ver=75.87" alt="" />
                <h4>FREE CLASSIC ZINGER</h4>
                <p>Min.Order Value 499</p>
                <p><a href="">View Details</a></p>
                <button>Apply Offer</button>

            </div> */}
            <div className="orders" style={{display:"flex", marginLeft:"130px",marginTop:"15px",width:"80%",height:"40%"}}>
                <div className="orders-card" style={{display:"flex",gap:"65px"}}>
                     {offerData.map(offer=>{
                        return <SaveOrder banner={offer.bannerImage} badge={offer.badgeText} title={offer.title} ordervalue={offer.minOrderValue} cta={offer.ctaText} details={offer.detailsLink}></SaveOrder>
                     })} 
                </div>
            </div>
    </>
}
export default Categories