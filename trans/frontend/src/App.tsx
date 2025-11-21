import {
  createElement,
  Router,
  createRouter,
  setAuthStateCheck,
  AuthTag,
} from "loomjs";

import { Friends } from "./Friends.js";
import { Chat } from "./Chat.js";
import { Profile } from "./Profile.js";
import { Game } from "./Game.js";
import { userStore } from "globals";
import { Nav } from "./nav.js";
import { Login } from "./auth/Login.js";
import { Register } from "./auth/Register.js";
import { useStore } from "globals";
import { Home } from "./Home.js";

createRouter([
  { path: "/", component: Friends, authLvl: AuthTag.NONE },
  { path: "/game", component: Game, authLvl: AuthTag.LOGGED },
  { path: "/friends", component: Friends, authLvl: AuthTag.LOGGED },
  { path: "/chat", component: Chat, authLvl: AuthTag.LOGGED },
  { path: "/profile", component: Profile, authLvl: AuthTag.NONE },
  { path: "/login", component: Login, authLvl: AuthTag.GUEST },
  { path: "/register", component: Register, authLvl: AuthTag.GUEST },
]);

// createRouter([
//   { path: "/", component: Home, authLvl: AuthTag.NONE },
//   { path: "/friends", component: Friends, authLvl: AuthTag.LOGGED },
//   { path: "/chat", component: Chat, authLvl: AuthTag.LOGGED },
//   { path: "/profile", component: Profile, authLvl: AuthTag.LOGGED },
//   { path: "/login", component: Login, authLvl: AuthTag.GUEST },
//   { path: "/register", component: Register, authLvl: AuthTag.GUEST },
// ]);

setAuthStateCheck(() => userStore.getState().logged);
// userStore.reducer(userStore.getState(), )

export function App() {
  const userState = useStore(userStore);

  return (
    <div className="w-full h-full flex flex-col mask-cover bg-[url('/assets/bg.svg')]">
      <Nav userState={userState} />
      <main className="flex flex-col w-full h-full font-jua">
        <Router />
      </main>
    </div>
  );
}
