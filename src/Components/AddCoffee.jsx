import React from 'react';
import Swal from 'sweetalert2';

const AddCoffee = () => {

    const handleAddCoffee = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newCoffee = Object.fromEntries(formData.entries());
        console.log(newCoffee)


        fetch('https://coffee-store-server-theta-lilac.vercel.app/coffees', {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json'
            },
            body: JSON.stringify(newCoffee)
        })
        .then(res => res.json())
        .then(data => {
            console.log(data)
            Swal.fire({
  title: "Coffee Added Successfully",
  icon: "success",
  draggable: true
});
        })
    }
    return (
        <div>
           <div className='max-w-7xl mx-auto p-24'>
           <div className='px-12 mb-10'>
             <h1 className='text-3xl text-center'>Add New Coffee</h1>
             <p className='text-center my-4'>It is a long established fact that a reader will be distraceted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here.</p>
           </div>
           <div>
            <form onSubmit={handleAddCoffee}>
               <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                 <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                    <label className="label text-xl">Name</label>
                    <input type="text" 
                    name='name'
                    className="input w-full" placeholder="Coffee Name" />

                </fieldset>
            
                 <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                    <label className="label text-xl">Quantity</label>
                    <input type="text" 
                    name='quantity'
                    className="input w-full" placeholder="Quantity" />

                </fieldset>
            
                 <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                    <label className="label text-xl">Supplier</label>
                    <input type="text" 
                    name='supplier'
                    className="input w-full" placeholder="Supplier Name" />

                </fieldset>
            
                 <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                    <label className="label text-xl">Taste</label>
                    <input type="text" 
                    name='taste'
                    className="input w-full" placeholder="Taste Name" />

                </fieldset>
            
                 <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                    <label className="label text-xl">Price</label>
                    <input type="text" 
                    name='price'
                    className="input w-full" placeholder="Price" />

                </fieldset>
            
                 <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                    <label className="label text-xl">Details</label>
                    <input type="text" 
                    name='details'
                    className="input w-full" placeholder="Details Name" />

                </fieldset>
            
               </div>
               <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4 my-6">
                    <label className="label text-xl">Photo</label>
                    <input type="text" 
                    name='photo'
                    className="input w-full" placeholder="Photo URL" />

                </fieldset>

                <input type="submit" className='btn w-full' value="Add Coffee" />
            </form>
           </div>
           </div>

        </div>
    );
};

export default AddCoffee;