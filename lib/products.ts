export type Product={id:string;name:string;subtitle:string;price:number;category:string;image:string;hover:string;color:string;material:string;badge?:string};
export const products:Product[]=[
 {id:'alba-coat',name:'The Alba Coat',subtitle:'Double-faced cashmere',price:1890,category:'Women',image:'/images/product-coat.jpg',hover:'/images/product-knit.jpg',color:'Camel',material:'Cashmere',badge:'New'},
 {id:'siena-knit',name:'Siena Polo Knit',subtitle:'Brushed cashmere',price:690,category:'Women',image:'/images/product-knit.jpg',hover:'/images/product-scarf.jpg',color:'Oatmeal',material:'Cashmere'},
 {id:'valerio-loafer',name:'Valerio Loafer',subtitle:'Hand-finished calfskin',price:780,category:'Men',image:'/images/product-loafer.jpg',hover:'/images/product-coat.jpg',color:'Espresso',material:'Leather',badge:'Bestseller'},
 {id:'silk-foulard',name:'Atelier Foulard',subtitle:'Hand-rolled silk',price:290,category:'Accessories',image:'/images/product-scarf.jpg',hover:'/images/product-knit.jpg',color:'Ivory',material:'Silk'},
];
export const money=(n:number)=>new Intl.NumberFormat('en-GB',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n);
