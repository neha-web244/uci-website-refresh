import React from 'react'
import img1 from '../../assets/ind-4.png';
import charitiesBanner from "../../assets/industries-jamaica-panorama.png";
const IndustryPublic = () => {
    return (
        <div className='min-height_tab'> 
            <section
    className="background_blog"
    aria-labelledby="charities-heading"
    style={{ backgroundImage: `url(${charitiesBanner})` }}
>
    <div className="container blog_slider_head text-center">

        <h1 id="charities-heading" className="accent">
            Public Sector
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
                            <h2 class="accent font mb-3">Public Sector Entities  </h2>
                            <p className='text_justify'>Public sector entities in Jamaica, managing a diverse range of sensitive information, must adhere to the Jamaica Data Protection Act, 2020, and other relevant legislations governing government operations. United Consulting International acknowledges the complexities and responsibilities associated with data handling in the Jamaican public sector and tailors its data privacy approach accordingly. Our strategies include the implementation of comprehensive data protection measures, ensuring compliance with the Data Protection Act and sector-specific regulations, and maintaining the confidentiality of public data. We prioritize the security and privacy of citizen information, support government operations with secure data handling practices, and adapt our strategies to the evolving regulatory framework established by the Data Protection Act and other relevant legislations.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default IndustryPublic
