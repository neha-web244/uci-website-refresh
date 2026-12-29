import React from 'react';
import img from '../../assets/Banner_industry.webp';
import img1 from '../../assets/ind-1.png';
import charitiesBanner from "../../assets/industries-jamaica-panorama.png";
const IndustryPages = () => {
    return (
        <div className='min-height_tab'>
           <section
    className="background_blog"
    aria-labelledby="charities-heading"
    style={{ backgroundImage: `url(${charitiesBanner})` }}
>
    <div className="container blog_slider_head text-center">

        <h1 id="charities-heading" className="accent">
            Education
        </h1>

    </div>
</section>
            <div className='container py-5'>
                <div className='row'>
                    <div className='col-md-3 col-xxl-2 align-items-center col-md-3 d-flex justify-content-center mb-4 mb-md-0'>
                        <div className='bg-warning-ind'>
                            <img src={img1}  className='img_ind'/>
                        </div>
                    </div>
                    <div className='col-md-9 col-xxl-10'>
                        <div className='industry_content '>
                            <h2 class="accent font mb-3">Education Industry  </h2>
                            <p className='text_justify'>Educational institutions in Jamaica, entrusted with vast amounts of sensitive student and staff data, require a nuanced approach to data privacy, adhering to the Jamaica Data Protection Act, 2020. Our tailored strategy involves implementing robust systems and protocols to safeguard student records, academic information, and other sensitive data, aligning closely with the provisions outlined in the Act. We ensure strict adherence to the Act's regulations, prioritizing the secure processing of personal information while maintaining the efficiency of educational operations.</p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default IndustryPages;
