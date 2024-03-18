import React, { useState } from 'react'
// import car1 from '../../assets/assets/images/home_images/home_grid1.png'
import { BsCreditCardFill } from "react-icons/bs";
// import googlePay from '../../assets/assets/images/social_icons/google_pay.png'
// import cod from '../../assets/assets/images/social_icons/cod.png'
import skrill from '../../assets/skrill_logo.png'
// import TextInput from '../fields/TextInput';
import { Link } from 'react-router-dom';
import { MdDoubleArrow, MdPersonOutline } from 'react-icons/md';
import { Checkbox, FormControl, FormControlLabel, FormGroup, Radio, RadioGroup, TextField } from '@mui/material';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers-pro/AdapterDayjs';
import { FaPaypal } from "react-icons/fa6";
import { IoIosCard } from "react-icons/io";

import { FaGoogle } from "react-icons/fa";

const Index = () => {

    const [checked, setChecked] = useState(false);



    const [inputField, setInputField] = useState({
        payment: 'Card'
    })

    const handleChange = (event) => {
        setChecked(event.target.checked);
    };



    console.log(checked, "kkkk")

    const inputsHandler = (e) => {
        setInputField({ ...inputField, [e.target.name]: e.target.value })
    }


    const [isChecked, setIsChecked] = useState(false);

    const handleCheckboxChange = (event) => {
        setIsChecked(event.target.checked);
    };

    return (
        <div className='container py-5' >
            {/* <h2 className='font accentColor mt-2 mb-4' ><MdDoubleArrow />Payment Method</h2> */}
            {/* <div className='row' >
                <div className='col-md-7 pe-md-5 mb-4' >
                    <div className='card_ap card h-100 card_shodow1 '>
                        <div className='card-body'>
                            <div className='row'>
                                <div className='col-12'>
                                    <div class="mb-3 appointment">
                                        <label for="Name" className="form-label"> Name</label>
                                        <input type="text" className="form-control form-control" id="fullName" placeholder='Enter Name' />
                                    </div>
                                    <div className="mb-3 appointment">
                                        <label for="email" className="form-label">Email</label>
                                        <input type="email" className="form-control" id="email" placeholder='Enter Email' />
                                    </div>
                                    <div className="mb-3 appointment">
                                        <label for="phone" className="form-label">Phone</label>
                                        <input type="number" className="form-control" id="number" placeholder='1234567890' />
                                    </div>
                                </div>
                                <div className='mb-3 appointment'>
                                    <label for="date" className="form-label">Date</label>
                                    <LocalizationProvider dateAdapter={AdapterDayjs} >
                                        <DatePicker className='form-control date_input' />
                                    </LocalizationProvider>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
                <div className='col-md-5 mb-4' >
                    <div class="card h-100 card_shodow1 ">
                        <div class="card-header bg_data_ul  border-0">
                            <h3 className='font' >Payment </h3>
                        </div>
                        <div class="card-body">
                            <div class="row mb-0">
                                <dd class="col-sm-8">Per appointment charge</dd>
                                <dd class="col-sm-4 text-end">$60</dd>
                                <div className='my-3'>
                                    <FormGroup>
                                        <FormControlLabel control={<Checkbox
                                            checked={checked}
                                            onChange={handleChange}


                                        />} label="Book 1 hour free session" />
                                    </FormGroup>
                                </div>
                                {checked ? null :
                                    <>
                                        <h5 className='text-secondary ms-2 mt-4' >Payment Method</h5>

                                        <div onChange={inputsHandler} >
                                            <div>
                                                <div className='d-flex my-2 flex-row card px-4 py-2 justify-content-between align-items-center'>
                                                    <div>
                                                        <label htmlFor='paypal'>
                                                            <FaPaypal className="icon_payment" />
                                                            Skrill
                                                        </label>
                                                    </div>
                                                    <div>
                                                        <input
                                                            type="checkbox"
                                                            className="form-check-input"
                                                            id='paypal'
                                                            value="Paypal"
                                                            name="payment"
                                                            onChange={handleCheckboxChange}
                                                        />
                                                    </div>
                                                </div>
                                                {isChecked && (
                                                    <div className='my-3'>
                                                        <div className=' mb-3'>
                                                            <TextField
                                                                id="paypalEmail"
                                                                label="Enter Your Email Id"
                                                                variant="filled"
                                                                sx={{ width: "100%" }}
                                                                className='input_payment'
                                                            />
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </>
                                }
                    <div>
                        <Link type="button" class="mb-3 mt-1 text-white btn btn-warning px-4">Book</Link>
                    </div>
                            </div>
                           
                        </div>
                    </div>
                    
                </div>
            </div> */}
            <div className='row'>
                <div className='col-12'>
                    <div className='card card_shodow1 '>
                        <h3 className='font card-header  border-0  text-center bg_data_ul' >Details </h3>
                        <div className='card-body'>
                            <div className='row'>
                                <div className='col-md-6 mb-4'>
                                    <div class=" appointment">
                                        <label for="Name" className="form-label"> Name</label>
                                        <input type="text" className="form-control form-control" id="fullName" placeholder='Enter Name' />
                                    </div>
                                </div>
                                <div className='col-md-6 mb-4'>
                                    <div className=" appointment">
                                        <label for="email" className="form-label">Email</label>
                                        <input type="email" className="form-control" id="email" placeholder='Enter Email' />
                                    </div>
                                </div>
                                <div className='col-md-6 mb-4'>
                                    <div className=" appointment">
                                        <label for="phone" className="form-label">Phone</label>
                                        <input type="number" className="form-control" id="number" placeholder='1234567890' />
                                    </div>
                                </div>
                                <div className='col-md-6 mb-4'>
                                    <div className=' appointment'>
                                        <label for="date" className="form-label">Date</label>
                                        {/* <LocalizationProvider dateAdapter={AdapterDayjs} >
                                            <DatePicker className='form-control date_input' />
                                        </LocalizationProvider> */}
                                        <input type="date" className='form-control' />
                                    </div>
                                </div>
                                <div className='col-12 mt-3'>
                                    {/* <h3 className='font mb-3' >Payment </h3> */}
                                    <div className='row'>
                                        {/* <dd class="col-8 mb-3">Per appointment charge</dd>
                                        <dd class="col-4 mb-3 text-end">$60</dd> */}
                                        <div className='col-12'>
                                            <div className="form-check mb-3">
                                                <input
                                                    className="form-check-input input_check"
                                                    type="checkbox"
                                                    value=""
                                                    id="flexCheckDefault"
                                                    onChange={handleChange}
                                                />
                                                <label className="form-check-label" htmlFor="flexCheckDefault">
                                                    Book your one hour consultation
                                                </label>
                                            </div>
                                        </div>
                                        <div className='col-12'>
                                            <Link type="button" class="mb-3 mt-2 text-white btn btn-warning px-4" data-bs-toggle="modal" data-bs-target="#skrillModal">Book</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal fade " data-bs-backdrop="static" id="skrillModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h1 class="modal-title fs-5" id="exampleModalLabel">Payment </h1>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <div className='d-flex my-2 flex-row card px-4 py-2 justify-content-between align-items-center'>
                                <div>
                                    <label htmlFor='' className='d-flex align-items-center gap-2'>
                                      <img src={skrill}  className=' img-skrill'/>
                                       <span> Skrill</span>
                                    </label>
                                </div>
                                <div>
                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                      
                                        value=""
                                        name=""
                                        onChange={handleCheckboxChange}
                                    />
                                </div>
                            </div>
                            {isChecked && (
                                <div className='my-3'>
                                    <div className=' mb-3'>

                                        <TextField
                                            id="paypalEmail"
                                            placeholder="Enter Your Email Id"
                                            variant="filled"
                                            sx={{ width: "100%" }}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                        <div class="modal-footer">
                            {/* <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button> */}
                            <button type="button" class="btn btn-warning text-white" data-bs-dismiss="modal">Pay</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Index
