import { createStore, useEffect, useState } from "loomjs";
import type { UserStats } from "types";

const BASE_URL = "/api";

interface UserState {
  id: number;
  logged: boolean;
  username: string;
  email: string;
  avatar: string;
  stats: UserStats;
}

interface UserActionPayload {
  id?: number;
  username?: string;
}

type UserActionType = "ADD_USER" | "UPDATE_USER";

type UserAction =
  | {
      type: "ADD_USER";
      payload: {
        id: number;
        username: string;
        email: string;
        avatar: string;
        stats: UserStats;
      };
    }
  | {
      type: "UPDATE_USER";
      payload: {
        id?: number;
        username?: string;
        email?: string;
        avatar?: string;
        stats?: UserStats;
      };
    }
  | { type: "DELETE_USER" };

const UserStateReducer = (state: UserState, action: UserAction): UserState => {
  console.log("state before : ", state);
  if (action.type == "ADD_USER") {
    const newState: UserState = {
      ...state,
      logged: true,
      id: action.payload.id,
      username: action.payload.username,
      email: action.payload.email,
      avatar: action.payload.avatar,
    };
    console.log("state after : ", newState);

    return newState;
  } else if (action.type == "UPDATE_USER") {
    const newState: UserState = {
      ...state,
      id: action.payload.id || state.id,
      username: action.payload.username || state.username,
      email: action.payload.email || state.email,
      avatar: action.payload.avatar || state.avatar,
      stats: action.payload.stats || state.stats,
    };
    console.log("state after : ", newState);
    return newState;
  } else if (action.type == "DELETE_USER") {
    return {
      id: -1,
      logged: false,
      username: "",
      email: "",
      avatar: "",
      stats: {
        losses: 0,
        total_matches: 0,
        wins: 0,
      },
    };
  } else {
    console.log("state after (default): ", state);
    return state;
  }
};

const userStore = createStore(
  {
    logged: false,
    id: -1,
    username: "",
  } as UserState,
  UserStateReducer
);

// Add this helper hook
function useStore(store: any) {
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      forceUpdate((prev) => prev + 1);
    });
    return () => unsubscribe();
  }, [store]);

  return store.getState();
}

export {
  BASE_URL,
  type UserAction,
  type UserActionPayload,
  type UserActionType,
  type UserState,
  UserStateReducer,
  useStore,
  userStore,
};
