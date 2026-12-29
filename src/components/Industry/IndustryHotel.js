import React from 'react'
import img1 from '../../assets/ind-3.png';
import charitiesBanner from "../../assets/industries-jamaica-panorama.png";

const IndustryHotel = () => {
  return (
    <div className='min-height_tab'>
            <section
    className="background_blog"
    aria-labelledby="charities-heading"
    style={{ backgroundImage: `url(${charitiesBanner})` }}
>
    <div className="container blog_slider_head text-center">

        <h1 id="charities-heading" className="accent">
            Hotel and Tourism
        </h1>

    </div>
</section>
            <div className='container py-5'>
                
                <div className='row'>
                    <div className='col-md-3 col-xxl-2 align-items-center col-md-3 d-flex justify-content-center mb-4 mb-md-0'>
                        <div className='bg-warning-ind'>
                            <img src={img1} className='img_ind' />
                        </div>
                    </div>
                    <div className='col-md-9 col-xxl-10'>
                    <div className='industry_content'>
                    <h2 class="accent font mb-3">Hotel and Tourism Industry  </h2>
                    <p className='text_justify'>In the Jamaican hotel and tourism industry, where customer trust is paramount, a robust data privacy strategy aligned with the Jamaica Data Protection Act, 2020, and relevant regulations for the hospitality sector is essential. United Consulting International recognizes the unique challenges faced by organizations in this sector and tailors its approach accordingly. Our strategies encompass the implementation of stringent security measures to safeguard guest information, secure financial transactions, and ensure compliance not only with the Data Protection Act but also with sector-specific regulations. We focus on creating a secure environment that promotes customer confidence, respects individual privacy rights, and upholds the reputation of organizations in the hospitality and tourism sector in Jamaica.</p>
                </div>
                    </div>
                </div>
            </div>
        </div>
  )
}

export default IndustryHotel
