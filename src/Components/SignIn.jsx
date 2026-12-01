import React, { useContext } from 'react';
import { AuthContext } from './Context/AuthContext';
import js from '@eslint/js';

const SignIn = () => {
    const { signInUser } = useContext(AuthContext)
    const handleSignin = e => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;

        signInUser(email, password)
            .then(result => {
                console.log(result.user)

                const singInInfo = {
                    email,
                    lastSignInTime: result.user?.metadata?.lastSignInTime
                }

                fetch('https://coffee-store-server-theta-lilac.vercel.app/users', {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(singInInfo)
                }
                )
                    .then(res => res.json())
                    .then(data => {
                        console.log(data)
                    })

            }).catch(error => {
                console.log(error)
            })

    }
    return (
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl mx-auto my-20">
            <h1 className="text-5xl font-bold text-center">Sign In Now</h1>
            <div className="card-body">
                <form onSubmit={handleSignin} className="fieldset">

                    <label className="label">Email</label>
                    <input name='email' type="email" className="input" placeholder="Email" />
                    <label className="label">Password</label>
                    <input type="password" className="input" name='password' placeholder="Password" />
                    <div><a className="link link-hover">Forgot password?</a></div>
                    <button className="btn btn-neutral mt-4">Sign In</button>
                </form>
            </div>
        </div>
    );
};

export default SignIn;