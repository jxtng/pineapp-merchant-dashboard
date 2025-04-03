import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";

export const registerNumber = atomWithStorage("registerNumber", "");
export const registerEmail = atomWithStorage("registerEmail", "");
export const registerToken = atomWithStorage("registerToken", "");
export const currentPageAtom = atomWithStorage("currentPage", "");
export const routeNameAtom = atomWithStorage("routeName", "");
export const businessNameAtom = atomWithStorage("businessName", "");
export const sidebarAtom = atom(true);
export const sidebarOptionAtom = atom(false);
export const viewAtom = atom("main");
