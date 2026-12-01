import React from 'react';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const CoffeeCard = ({ coffee, coffees, setCoffees }) => {
    const { photo, name, price, quantity, _id } = coffee;

    const handleDelete = (_id) => {
        console.log(_id)

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            //  console.log(result.isConfirmed)
            if (result.isConfirmed) {

                fetch(`https://coffee-store-server-theta-lilac.vercel.app/coffees/${_id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your coffee has been deleted.",
                                icon: "success"
                            });
                            const remainingCoffee = coffees.filter(cof => cof._id !== _id);
                            setCoffees(remainingCoffee);
                        }
                    })



            }
        });
    }
    return (
        <div>
            
            <div className="card card-side bg-base-100 shadow-sm border-2 p-2">
                <figure>
                    <img
                        src={photo} />
                </figure>
                <div className="flex justify-around w-full my-auto">
                    <div className='space-y-5'>
                        <h2 className="card-title">{name}</h2>
                        <p> Quantity: {quantity}</p>
                        <p> Price: {price}</p>

                    </div>
                    <div>
                        <div className="join join-vertical space-y-5">
                            <Link to={`/coffee/${_id}`}>
                            <button className="btn join-item">View</button>
                            </Link>
                           <Link to={`/updateCoffee/${_id}`}>
                            <button className="btn join-item">Edit</button>
                           </Link>
                            <button onClick={() => handleDelete(_id)} className="btn join-item">x</button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default CoffeeCard;