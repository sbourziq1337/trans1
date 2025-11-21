/** @jsx createElement */
import { createElement, useEffect, useState } from "loomjs";
import { getReq, postAvatarReq, postReq } from "./request.js";
import { type BackendMsg, type BackendProfile } from "types";
import { userStore, useStore, type UserState } from "globals";
export const Profile = () => {
  const userState: UserState = useStore(userStore);

  const [userNameChanged, setUserNameChanged] = useState(false);
  const [userEmailChanged, setUserEmailChanged] = useState(false);
  const [userPassChanged, setUserPassChanged] = useState(false);
  const [userBackendMsg, setUserBackendMsg] = useState<BackendMsg>({
    display: false,
    isError: false,
    msg: "",
  });
  const [emailBackendMsg, setEmailBackendMsg] = useState<BackendMsg>({
    display: false,
    isError: false,
    msg: "",
  });
  const [passBackendMsg, setPassBackendMsg] = useState<BackendMsg>({
    display: false,
    isError: false,
    msg: "",
  });
  const [imagBackendMsg, setImagBackendMsg] = useState<BackendMsg>({
    display: false,
    isError: false,
    msg: "",
  });

  const [uploadImgInp, setUploadImgInp] = useState<HTMLInputElement | null>(null);
  const [profileImg, setProfileImg] = useState<File | null>(null);
  // const test = {username: {test: true}}
  const [updatedData, setUpdatedData] = useState({
    username: { v: "", changed: false },
    avatar: { v: "", changed: false },
    email: { v: "", changed: false },
    password: { old: "", new: "", confirm: "", changed: false },
  });
  const isPasswordChangeReady = (passObj: {
    old: string;
    new: string;
    confirm: string;
    changed: boolean;
  }) => {
    return (
      passObj.old.length > 2 &&
      passObj.new.length > 2 &&
      passObj.confirm.length > 2 &&
      passObj.changed
    );
  };
  const sendPasswordChangeRequest = async (passObj: {
    old: string;
    new: string;
    confirm: string;
    changed: boolean;
  }) => {
    try {
      if (!isPasswordChangeReady(passObj)) {
        setPassBackendMsg({
          display: true,
          isError: true,
          msg: "please enter a valid password",
        });
        return;
      }
      if (passObj.old == passObj.new) {
        setPassBackendMsg({
          display: true,
          isError: true,
          msg: "please enter a new password",
        });
        return;
      }

      if (passObj.confirm != passObj.new) {
        setPassBackendMsg({
          display: true,
          isError: true,
          msg: "new please doesnt match the confirmed",
        });
        return;
      }

      const res = await postReq("/password", {
        newpassword: passObj.new,
        oldpassword: passObj.old,
      });
      console.log("trying to update pw -> {", passObj.new, "}");
      if (res.ok) {
        const data: any = await res.json();
        console.log("got -> ", data);
        const backData = data as { message: string };
        console.log("backdata - > ", backData);
        setPassBackendMsg({
          msg: backData.message,
          display: true,
          isError: false,
        });
      } else {
        setPassBackendMsg({
          msg: "error in updating password",
          display: true,
          isError: false,
        });
      }
    } catch (error) {
      const err: { error: string } = error as { error: string };
      setPassBackendMsg({
        msg: err.error,
        display: true,
        isError: false,
      });
    }
  };
  const sendEmailUpdateRequest = async (email: string) => {
    try {
      const res = await postReq("/update/email", { email });
      console.log("trying to update  -> {", updatedData, "}");
      if (res.ok) {
        const data: any = await res.json();
        console.log("got -> ", data);
        const backData = data as { message: string };
        console.log("backdata - > ", backData);
        setEmailBackendMsg({
          msg: backData.message,
          display: true,
          isError: false,
        });
      } else {
        setEmailBackendMsg({
          msg: "error in updating email",
          display: true,
          isError: false,
        });
      }
    } catch (error) {
      const err: { error: string } = error as { error: string };
      setEmailBackendMsg({
        msg: err.error,
        display: true,
        isError: false,
      });
    }
  };
  const sendUserUpdateRequest = async (username: string) => {
    try {
      const res = await postReq("/update/username", { username });
      console.log("trying to update  -> {", updatedData, "}");
      if (res.ok) {
        const data: any = await res.json();
        console.log("got -> ", data);
        const backData = data as { message: string };
        console.log("backdata - > ", backData);
        setUserBackendMsg({
          msg: backData.message,
          display: true,
          isError: false,
        });
      } else {
        setUserBackendMsg({
          msg: "error in updating username",
          display: true,
          isError: false,
        });
      }
    } catch (error) {
      const err: { error: string } = error as { error: string };
      setUserBackendMsg({
        msg: err.error,
        display: true,
        isError: false,
      });
    }
  };
  const handleImgChange = async (e: Event) => {
    const input = e.target as HTMLInputElement;
    if (input.files?.length) {
      const file = input.files[0];
      setProfileImg(file);
    }
  };
  const clickNextInpAndSaveIt = (e: Event) => {
    const currElement: HTMLElement = (e.target) as HTMLElement;
    const nextInpElement : HTMLInputElement = currElement.nextElementSibling as HTMLInputElement
    setUploadImgInp(nextInpElement);
    nextInpElement.click();
  }
  const handleImgUpload = async () => {
    if (profileImg) {
      const formData = new FormData();
      formData.append("file", profileImg);
      console.log(profileImg);
      try {
        const res = await postAvatarReq(formData);
        console.log("trying to update image for user  -> {", updatedData, "}");
        if (res.ok) {
          const data: any = await res.json();
          // userStore.dispatch()
          userStore.dispatch({
            type: "UPDATE_USER",
            payload: {
              avatar: data.avatar,
            },
          });
          if (uploadImgInp)
              uploadImgInp.value = ""
          formData.delete('file');
          setImagBackendMsg({
            msg: data.message,
            display: true,
            isError: false,
          });
        } else {
          setImagBackendMsg({
            msg: "error in updating password",
            display: true,
            isError: false,
          });
        }
      } catch (error) {
        const err: { error: string } = error as { error: string };
        setImagBackendMsg({
          msg: err.error,
          display: true,
          isError: true,
        });
      }
    } else {
      setImagBackendMsg({
        display: true,
        msg: "image upload issue",
        isError: true,
      });
    }
      setProfileImg(null);
    
  };
  useEffect(() => {
    const fetchAndUpdateStore = async () => {
      try {
        const res = await getReq("/me");
        if (res.ok) {
          const data = (await res.json()) as BackendProfile;
          console.log("data -> ", data);
          // Update the store instead of local state
          userStore.dispatch({
            type: "UPDATE_USER",
            payload: {
              id: data.id,
              username: data.username,
              email: data.email,
              avatar: data.avatar_path,
              stats: data.stats,
            },
          });
        }
      } catch (error) {
        console.log("Error fetching userState:", error);
      }
    };

    // Only fetch if we don't have user data
    if (userState.id === -1) {
      fetchAndUpdateStore();
    }
  }, [userState.id, userState.avatar, userState.email, userState.logged]);

  // Use userState.id !== -1 for conditional render
  return userState.id !== -1 ? (
    // container
    <div className="flex flex-col justify-between relative h-full w-full">
      <div className="w-full h-16 zelij-decoration" />

      {/* content */}
      <div className="flex flex-col lg:flex-row gap-8 px-4 sm:px-8 py-8">
        {/* profile img */}
        <div className="flex items-center justify-center gap-6 sm:gap-8 lg:gap-12 flex-col w-full lg:w-4/12">
          <div className="w-full flex justify-center items-center relative">
            {/* avatar */}
            <img
              className="z-50 w-32 h-32 sm:w-40 sm:h-40 lg:w-50 lg:h-50 border-4 sm:border-6 border-darkyellow bg-bg shadow-darkyellow rounded-full"
              src={userState.avatar}
              alt=""
            />
            <img
              className="z-40 w-40 h-40 sm:w-48 sm:h-48 lg:w-60 lg:h-60 border-4 sm:border-6 border-darkyellow shadow-darkyellow absolute"
              src={`assets/profile_decoration.svg`}
              alt=""
            />
            {/* decoration */}
          </div>

          <form
            action=""
            method="post"
            className="font-sans-pro font-bold text-sm sm:text-md w-full flex flex-col justify-center"
          >
            {profileImg ? (
              <div className="flex flex-col items-center gap-2 w-full max-w-xs">
                <span className="self-start text-sm">
                  name: {profileImg.name}
                </span>
                <button
                  onClick={(e: Event) => {
                    e.preventDefault();
                    handleImgUpload();
                  }}
                  className="w-full sm:w-50 cursor-pointer hover:opacity-90 disabled:opacity-40 disabled:cursor-auto text-gray-700 rounded-xl py-2 px-4 bg-yellowgold border-darkyellow border-2 "
                >
                  Upload
                </button>
              </div>
            ) : (
              <div className="flex justify-center w-full max-w-xs">
                <label
                onClick={(e: Event) => {
                  clickNextInpAndSaveIt(e)
                }}
                  htmlFor="avatar-upload"
                  className="w-full cursor-pointer hover:opacity-90 text-gray-700 rounded-xl py-2 px-4 bg-yellowgold border-darkyellow border-2 text-xs sm:text-sm text-center"
                >
                  Change Avatar
                </label>
                <input
                  id="avatar-upload"
                  onChange={(e: Event) => handleImgChange(e)}
                  type="file"
                  accept="image/*"
                  className="hidden"
                />
              </div>  
            )}
              <span
                className={`h-8 p-2 font-medium font-sans-pro flex items-center justify-center ${
                  imagBackendMsg.isError ? "text-red-600" : "text-green-600"
                } text-xs sm:text-sm w-full`}
              >
                {imagBackendMsg.display ? imagBackendMsg.msg : "‎"}
            </span>
          </form>
        </div>

        {/* data */}
        <div className="font-sans-pro flex flex-col gap-6 sm:gap-8 px-0 sm:px-4 w-full lg:w-4/12 items-center justify-center">
          {/* username, email */}
          <div className="flex flex-col gap-4 w-full">
            {/* username */}
            <div className="flex flex-col">
              <label className="font-bold text-base sm:text-lg">
                Username:
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  onInput={(e: Event) => {
                    setUserNameChanged(true);
                    setUpdatedData({
                      ...updatedData,
                      username: {
                        v: (e.target as HTMLInputElement).value,
                        changed: true,
                      },
                    });
                  }}
                  type="text"
                  className="flex-1 py-2 px-3 sm:px-4 bg-white/80 placeholder:font-semibold rounded-sm shadow-sm border-yellowgold/50 border-[0.1px] outline-none text-sm sm:text-base"
                  placeholder="Username"
                  value={userState.username}
                />
                <button
                  onClick={() => {
                    const username =
                      updatedData.username.v || userState.username;
                    console.log("username -> ", username);
                    if (userNameChanged) sendUserUpdateRequest(username);
                    else
                      setUserBackendMsg({
                        display: true,
                        isError: true,
                        msg: "please enter a new valid username",
                      });
                  }}
                  disabled={updatedData.username.changed ? "false" : "true"}
                  className="cursor-pointer hover:opacity-90 disabled:opacity-40 disabled:cursor-auto text-gray-700 rounded-xl py-2 px-4 bg-yellowgold border-darkyellow border-2 font-sans-pro font-bold text-xs sm:text-sm"
                >
                  Save
                </button>
              </div>
              <span
                className={`h-8 p-2 font-medium font-sans-pro ${
                  userBackendMsg.isError ? "text-red-600" : "text-green-600"
                } text-xs sm:text-sm w-full`}
              >
                {userBackendMsg.display ? userBackendMsg.msg : "‎"}
              </span>
            </div>
            {/* email */}
            <div className="flex flex-col">
              <label className="font-bold text-base sm:text-lg">Email:</label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  onInput={(e: Event) => {
                    setUserEmailChanged(true);
                    setUpdatedData({
                      ...updatedData,
                      email: {
                        v: (e.target as HTMLInputElement).value,
                        changed: true,
                      },
                    });
                  }}
                  type="text"
                  className="flex-1 py-2 px-3 sm:px-4 bg-white/80 placeholder:font-semibold rounded-sm shadow-sm border-yellowgold/50 border-[0.1px] outline-none text-sm sm:text-base"
                  placeholder="Email"
                  value={userState.email}
                />
                <button
                  onClick={() => {
                    const email = updatedData.email.v || userState.email;
                    if (userEmailChanged) sendEmailUpdateRequest(email);
                    else
                      setEmailBackendMsg({
                        display: true,
                        isError: true,
                        msg: "please enter a new valid email",
                      });
                  }}
                  disabled={updatedData.email.changed ? "false" : "true"}
                  className="cursor-pointer hover:opacity-90 disabled:opacity-40 disabled:cursor-auto text-gray-700 rounded-xl py-2 px-4 bg-yellowgold border-darkyellow border-2 font-sans-pro font-bold text-xs sm:text-sm"
                >
                  Save
                </button>
              </div>
              <span
                className={`h-8 p-2 font-medium font-sans-pro ${
                  emailBackendMsg.isError ? "text-red-600" : "text-green-600"
                } text-xs sm:text-sm w-full`}
              >
                {emailBackendMsg.display ? emailBackendMsg.msg : "‎"}
              </span>
            </div>
          </div>

          {/* password */}
          <div className="flex flex-col gap-4 w-full">
            {/* old password */}
            <div className="flex flex-col">
              <label className="font-bold text-base sm:text-lg">
                Old Password:
              </label>
              <input
                onInput={(e: Event) => {
                  const updatedPass = {
                    ...updatedData.password,
                    changed: true,
                    old: (e.target as HTMLInputElement).value,
                  };
                  setUpdatedData({
                    ...updatedData,
                    password: updatedPass,
                  });
                  isPasswordChangeReady(updatedPass)
                    ? setUserPassChanged(true)
                    : "";
                }}
                type="text"
                className="py-2 px-3 sm:px-4 bg-white/80 placeholder:font-semibold rounded-sm shadow-sm border-yellowgold/50 border-[0.1px] outline-none text-sm sm:text-base"
                placeholder="Old Password"
              />
            </div>
            {/* new password */}
            <div className="flex flex-col">
              <label className="font-bold text-base sm:text-lg">
                New Password:
              </label>
              <input
                onInput={(e: Event) => {
                  const updatedPass = {
                    ...updatedData.password,
                    changed: true,
                    new: (e.target as HTMLInputElement).value,
                  };
                  setUpdatedData({
                    ...updatedData,
                    password: updatedPass,
                  });
                  isPasswordChangeReady(updatedPass)
                    ? setUserPassChanged(true)
                    : "";
                }}
                type="text"
                className="py-2 px-3 sm:px-4 bg-white/80 placeholder:font-semibold rounded-sm shadow-sm border-yellowgold/50 border-[0.1px] outline-none text-sm sm:text-base"
                placeholder="New Password"
              />
            </div>

            {/* confirm password */}
            <div className="flex flex-col">
              <label className="font-bold text-base sm:text-lg">
                Confrim Password:
              </label>
              <input
                onInput={(e: Event) => {
                  const updatedPass = {
                    ...updatedData.password,
                    changed: true,
                    confirm: (e.target as HTMLInputElement).value,
                  };
                  setUpdatedData({
                    ...updatedData,
                    password: updatedPass,
                  });
                  isPasswordChangeReady(updatedPass)
                    ? setUserPassChanged(true)
                    : "";
                }}
                type="text"
                className="py-2 px-3 sm:px-4 bg-white/80 placeholder:font-semibold rounded-sm shadow-sm border-yellowgold/50 border-[0.1px] outline-none text-sm sm:text-base"
                placeholder="Confrim Password"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <span
                className={`h-8 p-2 font-medium font-sans-pro ${
                  passBackendMsg.isError ? "text-red-600" : "text-green-600"
                } text-xs sm:text-sm w-full`}
              >
                {passBackendMsg.display ? passBackendMsg.msg : "‎"}
              </span>
              <button
                onClick={() => sendPasswordChangeRequest(updatedData.password)}
                disabled={userPassChanged ? "false" : "true"}
                className="w-full sm:w-auto sm:place-self-end cursor-pointer hover:opacity-90 disabled:opacity-40 disabled:cursor-auto text-gray-700 rounded-xl py-2 px-4 bg-yellowgold border-darkyellow border-2 font-sans-pro font-bold text-xs sm:text-sm whitespace-nowrap"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>

        {/* stats */}
        <div className="flex flex-col font-elegant items-center justify-center gap-6 sm:gap-8 w-full lg:w-3/12 mt-8 lg:mt-10">
          <div className="flex font-bold text-2xl sm:text-3xl">Quick Stats</div>
          <div className="flex flex-col w-full sm:w-10/12 font-semibold tracking-tight text-base sm:text-lg shadow-small-spread bg-bg rounded-lg divide-y divide-yellowgold/30">
            {/* wins */}
            <div className="flex justify-between py-2 sm:py-3 px-3 sm:px-4">
              <div className="flex">Wins:</div>
              <div className="flex">180</div>
            </div>
            {/* loss */}
            <div className="flex justify-between py-2 sm:py-3 px-3 sm:px-4">
              <div className="flex">Loses:</div>
              <div className="flex">97</div>
            </div>

            <div className="flex justify-between py-2 sm:py-3 px-3 sm:px-4">
              <div className="flex">Win Percentage:</div>
              <div className="flex">88</div>
            </div>
            <div className="flex justify-between py-2 sm:py-3 px-3 sm:px-4">
              <div className="flex">Games Played:</div>
              <div className="flex">371</div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full h-12 sm:h-16 zelij-decoration place-self-end self-end-safe justify-self-end" />
    </div>
  ) : (
    "loading"
  );
};
