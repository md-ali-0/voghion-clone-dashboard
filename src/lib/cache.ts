/* eslint-disable @typescript-eslint/no-unused-vars */

export async function setCache(_key: string, _value: string) {
  console.log("Cache functionality disabled - using cookies instead");
  return Promise.resolve();
}

export async function getCache(_key: string) {
  console.log("Cache functionality disabled - using cookies instead");
  return Promise.resolve(null);
}

export async function deleteCache(_key: string) {
  console.log("Cache functionality disabled - using cookies instead");
  return Promise.resolve();
}

export async function clearCache() {
  console.log("Cache functionality disabled - using cookies instead");
  return Promise.resolve();
}
