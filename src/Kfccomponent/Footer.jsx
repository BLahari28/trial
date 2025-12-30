
//import React, { Component } from "react";

//class Footer extends Component {
   // render() 
    //{
    //     return <footer className="footer">
    //             <div className="footer_container">
    //                 <div className="row row-one">
    //                     <div className="header-logo">
    //                         <a href="/" className="header-logo">
    //                             <img src="https://images.ctfassets.net/wtodlh47qxpt/25FSYFuEtGct8NSrtpKe6d/b602f6fe0bf294e6a6dff5d7648bf594/KFC_Logo.svg?h=120&w=120&fm=webp&fit=fill" alt="" className="kfc-footer-logo" />
    //                         </a>
    //                     </div>
    //                     <div className="category-items">
    //                         <div className="ul-title">
    //                             <span className="header-text-footer">Legal</span>
    //                             <ul className="footer-links">
    //                                 <li>Terms and Conditions</li>
    //                                 <li>Privacy Center</li>
    //                                 <li>Disclaimer</li>
    //                                 <li>Caution Notice</li>
    //                             </ul>
    //                         </div>
    //                         <div className="ul-title">
    //                             <span className="header-text-footer">KFC India</span>
    //                             <ul className="footer-links">
    //                                 <li>About KFC</li>
    //                                 <li>KFC Care</li>
    //                                 <li>Careers</li>
    //                                 <li>Our Golden Past</li>
    //                                 <li>Resposible</li>
    //                                 <li>Disclosure</li>
    //                             </ul>
    //                         </div>
    //                         <div className="ul-title">
    //                             <span className="header-text-footer">KFC Food</span>
    //                             <ul className="footer-links">
    //                                 <li>Menu</li>
    //                                 <li>Order Lookup</li>
    //                                 <li>Gift Card</li>
    //                                 <li>Nutrition & Allergen</li>
    //                             </ul>
    //                         </div>
    //                         <div className="ul-title">
    //                             <span className="header-text-footer">Support</span>
    //                             <ul className="footer-links">
    //                                 <li>Get Help</li>
    //                                 <li>Contact us</li>
    //                                 <li>KFC Feedback</li>
    //                                 <li>Privacy Center</li>
    //                             </ul>
    //                         </div>
    //                         <div className="findstore">
    //                             <img src="https://images.ctfassets.net/wtodlh47qxpt/6qgKpWUOIsrIiazhk3cdmF/d60b4c20be69bab1f939bf33348b67e9/Find_KFC.svg?h=15&w=11&fm=webp&fit=fill" alt="" />
    //                             <a href="https://restaurants.kfc.co.in/">Find A KFC</a>
    //                             <hr className="mobile-horiz"></hr>
    //                         </div>
    //                         <div className="download-app-mobile">
    //                             <div className="download-app">Download App</div>
    //                             <div className="social-btn">
    //                                 <a href="https://play.google.com/store/apps/details?id=com.yum.kfc" className="link">
    //                                     <img src="https://images.ctfassets.net/wtodlh47qxpt/6BdZsyjLn64c06uCIE73d1/fb530f5d5231533b049463f6c7e8a2b1/google_play.svg?h=90&w=266&fm=webp&fit=fill" alt="" />
    //                                 </a>
    //                                 <a href="https://apps.apple.com/in/app/kfc-india/id915824379" className="link">
    //                                     <img src="https://images.ctfassets.net/wtodlh47qxpt/em3mcMuAdXWlgucSJiTbS/d3ae7e51ed101d829e459355e255c47f/apple.svg?h=90&w=266&fm=webp&fit=fill" alt="" />
    //                                 </a>
    //                             </div>
    //                         </div>
    //                     </div>
    //                     <div className="row row-two">
    //                         <div className="Copy-right">
    //                             <div className="footer-copylink">
    //                                 <p className="copyright-text">
    //                                     "Copyright © KFC Corporation 2025 All rights reserved build pwa-2504-0-9_53cdc423"
    //                                 </p>
    //                             </div>
    //                         </div>
    //                         <div className="social-div">
    //                             <ul className="socail-icons">
    //                                 <li>
    //                                     <img src="https://images.ctfassets.net/wtodlh47qxpt/4ZHyPA2EeaoP3aqtNDriBA/463462a9c27b0aa585e12b21ce3766e0/Social_Insta_White.svg?h=60&w=60&fm=webp&fit=fill" alt="" className="inst" />
    //                                 </li>
    //                                 <li>
    //                                     <img src="https://images.ctfassets.net/wtodlh47qxpt/dKiu2meLcfz2DNwsg7nZw/7194830b1ba6f25b158a23d6b2c4752c/Social_Facebook_White.svg?h=60&w=60&fm=webp&fit=fill" alt="" className="face" />
    //                                 </li>
    //                                 <li>
    //                                     <img src="https://images.ctfassets.net/wtodlh47qxpt/78z9x0WwdkdXwGVK726EKX/6599ca34ec88e2a6f46d7d94ed85a8ad/Social_Twitter_White.svg?h=60&w=60&fm=webp&fit=fill" alt="" className="twit" />
    //                                 </li>
    //                             </ul>
    //                         </div>
    //                     </div>
    //                 </div>
    //             </div>
    //         </footer>
    // }
    import { Component } from "react";
import { footerData } from "../data";

class Footer extends Component{
  constructor(props){
    super(props)
  }
    render() {
    return (
      <>
        <footer id="footer">
          <div className="footer_container">

        
            <div className="footer_logo">
              <img
                src="https://images.ctfassets.net/wtodlh47qxpt/25FSYFuEtGct8NSrtpKe6d/b602f6fe0bf294e6a6dff5d7648bf594/KFC_Logo.svg?h=120&w=120&fm=webp&fit=fill"
                alt="KFC"
              />
            </div>

           {footerData.map(data => 
              <div className="footer_column">
              <h4>{data.title}</h4>
              <ul style={{listStyle:"none"}}>
                  {data.links.map(data => 
                    <li><p>{data}</p></li>
                  )}
              </ul>
              
            </div>

            )
           }
            
           <div className="footer_column location">
              <h4>Find a KFC</h4>
              <p>📍 Find a KFC</p>
            </div>

           
            <div className="footer_apps">
              <img
                src="https://images.ctfassets.net/wtodlh47qxpt/6BdZsyjLn64c06uCIE73d1/fb530f5d5231533b049463f6c7e8a2b1/google_play.svg?h=90&w=266&fm=webp&fit=fill"
                alt="Google Play"
              />
              <img
                src="https://images.ctfassets.net/wtodlh47qxpt/em3mcMuAdXWlgucSJiTbS/d3ae7e51ed101d829e459355e255c47f/apple.svg?h=90&w=266&fm=webp&fit=fill"
                alt="App Store"
              />
            </div>

          </div>

          
          <div className="footer_bottom">
            <p>
              Copyright © KFC Corporation 2025 All rights reserved
            </p>

            <div className="social_icons">
              <span>📷</span>
              <span>🐦</span>
              <span>📘</span>
            </div>
          </div>
        </footer>
      </>
    );
  }
} 
export default Footer