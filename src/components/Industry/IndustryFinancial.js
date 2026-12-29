import React from 'react'
import img1 from '../../assets/ind-6.png';
import charitiesBanner from "../../assets/industries-jamaica-panorama.png";

const IndustryFinancial = () => {
    return (
        <div className='min-height_tab'>
            <section
    className="background_blog"
    aria-labelledby="charities-heading"
    style={{ backgroundImage: `url(${charitiesBanner})` }}
>
    <div className="container blog_slider_head text-center">

        <h1 id="charities-heading" className="accent">
            Financial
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
                    <h2 class="accent font mb-3">Financial Industry </h2>
                    <p className='text_justify'>The financial industry in Jamaica, dealing with a wealth of sensitive financial information, demands a meticulous and adaptive data privacy strategy aligned with the Jamaica Data Protection Act, 2020, and other relevant financial regulations. United Consulting International recognizes the dynamic nature of financial data and tailors its approach to the unique challenges faced by financial institutions in Jamaica. Our strategies encompass the implementation of robust security measures, ensuring compliance not only with the Data Protection Act but also with sector-specific regulations. We focus on safeguarding customer information, securing financial transactions, and continuously adapting to emerging threats to maintain the highest level of data security.</p>
                </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default IndustryFinancial
