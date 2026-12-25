
export const initialState = { items: [] };

export function cartReducer(state, active) {
    console.log(active.payload);
    switch(active.type){
        case "ADD_ITEM":{
            const product = active.payload;

            const exist = state.items.some(
                item => item.id === product.id
            );
                
            if(exist){
                return{
                    ...state,
                    items: state.items.map(item => 
                        item.id === product.id
                        ? {...item, quantity: item.quantity + 1}
                        : item
                    )
                };
            }
    
            return{
                ...state,
                items: [
                    ...state.items,
                    {
                        id: product.id,
                        title: product.title,
                        price: product.price,
                        thumbnail: product.thumbnail,
                        quantity: 1
                    }
                ]
            };
        }

        case "REMOVE_ITEM": {
            return{
                ...state,
                items: state.items.filter(
                    item => item.id !== active.payload
                )
            };
        }

        case "INCREASE": {
            return{
                ...state,
                items: state.items.map(item => 
                    item.id === active.payload
                    ? {...item, quantity: item.quantity + 1}
                    : item
                )
            }
        };

        case "DECREASE": {
            return{
                ...state,
                items: state.items
                    .map(item =>
                        item.id === active.payload
                            ? { ...item, quantity: item.quantity - 1 }
                            : item
                    )
                    .filter(item => item.quantity > 0)
            }
        };

        case "CLEAR": 
            return initialState;

        default: 
            throw new Error(`Unknown action: ${active.type}`);


    }
}

