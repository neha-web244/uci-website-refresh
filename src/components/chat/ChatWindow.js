import React, { useState } from 'react'
import { IoIosArrowUp } from 'react-icons/io';
import { IoSend } from "react-icons/io5";
import userimg from '../../assets/user-icon.avif'



const ChatWindow = () => {
    const [chatVisible, setChatVisible] = useState(false)



    const toggleMenu = () => {
        setChatVisible(!chatVisible)
    }


    return (
        <div>
            <div id='chat-box' className={chatVisible ? '#chat-box active' : null}  >
                <div className='chat-button' >
                    <p className='m-0 ' onClick={toggleMenu} > <IoIosArrowUp id='chat-icon' className={chatVisible ? '#chat-icon active' : null} />Have a query?</p>
                </div>

                <div className='chat-body' >
                    <div>

                        <div className='chat-my d-flex flex-row justify-content-end align-items-baseline' >
                            <div>
                                <p className='chat-msg m-0' >
                                    hello im a vary long text message
                                </p>
                                <p className='text-secondary text-end chat-time' >04:53 PM</p>
                            </div>
                            <div>
                                <img src={userimg} className='userChat-icon' />
                            </div>
                        </div>


                        <div className='chat-my d-flex flex-row justify-content-end align-items-baseline' >
                            <div>

                                <p className='chat-msg m-0' >
                                    hello im a vary long text message hello im a vary long text message hello im a vary long text message hello im a vary long text message hello im a vary long text message
                                </p>
                                <p className='text-secondary text-end chat-time' >04:53 PM</p>
                            </div>
                            <div>
                                <img src={userimg} className='userChat-icon' />
                            </div>
                        </div>

                        <div className='d-flex flex-row-reverse justify-content-end chat-my align-items-baseline' >
                            <div>

                                <p className='chat-msg m-0 bg-gray text-white' >
                                    hello im a vary long text
                                </p>
                                <p className='text-secondary text-start chat-time' >04:53 PM</p>
                            </div>
                            <div>
                                <img src={userimg} className='userChat-icon' />
                            </div>
                        </div>

                        <div className='d-flex flex-row-reverse justify-content-end chat-my align-items-baseline' >
                            <div>

                                <p className='chat-msg m-0 bg-gray text-white' >
                                    hello im a vary long text
                                </p>
                                <p className='text-secondary text-start chat-time' >04:53 PM</p>

                            </div>
                            <div>
                                <img src={userimg} className='userChat-icon' />
                            </div>
                        </div>




                        <div className='chat-my d-flex flex-row justify-content-end align-items-baseline' >
                            <div>
                                <p className='chat-msg m-0' >
                                    hii !!
                                </p>
                                <p className='text-secondary text-end chat-time' >04:53 PM</p>

                            </div>
                            <div>
                                <img src={userimg} className='userChat-icon' />
                            </div>
                        </div>

                    </div>
                </div>

                <div className='chat-footer' >
                    <div class="input-group input-group-sm rounded-4 dark">
                        <input type="text" id="inputGroup-sizing-sm" class="form-control chat-input ms-3" placeholder="Enter a message" />
                        <button class="btn sent-btn" type="button" id="button-addon2"><IoSend className='sent-icon' /></button>
                    </div>
                </div>
            </div>

           
        </div>

    )
}

export default ChatWindow
