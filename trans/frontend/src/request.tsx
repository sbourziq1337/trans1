import { type Method } from "./types";
import { BASE_URL } from "globals";

const request = async (
  endpoint: string,
  method: Method = "GET",
  body?: {}
): Promise<Response> => {
  if (method == "GET") {
    return getReq(endpoint);
  } else {
    return postReq(endpoint, body || {});
  }
};

const postReq = async (endpoint: string, body: any = {}, requestInit: RequestInit | null = null): Promise<Response> => {
  let defaultInit: RequestInit = {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };

  const reqInit = requestInit ? { ...defaultInit, ...requestInit } : defaultInit;

  console.log("sending -> ", BASE_URL + endpoint, reqInit);
  const res = await fetch(BASE_URL + endpoint, reqInit);
  if (!res.ok) {
    // some non-JSON responses may throw on res.json(); guard it
    let errData;
    try { errData = await res.json(); } catch (e) { errData = { status: res.status, statusText: res.statusText }; }
    throw errData;
  }
  return res;
};

const getReq = async (endpoint: string): Promise<Response> => {
  const res = await fetch(BASE_URL + endpoint, { credentials: "include" });
  if (!res.ok) {
    const errData = await res.json();
    throw errData;
  }
  return res;
};

const postAvatarReq = async (form: FormData): Promise<Response> => {
  const reqInit: RequestInit = {
    method: "POST",
    credentials: "include",
    body: form,
  };

  console.log("to -> ", BASE_URL + "/update/avatar");
  const res = await fetch(BASE_URL + "/update/avatar", reqInit);
  if (!res.ok) {
    const errData = await res.json();
    throw errData;
  }
  return res;
};

export { getReq, postReq, request, postAvatarReq };
