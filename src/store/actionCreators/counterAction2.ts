import * as actionTypes from '../actionTypes'
const add = (payload: any) => ({ type: actionTypes.ADD2, payload });
const minus = (payload: any) => ({ type: actionTypes.MINUS2, payload });
export default {
    add,
    minus
}
