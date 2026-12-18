import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Navbar = () => {
    return (
        <nav className='flex justify-between bg-white py-3.5 px-2'>
           <ul className='flex gap-2.5'>
            <li><Link href={"/"}>Home</Link></li>
            <li><Link href={"/destinations"}>Destinations</Link></li>
            <li><Link href={"/my-bookings"}>My Bookings</Link></li>
            <li><Link href={"/admin"}>Admin</Link></li>
            </ul> 
            <div>
                <Image src={'/assets/Wanderlast.png'} height={200} width={200} alt='logo'></Image>
            </div>
            <ul className='flex gap-2.5'>
                <li>Profile</li>
                <li>Login</li>
                <li>Signup</li>
            </ul>
        </nav>
    );
};

export default Navbar;