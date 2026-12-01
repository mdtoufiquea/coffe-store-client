import React from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const UpdateCoffe = () => {
    const coffee = useLoaderData();
    const { name, price, photo, supplier, taste, quantity, details, _id } = coffee;
    const handleUpdate = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updataData = Object.fromEntries(formData.entries());
        console.log(updataData)

        fetch(`https://coffee-store-server-theta-lilac.vercel.app/coffees/${_id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updataData)
        })
            .then(res => res.json())
            .then(data => {
                if (data.modifiedCount) {
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Your work has been saved",
                        showConfirmButton: false,
                        timer: 1500
                    });
                    console.log(data)
                }
            })

    }
    return (
        <div>
            <div className='max-w-7xl mx-auto p-24'>
                <div className='px-12 mb-10'>
                    <h1 className='text-3xl text-center'>Update Coffee</h1>

                </div>
                <div>
                    <form onSubmit={handleUpdate}>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                                <label className="label text-xl">Name</label>
                                <input type="text"
                                    name='name'
                                    className="input w-full"
                                    defaultValue={name} placeholder="Coffee Name" />

                            </fieldset>

                            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                                <label className="label text-xl">Quantity</label>
                                <input type="text"
                                    name='quantity'
                                    className="input w-full"
                                    defaultValue={quantity} placeholder="Quantity" />

                            </fieldset>

                            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                                <label className="label text-xl">Supplier</label>
                                <input type="text"
                                    name='supplier'
                                    className="input w-full"
                                    defaultValue={supplier} placeholder="Supplier Name" />

                            </fieldset>

                            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                                <label className="label text-xl">Taste</label>
                                <input type="text"
                                    name='taste'
                                    className="input w-full"
                                    defaultValue={taste} placeholder="Taste Name" />

                            </fieldset>

                            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                                <label className="label text-xl">Price</label>
                                <input type="text"
                                    name='price'
                                    className="input w-full"
                                    defaultValue={price} placeholder="Price" />

                            </fieldset>

                            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                                <label className="label text-xl">Details</label>
                                <input type="text"
                                    name='details'
                                    className="input w-full"
                                    defaultValue={details} placeholder="Details Name" />

                            </fieldset>

                        </div>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4 my-6">
                            <label className="label text-xl">Photo</label>
                            <input type="text"
                                name='photo'
                                className="input w-full"
                                defaultValue={photo} placeholder="Photo URL" />

                        </fieldset>

                        <input type="submit" className='btn w-full' value="Add Coffee" />
                    </form>
                </div>
            </div>

        </div>
    );
};

export default UpdateCoffe;