import * as vault from './vault.js';
import {seal,unseal} from './crypto.js';
import * as github from './github.js';
export const configured=async()=>Boolean(await vault.read());
export async function setup(token,password){const record=await seal(token.trim(),password);const data=await github.login(token.trim());try{await vault.save(record);return data;}catch(e){github.logout();throw e;}}
export async function login(password){return github.login(await unseal(await vault.read(),password));}
export async function changePassword(oldPassword,newPassword){const token=await unseal(await vault.read(),oldPassword);await vault.save(await seal(token,newPassword));}
export async function reset(){github.logout();await vault.clear();}
export const logout=github.logout;
