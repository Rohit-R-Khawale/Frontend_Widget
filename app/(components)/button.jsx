'use client';
import Link from "next/link";
function button({label, value, status}) {
    let activeStyle = {
        background: 'none',
    };
    if(status){
        const activeStyle ={
            background: 'linear-gradient(to right, #fff, #fff, #fff)',
        }
    }
    return (
        <Link href={value} className=" text-[#9FAAB2] rounded-xl w-fit px-10 py-4 hover:cursor-pointer active:bg-[#1c38d6] shadow-black shadow-2xl hover:bg-gradient-to-r to-[#383434] via-[#1F2123] from-[#171718] transition-all duration-500">
            {label}
        </Link>
    );
}

export default button;