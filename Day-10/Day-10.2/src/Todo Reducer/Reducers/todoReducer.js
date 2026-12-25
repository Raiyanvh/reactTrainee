// export const initialState = [
//     {id: 1, title: "kais dream that he love give money for his", complete: false},
//     {id: 2, title: "he buy new a Laptop", complete: true},
//     {id: 3, title: "The cat have bited mouse", complete: true}
// ];

export const initialState = [];

export function todoReducer(state, active){
    switch(active.any){
        case "ADD": 
            // console.log(state);
            return [
                ...state,
                active.payload
            ]
        case "TOGGLE": {
            const newState = state.map(todo => {
                if(todo.id === active.payload){
                    return{
                        ...todo,
                        complete: !todo.complete
                    }
                }else{
                    return todo
                }
            });

            return newState;
        }
        case "DELETE":{
            const deleteTodo = state.filter(todo => todo.id !== active.payload);

            return deleteTodo;
        }
        case "CLEAR_COMPLETED":
            const clear = state.filter(todo => !todo.complete);
            console.log(clear);
            return clear;
        default:
            return state;
    }
}