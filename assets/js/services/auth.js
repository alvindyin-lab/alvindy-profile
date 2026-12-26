/* 01. Administrator authentication */
const P=window.Portfolio;
let user=null;
export function isAuthenticated(){return Boolean(user);}
export function getUser(){return user;}
export async function login(email,password){
    const auth=P.supabase.getAuth();
    const {data,error}=await auth.signInWithPassword({email:email.trim(),password});
    if(error) throw error;
    try {
        if(data.user?.id!==P.backend.security.adminUid) throw new Error('Akun bukan administrator. Periksa UID konfigurasi.');
        const result=await P.content.load();
        user=data.user;
        return result;
    } catch(error){await auth.signOut({scope:'local'});throw error;}
}
export async function logout(){
    user=null;
    const {error}=await P.supabase.getAuth().signOut({scope:'local'});
    if(error) throw error;
}
export async function changePassword(oldPassword,newPassword){
    if(!user) throw new Error('Silakan login.');
    if(newPassword.length<P.backend.security.minPasswordLength||newPassword===oldPassword) throw new Error('Password baru minimal 8 karakter dan harus berbeda.');
    const auth=P.supabase.getAuth();
    const {error}=await auth.signInWithPassword({email:user.email,password:oldPassword});
    if(error) throw error;
    const result=await auth.updateUser({password:newPassword});
    if(result.error) throw result.error;
}
