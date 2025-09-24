import React from 'react'
import { useNavigate } from 'react-router'

import { Ticket, Radius } from 'lucide-react'
function Confirmation() {
    const navigate = useNavigate()
    return (
        <div className='parent w-screen h-screen gradient-background p-5  font-display mt-2 text-primary-white flex flex-col items-center'>

            <div className='flex justify-end w-screen p-6'>
                <button onClick={() => navigate("/")} className=' cursor-pointer text-white border p-1 rounded-sm w-[5rem] font-bold  border-white hover:bg-white hover:text-brand-purple '>Back</button>
            </div>

            <h3 className='text-4xl mb-2 font-bold'>Congrats,
                <span className='gradient-text-background ml-3 mr-1'>
                    Jonatan Kristoff
                </span>
                !
            </h3>
            <h3 className='text-4xl mb-9'>Your ticket is ready.</h3>

            <p className='text-sm mb-6'>
                We've emailed your ticket to
                <span className='text-brand-orange mr-1 ml-1'>jonatan.kristof.com</span>
                and will send updates to follow up on the event
            </p>



            {/* Ticket container */}
            <div className="relative flex w-[350px] h-[180px] rounded-2xl glass-effect shadow-lg overflow-hidden">
                {/* Left content */}
                <div className="flex flex-col justify-between p-4 w-[70%]">
                    {/* Event details */}
                    <div>
                        <div className="flex items-center  mb-2 gap-2 text-white font-semibold">
                            <Radius className='text-brand-orange' />
                            <span className="text-orange-400"></span> Coding Conf
                        </div>
                        <p className="text-gray-300 text-xs">
                            {new Date(Date.now()).toLocaleString("en-US", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                                hour12: true,
                            })}
                            • Seattle, TX</p>
                    </div>

                    {/* User info */}
                    <div className="flex items-center gap-3">
                        <img
                            src="https://i.pravatar.cc/40?img=7"
                            alt="avatar"
                            className="w-10 h-10 rounded-lg"
                        />
                        <div>
                            <p className="text-white font-medium">Jonatan Kristof</p>
                            <p className="text-gray-400 text-xs">@jonatan.kristof</p>
                        </div>
                    </div>
                </div>

                {/* Right stub */}
                <div className="flex items-center justify-center w-[30%] border-l border-dashed border-gray-500">
                    <span className="text-gray-400 text-xs -rotate-90 tracking-widest">
                        001099
                    </span>
                </div>

                {/* Ticket notches */}
                <div className="absolute top-8 -right-3 w-6 h-6 glass-effect rounded-full"></div>
                <div className="absolute bottom-8 -right-3 w-6 h-6 glass-effect rounded-full"></div>
            </div>
        </div>


    )
}

export default Confirmation
