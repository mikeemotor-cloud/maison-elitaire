'use client';
import {createContext,useContext,useEffect,useState} from 'react';
import type {Product} from '@/lib/products';

type Store={cart:Product[];wishlist:string[];add:(p:Product)=>void;removeAt:(index:number)=>void;toggleWish:(id:string)=>void;search:boolean;setSearch:(v:boolean)=>void;menu:boolean;setMenu:(v:boolean)=>void};
const C=createContext<Store|null>(null);
export const useStore=()=>{const c=useContext(C);if(!c)throw Error('Store missing');return c};

export function StoreProvider({children}:{children:React.ReactNode}){
 const[cart,setCart]=useState<Product[]>([]),[wishlist,setWishlist]=useState<string[]>([]),[search,setSearch]=useState(false),[menu,setMenu]=useState(false),[ready,setReady]=useState(false);
 useEffect(()=>{try{setCart(JSON.parse(localStorage.getItem('me-cart')||'[]'));setWishlist(JSON.parse(localStorage.getItem('me-wishlist')||'[]'))}catch{}setReady(true)},[]);
 useEffect(()=>{if(ready){localStorage.setItem('me-cart',JSON.stringify(cart));localStorage.setItem('me-wishlist',JSON.stringify(wishlist))}},[cart,wishlist,ready]);
 return <C.Provider value={{cart,wishlist,add:p=>setCart(x=>[...x,p]),removeAt:index=>setCart(x=>x.filter((_,i)=>i!==index)),toggleWish:id=>setWishlist(x=>x.includes(id)?x.filter(i=>i!==id):[...x,id]),search,setSearch,menu,setMenu}}>{children}</C.Provider>
}
