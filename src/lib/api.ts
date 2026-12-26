export const API_BASE_URL: string =
    import.meta.env.VITE_API_BASE_URL ||
    (import.meta.env.PROD ? 'https://api.kefasbarbershop.id/api' : '/api');

export const UPLOADS_BASE_URL: string = import.meta.env.PROD
    ? API_BASE_URL.replace(/\/api$/, '')
    : '';

export async function apiFetch<T>(path:string,options:RequestInit={}):Promise<T>{const token=localStorage.getItem('token');const r=await fetch(API_BASE_URL+path,{...options,headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{}),...options.headers}});const d=await r.json();if(!r.ok)throw Error(d.error||'Permintaan gagal');return d;}
