import React, { useContext } from 'react';
import { AuthContext } from './Context/AuthContext';
import Swal from 'sweetalert2';

const SignUp = () => {
  const { createUser } = useContext(AuthContext);
  console.log(createUser)

  const handleSignup = e => {
    e.preventDefault();

    const form = e.target;

    const formData = new FormData(form);
    const { email, password, ...rest } = Object.fromEntries(formData.entries());



    console.log(email, password,)

    createUser(email, password)
      .then(result => {
        console.log(result.user);

        const userProfile = {
          email,
          ...rest,
          createTime : result.user.metadata.creationTime,
          lastSigninTime: result.user.metadata.lastSignInTime
        }

        fetch('https://coffee-store-server-theta-lilac.vercel.app/users', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(userProfile)
        })
          .then(res => res.json())
          .then(data => {
            if (data.insertedId) {
              Swal.fire({
                position: "top-end",
                icon: "success",
                title: "Your work has been saved",
                showConfirmButton: false,
                timer: 1500
              });
            }
          })


      }).catch(error => {
        console.log(error)
      })

  }
  return (

    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl mx-auto my-20">
      <h1 className="text-5xl font-bold text-center">Sign Up Now</h1>
      <div className="card-body">
        <form onSubmit={handleSignup} className="fieldset">
          <label className="label">Name</label>
          <input name='name' type="text" className="input" placeholder="Name" />
          <label className="label">Address</label>
          <input name='address' type="text" className="input" placeholder="address" />
          <label className="label">Phone</label>
          <input name='phone' type="text" className="input" placeholder="Phone Number" />
          <label className="label">Photo</label>
          <input name='photo' type="text" className="input" placeholder="Photo URL" />
          <label className="label">Email</label>
          <input name='email' type="email" className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" className="input" name='password' placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Sign Up</button>
        </form>
      </div>
    </div>

  );
};

export default SignUp;