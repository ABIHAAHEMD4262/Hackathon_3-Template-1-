
import { Product } from "../../../types/products";
import { client } from "@/sanity/lib/client"; 

export const getAllProducts = async () => {
    const query = `*[_type == "products" ]{
        _id,
        name,
        price,
        discountPercent,
        image,
        description,
        category,
        colors,
        sizes,
        new,
        slug
      }`;
    const products = await client.fetch(query);
    return products;
};



// The same product in two sizes is two separate lines in the cart.
const isSameLine = (item: Product, productId: string, size?: string) =>
    item._id === productId && item.selectedSize === size

export const addToCart =(product:Product, size?: string)=>{
    const cart : Product[] = JSON.parse(localStorage.getItem('cart') || '[]')

    const existingProduuctIndex = cart.findIndex(item=> isSameLine(item, product._id, size))

    if(existingProduuctIndex > -1){
        cart[existingProduuctIndex].inventory += 1
    }
    else {
        cart.push({
            ...product, inventory: 1, selectedSize: size
        })
    }
    localStorage.setItem('cart', JSON.stringify(cart))
}

export const removeCartItem =(productId:string, size?: string) => {
    let cart : Product[] = JSON.parse(localStorage.getItem('cart') || '[]')
    cart = cart.filter(item => !isSameLine(item, productId, size))
    localStorage.setItem('cart' , JSON.stringify(cart))
}

export const updateCartQuantity = (productId:string , quantity: number, size?: string) => {
    const cart : Product[] = JSON.parse(localStorage.getItem('cart') || '[]')
    const productIndex = cart.findIndex(item => isSameLine(item, productId, size))

    if(productIndex > -1){
        cart[productIndex].inventory= quantity
        localStorage.setItem('cart', JSON.stringify(cart))
    }
}

export const getCartItems =() : Product[]=>{
   return JSON.parse(localStorage.getItem('cart') || '[]')
}