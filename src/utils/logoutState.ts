type LogoutCallback = () => void;

const state: { callback: LogoutCallback | null } = {
  callback: null,
};

export const setLogoutCallback = (cb: LogoutCallback) => {
  state.callback = cb;
};

export const triggerLogout = () => {
  state.callback?.();
};
