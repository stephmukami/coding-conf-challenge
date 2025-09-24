import React from 'react'
import { useState, useEffect } from 'react'
import { CloudUpload, Radius, Info } from 'lucide-react'
import { useNavigate } from 'react-router'

function Home() {
  const [registrationDetails, setRegistrationDetails] = useState({
    avatar: '',
    full_name: '',
    email: '',
    github_username: ''
  })

  const handleInputChange = (e) => {
    e.preventDefault()
    const { name, value } = e.target

    setRegistrationDetails((prev) =>
    ({
      ...prev,
      [name]: value

    }
    ))
  }

  const navigate = useNavigate()

  return (
    <>
      <div className='parent w-screen h-screen gradient-background p-5  font-display mt-2 text-primary-white flex flex-col items-center'>

        <div className="flex items-center space-x-3 mb-[2rem] mt-2">
          <div>
            <Radius className='text-brand-orange' />
          </div>
          <div>
            <h3 className="text-primary-white text-center text-2xl font-bold ">Coding Conf</h3>
          </div>

        </div>
        <h3 className="text-primary-white text-center text-3xl font-bold font-heading mb-4">Your Journey to Coding Conf <br /> 2025 Starts Here !</h3>


        <div className=" mb-3">
          <p className='font-body text-gray-300 font-light mb-3 text-center'>Secure your spot at next year's biggest coding conference.</p>
        </div>

        <div className="form-container text-primary-white ">

          <form action="" className='w-[23rem] p-3 flex flex-col justify-center'>

            <div className='mb-5'>
           <h4 className='mb-1'>Upload Avatar</h4>
<div className='glass-effect w-full rounded-md min-h-[8rem] p-4 flex flex-col items-center justify-center border-2  border-dashed border-gray-300 cursor-pointer'>
  <label htmlFor="avatar" className="flex flex-col items-center justify-center w-full h-full cursor-pointer">
    <div className="w-[3rem] h-[3rem] rounded-lg glass-effect border flex items-center justify-center m-2">
      <CloudUpload className='text-brand-orange h-8 w-8' />
    </div>
    <p className="text-gray-400 text-sm">Drag and drop or click to upload</p>
  </label>

  <input
    type="file"
    id="avatar"
    name="avatar"
    className="hidden"
    onChange={handleInputChange}
  />
</div>

              <div className='flex items-center space-x-2 mt-2'>
                <div>
                  <Info  className='text-gray-400 w-4 h-4'/>
                </div>
                <div>
                  <h4 className='text-sm  text-gray-400'>Upload your photo (JPG PNG, max size: 5mb)</h4>
                </div>
              </div>


            </div>

            <div className='mb-5'>
              <h4 className='mb-1'>Full Name</h4>
              <div>
                <input
                  type="text"
                  placeholder=''
                  className='glass-effect w-full rounded-md h-[2.7rem]'
                  id="full_name"
                  name='full_name'
                  value={registrationDetails.full_name}
                  onChange={handleInputChange}
                />
              </div>

            </div>

            <div className='mb-5'>
              <h4 className='mb-1'>Email Address</h4>
              <div>
                <input
                  type="email"
                  placeholder=''
                  className='glass-effect w-full rounded-md h-[2.7rem]'
                  id="email"
                  name='email'
                  value={registrationDetails.email}
                  onChange={handleInputChange}
                />
              </div>

            </div>

            <div className='mb-5'>
              <h4 className='mb-1'>GitHub Username</h4>
              <div className='rounded-sm '>
                <input
                  type="text"
                  placeholder='@yourusername'
                  className='glass-effect w-full rounded-md h-[2.7rem] placeholder:text-center'
                  id="github_username"
                  name='github_username'
                  value={registrationDetails.github_username}
                  onChange={handleInputChange}
                />
              </div>

            </div>



            <button onClick={ ()=>navigate("/confirm")} className='bg-brand-orange  cursor-pointer hover:font-bold hover:text-black text-brand-purple font-bold rounded-md h-[2.3rem]'>Generate My Ticket</button>
          </form>
        </div>



      </div>

    </>
  )
}

export default Home
