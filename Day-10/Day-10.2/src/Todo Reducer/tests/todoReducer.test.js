import { todoReducer, initialState } from "../Reducers/todoReducer";

let state = initialState;

// TEST 1: Add React task
state = todoReducer(state, {
    any: "ADD",
    payload: {
        id: 1,
        title: "Learn React",
        complete: false
    }
});

console.log("Test 1:", state);


// TEST 2: Add JavaScript task
state = todoReducer(state, {
    any: "ADD",
    payload: {
        id: 2,
        title: "Learn JavaScript",
        complete: false
    }
});

console.log("Test 2:", state);


// TEST 3: Toggle React task
state = todoReducer(state, {
    any: "TOGGLE",
    payload: 1
});

console.log("Test 3:", state);


// TEST 4: Delete JavaScript task
state = todoReducer(state, {
    any: "DELETE",
    payload: 2
});

console.log("Test 4:", state);


// TEST 5: Clear completed tasks
state = todoReducer(state, {
    any: "CLEAR_COMPLETED"
});

console.log("Test 5:", state);