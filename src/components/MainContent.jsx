import React, { useContext } from 'react'
import { FaMicrophone, FaUserCircle } from 'react-icons/fa'
import { FaCompass } from "react-icons/fa";
import { FaCode, FaLightbulb, FaMessage } from 'react-icons/fa6';
import { IoMdSend } from 'react-icons/io';
import { MdAddPhotoAlternate } from "react-icons/md";
import { Context } from '../context/Context';


const MainContent = () => {
    const {
        onSent, recentPrompt, showResult, loading, resultData, input, setInput

    } = useContext(Context)
    return (
        <div className='flex-1 min-h-screen pb[15vh] relative'>
            <div className='flex items-center justify-between text-xl p-5 text-slate-700'>
                <p>Gemini</p>
                <FaUserCircle />
            </div>
            <div className='max-w-[900px] mx-auto'>
                {!showResult ? <> <div className='my-12 text-[56px] text-slate-500 font-semibold p-5'>
                    <p>
                        <span className='bg-gradient-to-r from-[#368ddd] to-[#ff5546] bg-clip-text text-transparent'>Hello Sudhanshu</span>
                    </p>
                    <p className='text-gray-400'>How can I help you today?</p>
                </div>
                    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-5'>
                        <div className='h-[200px] p-4 bg-gray-200 rounded-lg hover:bg-gray-300 relative cursor-pointer'>
                            <p className='text-slate-700 text-lg'>Suggest top 10 books on Artificial Intelligence.</p>

                            <FaCompass className=' text-4xl p-1 absolute bottom-2 right-2' />
                        </div>
                        <div className='h-[200px] p-4 bg-gray-200 rounded-lg hover:bg-gray-300 relative cursor-pointer'>
                            <p className='text-slate-700 text-lg'> What is loop in JavaScript?</p>

                            <FaLightbulb className=' text-4xl p-1 absolute bottom-2 right-2' />
                        </div>
                        <div className='h-[200px] p-4 bg-gray-200 rounded-lg hover:bg-gray-300 relative cursor-pointer'>
                            <p className='text-slate-700 text-lg'>IMDB rating of Attack On Titan.</p>

                            <FaMessage className=' text-4xl p-1 absolute bottom-2 right-2' />
                        </div>
                        <div className='h-[200px] p-4 bg-gray-200 rounded-lg hover:bg-gray-300 relative cursor-pointer'>
                            <p className='text-slate-700 text-lg'>Use of Arrow function in JavaScript.</p>

                            <FaCode className=' text-4xl p-1 absolute bottom-2 right-2' />
                        </div>
                    </div>  </> : (<div className='py-0 px[5%] max-h-[70vh] overflow-y-scroll'>
                        <div className='my-10 mx-0 flex items-center gap-5'>
                            <FaUserCircle className='text-3xl' />
                            <p>{recentPrompt}</p>
                        </div>
                        <div className=' flex items-start gap-5'>
                            <img src="https://brandlogos.net/wp-content/uploads/2025/03/gemini_icon-logo_brandlogos.net_bqzeu.png" alt="gemini" className='w-8 rounded-[50%]' />
                            {
                                loading ?
                                    <div className="w-full flex flex-col gap-2  ">
                                        <hr className="  rounded-md border-none bg-gray-200 bg-gradient-to-r from-[#81cafe] via-[#ffffff] to-[#81cafe] p-4 animate-scroll-bg " />

                                        <hr className="  rounded-md border-none bg-gray-200 bg-gradient-to-r from-[#81cafe] via-[#ffffff] to-[#81cafe] p-4 animate-scroll-bg" />

                                        <hr className="  rounded-md border-none bg-gray-200 bg-gradient-to-r from-[#81cafe] via-[#ffffff] to-[#81cafe] p-4 animate-scroll-bg" />


                                    </div> :
                                    <div className='bg-gray-200 p-5 rounded-lg'>
                                        <p dangerouslySetInnerHTML={{ __html: resultData }} className="text-lg font-[400] leading-[1.8]"></p>
                                    </div>
                            }

                        </div>
                    </div>)}
                <div className='absolute bottom-0 w-full max-w-[900px] px-5 mx-auto mt-5 '>
                    <div className='flex items-center justify-between gap-20 bg-gray-200 py-2 px-5 rounded-full '>
                        <input value={input}
                            onChange={(e) => setInput(e.target.value)}
                            type="text" placeholder='Enter a prompt here....'
                            className='flex-1 bg-transparent border-none outline-none p-2 text-lg'


                        />
                        <div className='flex gap-4 item-center'>
                            <MdAddPhotoAlternate className='text-2 xl cursor-pointer' />
                            <FaMicrophone className='text-2xl cursor-pointer' />
                            <IoMdSend onClick={() => onSent(input)} className='text-2xl cursor-pointer'

                            />

                        </div>

                    </div>

                    <p className='text-sm my-4 mx-auto font-[500] text-center text-slate-600'>
                        Gemini may display inaccurate info, including about people, so double-check its responses.
                    </p>

                </div>
            </div>
        </div>
    )
}

export default MainContent