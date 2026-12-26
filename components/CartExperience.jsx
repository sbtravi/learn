'use client';

import { useState } from 'react';
import Link from 'next/link';
import { observer } from "mobx-react-lite";
import cartStore from '../store/store';


const formatPrice = (amount) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);

const CartExperience = () => {

  
const items = cartStore.items;
const itemCount = cartStore.itemCount;
const subtotal = cartStore.subtotal;


  return (
    <section className="cart-container container" aria-labelledby="cart-title">
      <header className="cart-heading">
        <p className="cart-breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Cart</span>
        </p>
        <div className="cart-title-row">
          <h1 className="cart-title" id="cart-title">Shopping cart</h1>
          <span className="cart-count">
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </span>
        </div>
        <p className="cart-caption">Sample cart · changes reset when you refresh.</p>
      </header>

      <div className="cart-layout">
        <div className="cart-items-column">
          {items.length === 0 ? (
            <div className="cart-empty">
              <h2>Your cart is empty</h2>
              <p>There are no items here right now.</p>
              <Link className="button button-primary" href="/">
                Return to Northstar
              </Link>
            </div>
          ) : (
            <ul className="cart-items" aria-label="Items in your cart">
              {items.map((item) => (
                <li className="cart-item" key={item.id}>
                  <div
                    className={`cart-art cart-art--${item.artwork}`}
                    aria-hidden="true"
                  >
                    <span className="cart-art-shape" />
                  </div>
                  <div className="cart-product">
                    <h2 className="cart-product-name">{item.name}</h2>
                    <p className="cart-product-detail">{item.detail}</p>
                  </div>
                  <div className="cart-price">
                    <span className="cart-unit-price">
                      {formatPrice(item.price)} each
                    </span>
                    <strong className="cart-line-total">
                      {formatPrice(item.price * item.quantity)}
                    </strong>
                  </div>
                  <div className="cart-item-controls">
                    <div
                      className="cart-quantity"
                      role="group"
                      aria-label={`Quantity for ${item.name}`}
                    >
                      <button
                        className="cart-quantity-button"
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        disabled={item.quantity <= 1}
                        onClick={() => cartStore.updateQuantity(item.id, -1)}
                      >
                        <span aria-hidden="true">−</span>
                      </button>
                      <span className="cart-quantity-value" aria-live="polite">
                        {item.quantity}
                      </span>
                      <button
                        className="cart-quantity-button"
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => cartStore.updateQuantity(item.id, 1)}
                      >
                        <span aria-hidden="true">+</span>
                      </button>
                    </div>
                    <button
                      className="cart-remove"
                      type="button"
                      onClick={() => cartStore.removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <aside className="cart-summary" aria-labelledby="summary-title">
            <h2 id="summary-title">Order summary</h2>
            <dl className="cart-summary-lines">
              <div>
                <dt>Subtotal · {cartStore.itemCount} {cartStore.itemCount === 1 ? 'item' : 'items'}</dt>
                <dd>{formatPrice(cartStore.subtotal)}</dd>
              </div>
              <div>
                <dt>Shipping &amp; tax</dt>
                <dd>Calculated later</dd>
              </div>
            </dl>
            <div className="cart-summary-total">
              <span>Estimated total</span>
              <strong>{formatPrice(cartStore.subtotal)}</strong>
            </div>
            <p className="cart-summary-note">
              Shipping and tax are not included. Checkout is not available in
              this demo.
            </p>
            <Link className="cart-continue-link" href="/">
              Continue to Northstar
              <span aria-hidden="true">→</span>
            </Link>
          </aside>
        )}
      </div>
      {/* <p className="visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p> */}
    </section>
  );
}
export default observer(CartExperience);