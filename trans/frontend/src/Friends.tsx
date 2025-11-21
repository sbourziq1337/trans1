/** @jsx createElement */
import { createElement, Link } from "loomjs";
import { type FriendInfo } from "types";
import { SparkleIcon } from "./icons/Sparkle.js";
import { SquarecleIcon } from "./icons/Squircle.js";

function  FriendComp(props: { friend: FriendInfo }) {
  const active = props.friend.active;
  const username = props.friend.username;
  return (
    <div className="flex flex-row justify-between items-center py-3 px-4 sm:py-4 sm:px-6 w-full opacity-90 hover:opacity-100 cursor-pointer transition-opacity">
      {/* name and avatar */}
      <div className="flex flex-row gap-3 items-center">
        <img
          src={`assets/${props.friend.avatar}`}
          className="w-20 h-20 rounded-full"
          alt="friend avatar"
        />

        <div className="flex flex-col">
          <span className="text-sm sm:text-base font-elegant font-semibold">
            {username}
          </span>
          <span className="text-xs opacity-70">{props.friend.time}</span>
        </div>
      </div>

      {/* active status */}
      <div className="flex gap-1.5 items-center justify-center">
        <Link className="bg-blue text-lightyellow rounded-xl p-4 sm:py-0 border-2 border-lightyellow uppercase shadow-lightyellow  cursor-pointer" to={'/game'}>PLAY</Link>
      </div>
    </div>
  );
}

const friends: FriendInfo[] = [
  {
    avatar: "man_avatar.png",
    id: 1,
    username: "sgouzi",
    time: "2024-01-05",
    active: true,
  },
  {
    avatar: "woman_avatar.png",
    id: 2,
    username: "hasna",
    time: "2024-10-18",
    active: false,
  },
  {
    avatar: "man_avatar.png",
    id: 3,
    username: "omar",
    time: "2024-11-07",
    active: true,
  },
  {
    avatar: "woman_avatar.png",
    id: 4,
    username: "lobna",
    time: "2024-11-30",
    active: false,
  },
  {
    avatar: "man_avatar.png",
    id: 5,
    username: "abobakr",
    time: "2024-12-23",
    active: true,
  },
  {
    avatar: "man_avatar.png",
    id: 6,
    username: "soufian",
    time: "2024-12-29",
    active: true,
  },
];

// main friends component
export function Friends() {
  return (
    <div className="h-full w-full flex flex-col gap-6 items-center justify-center px-4 py-8">
      <span className="text-xl sm:text-2xl font-elegant font-semibold text-blue">
        Online Friends
      </span>

      <div className="relative flex items-center justify-center w-full max-w-2xl">
        <div className="z-40 shadow-darkyellow-xs flex flex-col rounded-xl divide-y w-full max-h-[70vh] sm:max-h-120 overflow-auto divide-lightyellow bg-bg border-2 border-yellowgold/50">
          {friends.length > 0 ? (
            friends.map((friend: FriendInfo) => {
              return <FriendComp friend={friend} />;
            })
          ) : (
            <div className="flex flex-col sm:flex-row text-lg sm:text-2xl gap-4 items-center justify-center p-8">
              <span>you have no friends</span>
              <img
                src="assets/sad-pepe.svg"
                className="w-10"
                alt="pepe sad"
              />
            </div>
          )}
        </div>
        <img
          src="assets/ornament.svg"
          className="z-30 absolute flex items-center justify-center select-none rounded-4xl pointer-events-none opacity-20"
          alt="moroccan ornament decoration"
        />
      </div>
    </div>
  );
}
