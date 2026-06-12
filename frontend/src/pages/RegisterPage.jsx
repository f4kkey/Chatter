import React, { useState } from 'react'
import BorderAnimateContainer from '../components/BorderAnimateContainer'
import { MessageCircleIcon, LockIcon, MailIcon, UserCircle2Icon, LoaderIcon } from 'lucide-react'
import { Link } from 'react-router'
import { useRegisterMutation } from '../hooks/useAuthQueries'
function RegisterPage() {
    const [formData, setFormData] = useState({ fullName: "", email: "", password: "" })
    const { mutate: register, isPending: isRegistering } = useRegisterMutation()
    const handleSubmit = (e) => {
        e.preventDefault();
        register(formData)
    };

    return (
        <div className="relative w-full max-w-md flex items-center justify-center p-4 bg-slate-900">
            <BorderAnimateContainer>
                <div className=' w-full flex flex-col p-8 flex justify-center max-w-md'>
                    <div className="text-center mb-8">
                        <MessageCircleIcon className='w-12 h-12 mx-auto text-slate-400 mb-4' />
                        <h1 className='text-4xl font-bold text-slate-400 mb-2'>Chatter</h1>
                        <h2 className='text-2xl font-bold text-slate-200 mb-2'>Create Account</h2>

                    </div>

                    <form onSubmit={handleSubmit} className='space-y-6'>
                        <div>
                            <label className='auth-input-label'>Full name </label>
                            <div className='relative'>
                                <UserCircle2Icon className='auth-input-icon' />
                                <input type="text"
                                    value={formData.fullName}
                                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                    className='input'
                                    placeholder='John Doe'
                                />
                            </div>
                        </div>
                        <div>
                            <label className='auth-input-label'>Email </label>
                            <div className='relative'>
                                <MailIcon className='auth-input-icon' />
                                <input type="text"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className='input'
                                    placeholder='johndoe@gmail.com'
                                />
                            </div>
                        </div>

                        <div>
                            <label className='auth-input-label'>Password </label>
                            <div className='relative'>
                                <LockIcon className='auth-input-icon' />
                                <input type="password"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    className='input'
                                    placeholder='Enter your password'
                                />
                            </div>
                        </div>
                        <button className='auth-btn' type='submit' disabled={isRegistering}>
                            {
                                isRegistering ? (
                                    <LoaderIcon className='w-full h-5 animate-spin text center' />
                                ) : (
                                    "Create account"
                                )
                            }
                        </button>
                    </form>

                    <div className='mt-6 text-center'>
                        <Link to="/login" className='auth-link'>
                            Already have an account? Login
                        </Link>
                    </div>
                </div>
            </BorderAnimateContainer>
        </div >
    )
}

export default RegisterPage
