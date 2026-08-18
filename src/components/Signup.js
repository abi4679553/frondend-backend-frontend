import React from "react";
import { User, Mail, Phone, Lock, RotateCcwKey, Sparkles, MoveRight } from "lucide-react";

function Signup() {
    return (
        <div className=" items-center  gap-2 bg-blue-50/90 rounded-xl shadow-xl ml-[35%] mt-[5%]  w-fit p-5 space-y-5">
            <div className="flex gap-3 ml-52 p-2 bg-slate-300 w-fit font-bold m-2">
                <Sparkles />
                <p>AuthPro</p>
            </div>

            <h2 className="text-2xl ml-36 font-bold">Create Your Account</h2>
            <p className="flex items-center text-xl ml-32 ">Sign up to get started <p className="bg-primary text-white w-fit p-1">securely</p></p>

            <div className="flex items-center p-2">
                <label className="w-40">Full Name :</label>
                <div className="relative">
                    <User
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="John Doe"
                        className="border border-gray-300 rounded-md pl-10 pr-3 py-2 w-80" />
                </div>
            </div>

            <div className="flex  items-center  p-2">
                <label className="w-40">Email Address :</label>
                <div className="relative">
                    <Mail
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="email"
                        placeholder="john@company.com"
                        className="border border-gray-300 rounded-md pl-10 pr-3 py-2 w-80" />
                </div>
            </div>

            <div className="flex  items-center  p-2">
                <label className="w-40">Phone Number :</label>
                <div className="relative">
                    <Phone
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="number"
                        placeholder="+91{555}000-0000"
                        className="border border-gray-300 rounded-md pl-10 pr-3 py-2 w-80" />
                </div>
            </div>

            <div className="flex items-center  p-2">
                <label className="w-40">Password :</label>
                <div className="relative">
                    <Lock
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="password"
                        placeholder=" enter password"
                        className="border border-gray-300 rounded-md pl-10 pr-3 py-2 w-80" />
                </div>
            </div>

            <div className="flex  items-center  p-2">
                <label className="w-40">Confirm Password :</label>
                <div className="relative">
                    <RotateCcwKey
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="password"
                        placeholder=" enter confirm password"
                        className="border border-gray-300 rounded-md pl-10 pr-3 py-2 w-80" />
                </div>
            </div>
          
            <div className="flex items-center gap-1 ">
                <input type="checkbox" className="h-4 w-4 " />
                <p className="flex  text-xl"> I agree to the <p className="text-primary gap-1">terms & condions</p><p> and</p> <p className="text-primary">privacy policy</p></p>
            </div>
            {/* <div className="flex absolute items-center p-5 ml-24">
                <button className="bg-primary text-white  p-4  w-72 text-2xl">Create Account </button>
                <MoveRight className="absolute right-6 text-xl text-white" />
            </div> */}
            <div className="flex space-x-3 items-center bg-primary p-5 justify-center text-white font-semibold rounded-xl">
                <button>Create Account</button>
                <MoveRight  />
            </div>
        </div>
    );
}

export default Signup;