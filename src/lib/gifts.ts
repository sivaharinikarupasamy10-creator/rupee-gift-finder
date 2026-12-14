import tulips from '../assets/tulips.asset.json';
import teddy from '../assets/teddy.asset.json';
import hamper from '../assets/hamper.asset.json';
import necklace from '../assets/necklace.asset.json';
export const products = [
  {id:'crochet-tulips', name:'Forever Bloom Crochet Bouquet', category:'Crochet Gifts', price:799, original:999, image:tulips.url, rating:'4.9', reviews:128, badge:'Bestseller', description:'A little bouquet, a whole lot of love. Handcrafted pink crochet tulips wrapped in beautiful paper — blooms that stay with them forever.'},
  {id:'cuddle-bear', name:'The Little Cuddle Bear', category:'Soft Toys', price:599, original:799, image:teddy.url, rating:'4.8', reviews:96, badge:'Most loved', description:'Meet their new favorite cuddle companion. A soft cream teddy finished with a blush satin bow, made for comforting hugs and happy moments.'},
  {id:'self-care-hamper', name:'A Little Self-Love Hamper', category:'Gift Hampers', price:1499, original:1899, image:hamper.url, rating:'4.9', reviews:84, badge:'Premium pick', description:'A thoughtful pause, beautifully packaged. A curated collection of cozy self-care treats in our signature pink gift box.'},
  {id:'heart-necklace', name:'Heart-to-Heart Necklace', category:'Cute Accessories', price:449, original:649, image:necklace.url, rating:'4.7', reviews:112, badge:'New arrival', description:'A delicate gold-tone necklace with a blush heart pendant. A wearable little reminder of your favorite person.'},
];
export type Product = (typeof products)[number];
export type Cart = Record<string, number>;
export function changeQuantity(cart: Cart, id: string, quantity: number): Cart {
  const next = {...cart};
  if(quantity <= 0) delete next[id]; else next[id] = Math.min(99, Math.floor(quantity));
  return next;
}
export function cartTotal(cart: Cart) { return products.reduce((sum, product)=>sum + product.price * (cart[product.id] ?? 0), 0); }
export const money = (amount:number) => `₹${amount.toLocaleString('en-IN')}`;
