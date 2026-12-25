import React, { useEffect } from 'react'
import { useReducer } from 'react';
import { cartReducer, initialState } from './cartReducer';
import CartContext from './CartContext.js';

const STORAGE_KEY = "cart-v1";

function init(){
    try{
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved? JSON.parse(saved) : initialState;
    } catch{
        return initialState;
    }
}


export function CartProvider({children}) {
    const [state, dispatch] = useReducer(cartReducer, initialState, init);
    // console.log(state);

    // persist on every change
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }, [state]);

    // derived data
    const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // console.log(state.items);
    // console.log(totalPrice);

    const value = {
        items: state.items,
        totalItems,
        totalPrice,
        addItem: (product) => dispatch({type: "ADD_ITEM", payload: product}),
        removeItem: (id) => dispatch({type: "REMOVE_ITEM", payload: id}),
        increase: (id) => dispatch({type: "INCREASE", payload: id}),
        decrease: (id) => dispatch({type: "DECREASE", payload: id}),
        clearCart: () => dispatch({type: "CLEAR"})
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}


