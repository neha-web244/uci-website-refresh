import React from 'react'
import { BsPersonVcard } from 'react-icons/bs'
import { FaHandHoldingMedical, FaHome, FaPhone } from 'react-icons/fa'
import { ImCreditCard } from 'react-icons/im'
import { IoMdFingerPrint } from 'react-icons/io'
import { MdMailOutline } from 'react-icons/md'

const DataProcessed = () => {
    return (
        <div className='d-flex flex-column justify-content-center align-items-center' >
            <h3 className='text-black' >Types of data processed include:</h3>
            <div >
                <div className='d-flex align-items-center gap-sm-4 my-3' >
                    <div className="data-process-icon me-2 me-sm-0" >
                        <ImCreditCard className='icon-small' />
                    </div>
                    <p className='text-black' >Bank and credit card details</p>
                </div>
                <div className='d-flex align-items-center gap-sm-4 my-3' >
                    <div className="data-process-icon me-2 me-sm-0" >
                        <MdMailOutline className='icon-small' />
                    </div>
                    <p className='text-black' >Email addresses</p>
                </div>
                <div className='d-flex align-items-center gap-sm-4 my-3' >
                    <div className="data-process-icon me-2 me-sm-0" >
                        <FaPhone className='icon-small' />
                    </div>
                    <p className='text-black' >Phone numbers</p>
                </div>
                <div className='d-flex align-items-center gap-sm-4 my-3' >
                    <div className="data-process-icon me-2 me-sm-0" >
                        <FaHome className='icon-small' />
                    </div>
                    <p className='text-black' >Homes addresses</p>
                </div>
                <div className='d-flex align-items-center gap-sm-4 my-3' >
                    <div className="data-process-icon me-2 me-sm-0" >
                        <BsPersonVcard className='icon-small' />
                    </div>
                    <p className='text-black' >Names</p>
                </div>
                <div className='d-flex align-items-center gap-sm-4 my-3' >
                    <div className="data-process-icon me-2 me-sm-0" >
                        <IoMdFingerPrint className='icon-small' />
                    </div>
                    <p className='text-black' >Biometric data</p>
                </div>
                <div className='d-flex align-items-center gap-sm-4 my-3' >
                    <div className="data-process-icon me-2 me-sm-0" >
                        <FaHandHoldingMedical className='icon-small' />
                    </div>
                    <p className='text-black' >Medical information</p>
                </div>
            </div>
        </div>
    )
}

export default DataProcessed
