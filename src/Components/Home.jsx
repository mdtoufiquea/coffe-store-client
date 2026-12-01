import React, { useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import CoffeeCard from './CoffeeCard';

const Home = () => {
    const initialCoffees = useLoaderData();
    const [coffees, setCoffees] = useState(initialCoffees)
    // console.log(coffees)
    return (
        <div className='my-10'>
            <h1 className='text-center'><Link className='text-4xl font-bold text-blue-500 underline ' to='/addCoffee'>Add Coffee</Link></h1>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6 md:max-w-10/12 mx-auto mt-10'>
                {
                    coffees.map(coffee => <CoffeeCard key={coffee._id}
                        coffees={coffees}
                        setCoffees={setCoffees}
                        coffee={coffee}></CoffeeCard>)
                }
            </div>
        </div>
    );
};

export default Home;