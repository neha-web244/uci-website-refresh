import React from 'react'
import img1 from '../../assets/ind-5.png';
import charitiesBanner from "../../assets/industries-jamaica-panorama.png";
const IndustryPrivate = () => {
  return (
    <div className='min-height_tab'>
            <section
    className="background_blog"
    aria-labelledby="charities-heading"
    style={{ backgroundImage: `url(${charitiesBanner})` }}
>
    <div className="container blog_slider_head text-center">

        <h1 id="charities-heading" className="accent">
            Private Sector Organisations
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
                    <h2 class="accent font mb-3">Private Sector Organisations  </h2>
                    <p className='text_justify'> Private sector organisations in Jamaica, handling diverse sensitive data, are required to comply with the Jamaica Data Protection Act, 2020, among other regulations. United Consulting International recognizes the unique data management needs of the private sector and customizes its data privacy solutions accordingly. Our services include implementing robust data protection strategies, ensuring adherence to legal standards, and safeguarding the privacy of customer and corporate information. We focus on securing data integrity, supporting business operations with compliant data practices, and continuously updating our approaches to align with the latest data protection laws and industry-specific requirements.</p>
                </div>
                    </div>
                </div>
            </div>
        </div>
  )
}

export default IndustryPrivate
