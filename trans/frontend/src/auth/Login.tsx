/** @jsx createElement */
import { createElement, Link, navigate, useState } from "loomjs";
import { userStore } from "globals";
import { postReq } from "request";

import {
  type BackendCredentials,
  type BackendErr,
  type BackendLoginUser,
  type BackendMsg,
} from "types";

export const Login = () => {
  // let [_, setUser] = useState<BackendLoginUser | null>(null);
  let [credentials, setCredentails] = useState<BackendCredentials>({
    email: "omar@gmail.com",
    username: "sgouzi@gmail.com",
    password: "sgouzi@gmail.com",
  });
  let [msg, setMsg] = useState<BackendMsg>({
    display: false,
    isError: false,
    msg: "",
  });

  const updateUsername = (username: string) => {
    setCredentails((prevUser) => ({
      ...prevUser,
      username: username,
    }));
  };

  const updatePassword = (password: string) => {
    setCredentails((prevUser) => ({
      ...prevUser,
      password: password,
    }));
  };

  const sendLoginReq = async () => {
    try {
      console.log({ credentials });
      const res = await postReq("/login", credentials);

      if (res.ok) {
        const data: any = await res.json();
        const userdata = data.user as BackendLoginUser;
        // user: { id: user.id, username: user.username, avatar: avatar }
        console.log("userdata -> , ", userdata);
        userStore.dispatch({
          type: "ADD_USER",
          payload: {
            id: userdata.id,
            username: userdata.username,
            email: userdata.email,
            avatar: userdata.avatar_path,
            stats: userdata.stats,
          },
        });
        navigate("/profile");
        setMsg({ isError: false, msg: "success", display: true });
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
    <div className="flex flex-row items-center justify-center text-base sm:text-xl md:text-2xl min-h-[500px] sm:min-h-[600px] mt-8 sm:mt-12 pt-10 sm:pt-14 rounded-4xl px-4">
      <form
        autocomplete="off"
        className="relative
          pt-16 sm:pt-20 backdrop-blur-3xl 
          text-base sm:text-xl md:text-2xl h-full w-full sm:w-[90%] md:w-[70%] lg:w-[50%] flex flex-col gap-3 sm:gap-4 items-center shadow-darkyellow-sm rounded-4xl"
      >
        <img
          src="assets/atay.svg"
          className="
          absolute  
          w-32 h-32 sm:w-40 sm:h-40 top-0 -translate-y-16 sm:-translate-y-20"
          alt="moroccan blue and yellow tajine "
        />

        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 p-4 sm:p-6 md:p-10 z-60 w-full">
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
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 p-4 sm:p-6 md:p-10 z-60 w-full">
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
          <span
            className={`h-8 font-extralight ${
              msg.isError ? "text-red-600" : "text-green-600"
            } text-xs w-full flex flex-col gap-2 items-center justify-center`}
          >
            {msg.display ? msg.msg : "‎"}
          </span>
          <div className="h-12 sm:h-14 md:h-16 text-base sm:text-lg md:text-2xl z-60 flex flex-col gap-2 w-[80%] sm:w-[60%] items-center">
            <button
              onClick={(e: Event) => {
                e.preventDefault();
                sendLoginReq();
              }}
              className="bg-blue text-lightyellow rounded-xl w-[50%] sm:w-[40%] py-2 sm:py-0
           border-2 border-lightyellow uppercase shadow-lightyellow hover:opacity-90 cursor-pointer"
            >
              login
            </button>
            <span className="text-xs sm:text-sm text-bluedark opacity-80 text-center">
              don't have an account?
              <span className="text-blue opacity-90">
                <Link to={"/register"}>signup</Link>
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
