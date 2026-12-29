import React from 'react'
import img1 from '../../assets/ind-7.png';
import charitiesBanner from "../../assets/industries-jamaica-panorama.png";

const IndustryCharities = () => {
    return (
        <div className='min-height_tab'>
            
               <section
    className="background_blog"
    aria-labelledby="charities-heading"
    style={{ backgroundImage: `url(${charitiesBanner})` }}
>
    <div className="container blog_slider_head text-center">

        <h1 id="charities-heading" className="accent">
            Charities/Churches (Non-profit Organizations)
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
                    <div className='industry_content '>
                    <h2 class="accent font mb-3">Charities/Churches (Non-profit Organizations)
                         </h2>
                    <p className='text_justify'>Non-profit organizations in Jamaica, handling a diverse range of sensitive information, including donor records and financial data, must adhere to the Jamaica Data Protection Act, 2020, and relevant regulations governing non-profit entities. United Consulting International understands the importance of maintaining donor trust and tailors its data privacy approach to address the unique requirements of non-profit entities in Jamaica. Our strategies include implementing robust security measures to protect donor confidentiality, ensuring compliance with the Data Protection Act, and providing guidance on ethical data handling practices. We aim to create a secure environment that instills confidence in donors while respecting the principles of transparency and accountability.</p>
                </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default IndustryCharities
