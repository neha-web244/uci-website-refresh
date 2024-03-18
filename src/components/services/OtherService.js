import React from 'react'
import { MdOutlineKeyboardDoubleArrowRight } from 'react-icons/md'
import { Link } from 'react-router-dom'

const OtherService = () => {
    return (
        <div className='mb-4' >
            <h3 className='text-black mb-4 text-center text-lg-start' >Other Service:</h3>
            <div >
                <div >
                    <Link className='text-black services-link' >
                        <p><MdOutlineKeyboardDoubleArrowRight className='accent' />THE OUTSOURCED DATA PROTECTION OFFICER SERVICE (‘ODPO’)</p>
                    </Link>
                </div>
                <div >
                    <Link className='text-black services-link' >
                        <p ><MdOutlineKeyboardDoubleArrowRight className='accent' />THE GENERAL SUPPORT, CONSULTING AND ADVISORY SERVICE (‘GSCA’)</p>
                    </Link>
                </div>
                <div >
                    <Link className='text-black services-link' >
                        <p ><MdOutlineKeyboardDoubleArrowRight className='accent' />DATA PRIVACY PROCESS RE-ENGINEERING & ALIGNMENT (DPRA)</p>
                    </Link>
                </div>
                <div >
                    <Link className='text-black services-link' >
                        <p ><MdOutlineKeyboardDoubleArrowRight className='accent' />THE CYBER SECURITY & TECHNICAL PRIVACY SERVICE (‘CSTP’)</p>
                    </Link>
                </div>
                <div >
                    <Link className='text-black services-link' >
                        <p ><MdOutlineKeyboardDoubleArrowRight className='accent' />ORGANISATIONAL EXECUTIVE PRIVACY TRAINING & DEVELOPMENT (‘OPTD’)</p>
                    </Link>
                </div>

            </div>
        </div>
    )
}

export default OtherService
