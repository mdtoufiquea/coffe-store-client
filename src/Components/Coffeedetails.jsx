import React from 'react';
import { useLoaderData } from 'react-router';

const Coffeedetails = () => {
    const coffee = useLoaderData();
    const {photo,name,price, details, quantity,_id} = coffee
    return (
        <div>
            <p>{_id}</p>
           <img src={photo} alt="" />
           <h1>{name}</h1>
           <h1>{details}</h1>
           <h1>Quantity: {quantity}</h1>
           <h1>Price: {price}</h1>
        </div>
    );
};

export default Coffeedetails;