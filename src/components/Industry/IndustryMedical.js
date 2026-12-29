import React from 'react'
import img1 from '../../assets/ind-2.png';
import charitiesBanner from "../../assets/industries-jamaica-panorama.png";
const IndustryMedical = () => {
    return (
        <div className='min-height_tab'>
            <section
    className="background_blog"
    aria-labelledby="charities-heading"
    style={{ backgroundImage: `url(${charitiesBanner})` }}
>
    <div className="container blog_slider_head text-center">

        <h1 id="charities-heading" className="accent">
            Medical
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
                            <h2 class="accent font mb-3">Medical Industry </h2>
                            <p className='text_justify'>In the Jamaican medical field, the privacy and security of patient information are paramount, aligning with the Jamaica Data Protection Act, 2020 and other relevant healthcare legislation. United Consulting International acknowledges the intricacies of healthcare data and tailors its data privacy approach to meet the unique demands of the medical industry in Jamaica. Our strategies encompass the implementation of stringent security measures, ensuring compliance not only with the Data Protection Act but also with sector-specific regulations. We prioritize the confidentiality of patient records, establish secure data transmission channels, and provide ongoing training to healthcare staff to uphold the highest standards of data protection.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default IndustryMedical
