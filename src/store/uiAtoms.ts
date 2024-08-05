import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

export const registerNumber = atomWithStorage('registerNumber', '');
export const currentPageAtom = atomWithStorage('currentPage', '');
export const sidebarAtom = atom(false);
export const sidebarOptionAtom = atom(false);
