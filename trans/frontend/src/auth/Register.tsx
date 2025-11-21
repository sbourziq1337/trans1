/** @jsx createElement */
import { createElement, Link, navigate, useState } from "loomjs";
import { postReq } from "request";

import {
  type BackendErr,
  type BackendCredentials,
  type BackendMsg,
} from "types";

export const Register = () => {
  let [credentials, setCredentails] = useState<BackendCredentials>({
    email: "",
    username: "",
    password: "",
  });
  let [msg, setMsg] = useState<BackendMsg>({
    isError: false,
    msg: "",
    display: false,
  });

  const updateUsername = (username: string) => {
    setCredentails((prevUser) => ({
      ...prevUser,
      username: username,
    }));
  };

  const updateEmail = (email: string) => {
    setCredentails((prevUser) => ({
      ...prevUser,
      email: email,
    }));
  };

  const updatePassword = (password: string) => {
    setCredentails((prevUser) => ({
      ...prevUser,
      password: password,
    }));
  };

  const sendRegisterReq = async () => {
    try {
      const res = await postReq("/register", credentials);

      if (res.ok) {
        await res.json();

        setMsg({ isError: false, msg: "login successfull, redirecting ...", display: true });
        setTimeout(() => {
          navigate("/login");
        }, 1000)
        // user: { id: user.id, username: user.username, avatar: avatar }
      } else {
        setMsg({ isError: true, msg: "error in loggin in", display: true });
      }
    } catch (error) {
      const err: BackendErr = error as { error: string };
      setMsg({ isError: true, msg: err.error, display: true });
      console.log(err);
    }
  };

  return (
    <div className="flex flex-row items-center justify-center text-base sm:text-xl md:text-2xl min-h-[500px] sm:min-h-[600px] mt-8 sm:mt-12 pt-8 sm:pt-10 rounded-4xl px-4">
      <form
        autocomplete="off"
        className="relative
          pt-12 sm:pt-14 backdrop-blur-3xl 
          text-base sm:text-xl md:text-2xl h-full w-full sm:w-[90%] md:w-[70%] lg:w-[50%] flex flex-col gap-3 sm:gap-4 items-center shadow-darkyellow-sm rounded-4xl"
      >
        <img
          src="assets/tajine.png"
          className="
          absolute  
          w-32 h-32 sm:w-40 sm:h-40 top-0 -translate-y-16 sm:-translate-y-20"
          alt="moroccan blue and yellow tajine "
        />
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 p-4 sm:p-6 md:p-8 z-60 w-full">
          <label className="flex items-center min-w-fit sm:max-w-30">
            username:
          </label>
          <input
            onChange={(e: Event) => {
              const inp = e.target as HTMLInputElement;
              updateUsername(inp.value);
            }}
            type="text"
            name="username"
            className="w-full bg-white/30 outline-none shadow-darkyellow-sm rounded-2xl px-3 sm:px-4 py-2 sm:py-1 flex items-center justify-center text-base sm:text-xl md:text-2xl"
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 p-4 sm:p-6 md:p-8 z-60 w-full">
          <label className="flex items-center min-w-fit sm:max-w-30">
            email:
          </label>
          <input
            onChange={(e: Event) => {
              const inp = e.target as HTMLInputElement;
              updateEmail(inp.value);
            }}
            type="text"
            name="email"
            className="w-full bg-white/30 outline-none shadow-darkyellow-sm rounded-2xl px-3 sm:px-4 py-2 sm:py-1 flex items-center justify-center text-base sm:text-xl md:text-2xl"
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 p-4 sm:p-6 md:p-8 z-60 w-full">
          <label className="flex items-center min-w-fit sm:max-w-30">
            password:
          </label>
          <input
            onChange={(e: Event) => {
              const inp = e.target as HTMLInputElement;
              updatePassword(inp.value);
            }}
            type="password"
            name="password"
            className="w-full bg-white/30 outline-none shadow-darkyellow-sm rounded-2xl px-3 sm:px-4 py-2 sm:py-1 flex items-center justify-center text-base sm:text-xl md:text-2xl"
          />
        </div>
        <div className="text-base sm:text-lg md:text-2xl z-60 flex flex-col gap-2 items-center justify-center transition-all w-full">
          <span className="h-8 font-extralight text-red-600 text-xs w-full flex flex-col gap-2 items-center justify-center">
            {msg.display ? msg.msg : "‎"}
          </span>
          <div className="h-12 sm:h-14 md:h-16 text-base sm:text-lg md:text-2xl z-60 w-[80%] sm:w-[60%] flex flex-col items-center justify-center gap-2">
            <button
              onClick={(e: Event) => {
                e.preventDefault();
                sendRegisterReq();
              }}
              className="bg-blue text-lightyellow rounded-xl w-[50%] sm:w-[40%] py-2 sm:py-0
           border-2 border-lightyellow uppercase shadow-lightyellow hover:opacity-90 cursor-pointer"
            >
              register
            </button>
            <span className="text-xs sm:text-sm text-bluedark opacity-80 flex items-center justify-center text-center">
              already have an account?{" "}
              <span className="text-blue opacity-90">
                <Link to={"/login"}>login</Link>
              </span>
            </span>
          </div>
        </div>
        <img
          src="assets/zelije.svg"
          className="absolute inset-0 w-full h-full object-cover select-none rounded-4xl "
          style="opacity: 0.2"
          alt="moroccan blue and yellow tajine "
        />
      </form>
    </div>
  );
};
