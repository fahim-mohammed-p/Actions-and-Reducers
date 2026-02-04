import {combineReducers} from "redux"
import counterReducer from "./CounterReducer"
import messageReducer from "./messageReducer"

const rootReducer=combineReducers({
    count:counterReducer,
    message:messageReducer,
})
export default rootReducer