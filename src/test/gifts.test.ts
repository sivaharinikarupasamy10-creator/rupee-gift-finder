import { describe, it, expect } from 'vitest';
import { changeQuantity, cartTotal, products } from '../lib/gifts';
describe('Gift bag',()=>{
 it('supports quantity selection and removing a gift',()=>{expect(changeQuantity({'crochet-tulips':2},'crochet-tulips',3)).toEqual({'crochet-tulips':3});expect(changeQuantity({'crochet-tulips':2},'crochet-tulips',0)).toEqual({});});
 it('calculates order subtotal from selected quantities',()=>{const first=products[0]; const second=products[1];if(!first||!second)throw new Error('Sample gifts missing');expect(cartTotal({[first.id]:2,[second.id]:1})).toBe(first.price*2+second.price);});
});
