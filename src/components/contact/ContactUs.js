import React, { useState } from 'react';
import contactImg from '../../assets/contact-uci.avif';
import { RiBuilding4Line } from 'react-icons/ri';
import { MdOutlineEmail, MdOutlinePhoneInTalk } from 'react-icons/md';
import Swal from 'sweetalert2';


const ContactUs = () => {
    // const [isChecked, setIsChecked] = useState(false);
    const [isChecked, setIsChecked] = useState(false);
    const handleChange = (e) => {
        setIsChecked(e.target.checked);
    };

    const successAlert = () => {
        Swal.fire({
            // title: 'Good job!',  
            text: 'I willingly give my permission for the use of my information for the delivery of services to me, in compliance with applicable data protection laws.',
            icon: 'success',
            confirmButtonText: 'Yes',
            confirmButtonColor: '#72e128',

        });
    }
    const successAlert1 = () => {

        Swal.fire({
            // title: 'Good job!',  
            text: 'I willingly give my permission for the use of my information for the delivery of services to me, in compliance with applicable data protection laws.',
            icon: 'success',
            confirmButtonText: 'Yes',
            confirmButtonColor: '#72e128',

        });
    }
    // const handleChange = (e) => {
    //     setIsChecked(e.target.checked);
    // };
    return (

        <div>

            <div className="background-contactus">
                <div className="layer-contactus">
                    <div className='container my-auto' >
                        <h1 className='fs5-3 text-white text-center mb-3' >Contact Us</h1>
                        <div className='row gx-4' >
                            <div className='col-md-8 col-lg-6 mx-auto' >
                                <div className='contactus-form mx-auto p-3'>
                                    <div class="mb-3">
                                        <label for="fullName" className="form-label">Full Name</label>
                                        <input type="text" className="form-control" id="fullName" placeholder='Enter Full Name' />
                                    </div>
                                    <div className="mb-3">
                                        <label for="email" className="form-label">Email</label>
                                        <input type="email" className="form-control" id="email" placeholder='Enter Email' />
                                    </div>
                                    <div className="mb-2">
                                        <label for="message" className="form-label">Message</label>
                                        <textarea className="form-control" id="message" rows="3" placeholder='Enter Message' ></textarea>
                                    </div>
                                    <button type="button" className="mb-3 mt-1 text-white btn btn-warning" onClick={successAlert}>Send</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <div className='container my-6' >
                    <div className='row' >
                        <div className='col-md-7 col-lg-7'>
                            <div className='row'>
                                <div className='col-md-12 mb-4' >
                                    <div className='contactus-details' >
                                        <div className='contact-icon-ring mx-3' >
                                            <RiBuilding4Line className='contact-icon accent' />
                                        </div>
                                        <p className='contact-detail' >UNITED CONSULTING INTERNATIONAL LTD</p>
                                    </div>
                                </div>

                                <div className='col-md-12 mb-4' >
                                    <div className='contactus-details' >
                                        <div className='contact-icon-ring mx-3' >
                                            <MdOutlineEmail className='contact-icon accent' />
                                        </div>
                                        <p className='contact-detail ' >info@uciconsult.com</p>
                                    </div>
                                </div>
                                <div className='col-md-12 mb-4' >
                                    <div className='contactus-details' >
                                        <div className='contact-icon-ring mx-3' >
                                            <MdOutlinePhoneInTalk className='contact-icon accent' />
                                        </div>
                                        <p className='contact-detail' >(876) 239-1727</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='col-lg-5 col-md-5'>
                            <div className='card card_shodow1'>
                                <div className='card-body'>
                                    <div class="mb-3">
                                        <label for="" className="form-label"> Name</label>
                                        <input type="text" className="form-control-request " id="" placeholder='Enter Full Name' />
                                    </div>
                                    <div className="mb-3">
                                        <label for="" className="form-label">Contact</label>
                                        <input type="number" className="form-control-request " id="" placeholder='123 456 7890' />
                                    </div>
                                    {/* <div className='mb-3'>

                                        <div class="form-check">
                                            <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault" />
                                            <label class="form-check-label fs14" for="flexCheckDefault">
                                                I'm interested in discussing
                                            </label>
                                        </div>
                                    </div>
                                    <button type="button" className="mb-3 mt-1 text-white btn btn-warning" onClick={successAlert1}>Request a Callback</button> */}
                                    {/* <div className="mb-3">
                                        <div className="form-check mb-3">
                                            <input
                                                className="form-check-input input_check"
                                                type="checkbox"
                                                value=""
                                                id="flexCheckDefault"
                                                onChange={handleChange}
                                            />
                                            <label className="form-check-label fs14" htmlFor="flexCheckDefault">
                                                I'm interested in discussing
                                            </label>
                                        </div>
                                        <textarea class="form-control-request" placeholder="type..." id=""></textarea>
                                       
                                    </div>
                                    <button
                                            type="button"
                                            className=" mt-1 text-white btn btn-warning"
                                            onClick={successAlert1}
                                            disabled={!isChecked} // Disable button if isChecked is false
                                        >
                                            Request a Callback
                                        </button> */}
                                    <div className="mb-3">
                                        <div className="form-check mb-3">
                                            <input
                                                className="form-check-input input_check"
                                                type="checkbox"
                                                value=""
                                                id="flexCheckDefault"
                                                onChange={handleChange}
                                            />
                                            <label className="form-check-label fs14" htmlFor="flexCheckDefault">
                                                I'm interested in discussing
                                            </label>
                                        </div>
                                        {isChecked && (
                                            <textarea
                                                className="form-control-request"
                                                placeholder="type..."
                                                id=""
                                            ></textarea>
                                        )}
                                    </div>
                                    <button
                                        type="button"
                                        className=" mt-1 text-white btn btn-warning"
                                        onClick={successAlert1}
                                        disabled={!isChecked} // Disable button if isChecked is false
                                    >
                                        Request a Callback
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContactUs
