import React, { useState, useEffect } from 'react'
import { IoIosArrowUp } from 'react-icons/io';
import { IoSend } from "react-icons/io5";
import userimg from '../../assets/user-icon.avif'
import Alert from '@mui/material/Alert';
import io from 'socket.io-client';



const ChatWindow = () => {
    const [chatVisible, setChatVisible] = useState(false)


     // prateek
     const [message, setMessage] = useState('');
     const [username, setUsername] = useState('');
     const [senderID, setSenderID] = useState('');
 
     // Establish Socket.IO connection
     useEffect(() => {
         const socket = io('http://192.168.0.239:3000'); // Replace with your server URL
         return () => {
             socket.disconnect();
         };
     }, []);

    const toggleMenu = () => {
        setChatVisible(!chatVisible)
    }


    // chat
  

    useEffect(() => {
        const storedID = localStorage.getItem('senderID');
        if (storedID) {
            setSenderID(storedID);
        } else {
            const newSenderID = generateSenderID();
            setSenderID(newSenderID);
            localStorage.setItem('senderID', newSenderID);
        }
    }, []);

    // Function to generate a random ID
    function generateSenderID() {
        let result = '';
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const charactersLength = characters.length;
        for (let i = 0; i < 10; i++) {
            result += characters.charAt(Math.floor(Math.random() * charactersLength));
        }
        return result;
    }

 



    // name input
    const [inputValue, setInputValue] = useState('');
    const [inputSaved, setInputSaved] = useState(false);
    const [placeholder, setPlaceholder] = useState('Please enter your name');

    const handleInputChange = (event) => {
        setInputValue(event.target.value);
    };

    const handleButtonClick = () => {
        if (!inputSaved) {
            // Save the input value to local storage
            localStorage.setItem('userName', inputValue);
            setInputValue('');
            setInputSaved(true);
            setPlaceholder('Enter a message');
        }
        if (message.trim() !== '') {
            console.log("79")
            // Emit 'send_message' event to the server with senderId, username, and message
            socket.emit('send_message', { senderID, username, message });
            setMessage('');
        }
    };



   

    return (
        <div>
            <div id='chat-box' className={chatVisible ? '#chat-box active' : null}  >
                <div className='chat-button' >
                    <p className='m-0 ' onClick={toggleMenu} > <IoIosArrowUp id='chat-icon' className={chatVisible ? '#chat-icon active' : null} />Have a query?</p>
                </div>

                <div className='chat-body' >
                    {/* {inputSaved ? null : <div className='px-2'><Alert severity="info">{placeholder}</Alert></div>} */}
                    {inputSaved ? null : <div className='px-2'><Alert severity="info">{placeholder}</Alert></div>}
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
                    {/* <div className='mb-5'>
                        <h5> {senderID}</h5>
                    </div> */}
                </div>

                {/* <div className='chat-footer' >
                    <div class="input-group input-group-sm rounded-4 dark">
                        <input type="text" id="inputGroup-sizing-sm" class="form-control chat-input ms-3" placeholder="Enter a message" />
                        <button class="btn sent-btn" type="button" id="button-addon2"><IoSend className='sent-icon' /></button>
                    </div>
                </div> */}
               
                <div className='chat-footer'>
                    <div className="input-group input-group-sm rounded-4 dark">
                        <input
                            type="text"
                            id="inputGroup-sizing-sm"
                            className="form-control chat-input ms-3"
                            placeholder={placeholder}
                            value={inputValue}
                            onChange={handleInputChange}
                        />
                        <button
                            className="btn sent-btn"
                            type="button"
                            id="button-addon2"
                            onClick={handleButtonClick}
                        >
                            <IoSend className='sent-icon' />
                        </button>
                    </div>
                </div>
            </div>


        </div>

    )
}

export default ChatWindow
