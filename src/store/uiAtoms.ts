import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";

export const registerNumber = atomWithStorage("registerNumber", "");
export const registerEmail = atomWithStorage("registerEmail", "");
export const currentPageAtom = atomWithStorage("currentPage", "");
export const routeNameAtom = atomWithStorage("routeName", "");
export const sidebarAtom = atom(true);
export const sidebarOptionAtom = atom(false);
