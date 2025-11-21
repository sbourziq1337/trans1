/** @jsx createElement */
import { createElement, Link, navigate, useState } from "loomjs";

import { HamburgerIcon } from "./icons/Hamburger.js";
import { LoginIcon } from "./icons/Login.js";
import { type UserState, userStore } from "globals";
import { postReq } from "request";
import { DoorIcon } from "./icons/Door.js";
import { SettingsIcon } from "./icons/SettingsIcon.js";

export const Nav = ({ userState }: { userState: UserState }) => {

  const sendLogoutReq = async () => {
  try {
    const res = await postReq("/logout", {}, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" } });
    if (res.ok) {
      userStore.dispatch({ type: "DELETE_USER" });
    }
  } catch (err) {
    console.warn('logout failed', err);
    // handle UI (notification) or ignore
  } finally {
    navigate("/");
  }
};

  const [sideBarActive, setSideBarActive] = useState(false);
  const isLogged = userState.logged;
  const [dropDownActive, setDropDownActive] = useState(false);

  return (
    <div className="relative"
        onmouseleave= {() => {setTimeout(() => setDropDownActive(false), 500)}}
    >
      <header className="relative flex backdrop-blur-3xl items-center justify-between gap-6 font-extrabold text-xl h-16 bg-lightblue/60 text-blue transition-all p-6 z-50">
        {/* avatar */}
        <div className="relative z-50">
          {isLogged ? (
            <div className="relative">
              <img
                src="assets/avatar_man.png"
                className="cursor-pointer h-20 w-20 bg-cover hover:opacity-90"
                alt="moroccan man with hat"
                onClick={() => {
                  setDropDownActive((prev) => !prev);
                }}
              />

              {/* dropdow */}
              {dropDownActive ? (
                <div className="fixed bg-bg shadow-supersmall rounded-lg text-darkyellow min-w-50 divide-lightyellow divide-y"
                >
                  <span
                    onClick={sendLogoutReq}
                    className="flex py-4 gap-4 justify-center items-center text-md font-bold hover:bg-darkyellow/5 cursor-pointer"
                  >
                    <span>
                      <DoorIcon className="h-8 w-8" stroke={14} />
                    </span>
                    <span className="tracking-tight">Logout</span>
                  </span>

                  <span className="flex py-4 gap-2 justify-center items-center text-md font-bold hover:bg-darkyellow/5 cursor-pointer rounded-lg">
                    <span>
                      <SettingsIcon className="h-8 w-8" />
                    </span>
                    <span className="tracking-tight">
                      <Link to="/login">settings login</Link>
                    </span>
                  </span>
                </div>
              ) : (
                ""
              )}
            </div>
          ) : (
          
              <Link
                to={"/login"}
                className={" bg-blue text-lightyellow rounded-xl h-8 text-md border-2 border-lightyellow shadow-lightyellow hover:opacity-90 cursor-pointer px-6 flex items-center flex-row gap-2"}
              >
                <span>
                <LoginIcon className="h-5 w-5" />
              </span>
              <span>
                login
              </span>
              </Link>

          )}
        </div>

        <HamburgerIcon
          className="w-10 h-10 lg:hidden relative z-50"
          clickFnc={() => {
            setSideBarActive((prev) => !prev);
          }}
        />

        <nav className={`hidden ` + ` lg:flex lg:flex-row lg:gap-6`}>
          <Link
            to={"/"}
            className={
              (window.location.pathname == "/"
                ? "border-b-2 border-darkyellow "
                : "border-from-center border-from-center-darkyellow") +
              " flex items-center justify-center"
            }
          >
            Home
          </Link>
          <Link
            to={"/game"}
            className={
              (window.location.pathname == "/game"
                ? "border-b-2 border-darkyellow "
                : "border-from-center border-from-center-darkyellow") +
              " flex items-center justify-center"
            }
          >
            Play
          </Link>
          <Link
            to={"/friends"}
            className={
              (window.location.pathname == "/friends"
                ? "border-b-2 border-darkyellow "
                : "border-from-center border-from-center-darkyellow") +
              " flex items-center justify-center"
            }
          >
            Friends
          </Link>
          <Link
            to={"/chat"}
            className={
              (window.location.pathname == "/chat"
                ? "border-b-2 border-darkyellow "
                : "border-from-center border-from-center-darkyellow") +
              " flex items-center justify-center"
            }
          >
            Chat
          </Link>
          <Link
            to={"/profile"}
            className={
              (window.location.pathname == "/profile"
                ? "border-b-2 border-darkyellow "
                : "border-from-center border-from-center-darkyellow") +
              " flex items-center justify-center"
            }
          >
            Profile
          </Link>
        </nav>

        {/* avatar */}
        <div className="bg-red-200 lg:flex hidden"></div>
      </header>

      {/* Mobile sidebar - outside of header */}
      <nav
        className={
          `fixed top-0 right-0 h-full w-64 transition-transform duration-300 ease-in-out z-100 bg-lightblue shadow-2xl flex flex-col gap-8 p-6 pt-20 font-extrabold text-xl lg:hidden ` +
          (sideBarActive ? `translate-x-0` : `translate-x-full`)
        }
      >
        <Link
          to={"/"}
          className={
            (window.location.pathname == "/"
              ? "border-b-2 border-darkyellow "
              : "border-from-center border-from-center-darkyellow") +
            " flex items-center justify-center"
          }
        >
          Home
        </Link>
        <Link
          to={"/game"}
          className={
            (window.location.pathname == "/game"
              ? "border-b-2 border-darkyellow "
              : "border-from-center border-from-center-darkyellow") +
            " flex items-center justify-center"
          }
        >
          Play
        </Link>
        <Link
          to={"/friends"}
          className={
            (window.location.pathname == "/friends"
              ? "border-b-2 border-darkyellow "
              : "border-from-center border-from-center-darkyellow") +
            " flex items-center justify-center"
          }
        >
          Friends
        </Link>
        <Link
          to={"/chat"}
          className={
            (window.location.pathname == "/chat"
              ? "border-b-2 border-darkyellow "
              : "border-from-center border-from-center-darkyellow") +
            " flex items-center justify-center"
          }
        >
          Chat
        </Link>
        <Link
          to={"/profile"}
          className={
            (window.location.pathname == "/profile"
              ? "border-b-2 border-darkyellow "
              : "border-from-center border-from-center-darkyellow") +
            " flex items-center justify-center"
          }
        >
          Profile
        </Link>
      </nav>

      {/* overlay - outside of header */}
      <div
        onClick={() => setSideBarActive(false)}
        className={`${
          sideBarActive ? "fixed inset-0 bg-black/50 z-90 lg:hidden" : "hidden"
        } transition-opacity duration-300`}
      ></div>
    </div>
  );
};
