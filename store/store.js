import {makeAutoObservable} from 'mobx';

class CartStore {
  items = [
  {
    id: 'field-journal',
    name: 'Field Notes Journal',
    detail: 'A5 · Moss',
    price: 28,
    quantity: 1,
    artwork: 'journal',
  },
  {
    id: 'stoneware-cup',
    name: 'Desk Cup',
    detail: 'Stoneware · Sand',
    price: 18,
    quantity: 2,
    artwork: 'cup',
  },
  {
    id: 'canvas-tote',
    name: 'Everyday Tote',
    detail: 'Heavy canvas · Natural',
    price: 34,
    quantity: 1,
    artwork: 'tote',
  },
];
count = 0;
constructor() {
    makeAutoObservable(this);
  }

  get itemCount() {

    return this.items.reduce((total, item) => total + item.quantity, 0);
  }
 get subtotal() {
    return this.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
  }
   updateQuantity(id, change) {
    const item = this.items.find(item => item.id === id);

    if (!item || item.quantity + change < 1) return;

    item.quantity += change;
  }

   removeItem(id) {
    this.items = this.items.filter(item => item.id !== id);
  }
}
const cartStore = new CartStore();
export default cartStore;