export const isIOS = (): boolean => driver.isIOS;

export const byId = (id: string) => $(`~${id}`);
