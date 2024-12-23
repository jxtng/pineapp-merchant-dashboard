import { atomWithStorage } from 'jotai/utils';

export const authAtom = atomWithStorage('auth', null, undefined, {
  getOnInit: true,
});
