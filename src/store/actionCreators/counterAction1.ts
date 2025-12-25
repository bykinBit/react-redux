import * as actionTypes from '../actionTypes'
const add = (payload: any) => ({ type: actionTypes.ADD1, payload });
const minus = (payload: any) => ({ type: actionTypes.MINUS1, payload });
const thunkAdd = () => {
    return function (dispatch: any) {
        setTimeout(() => {
            dispatch({ type: actionTypes.ADD1, payload: 1 })
        }, 1000);
    }
}
const promiseAdd = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ type: actionTypes.ADD1, payload: 1 })
        }, 1000);
    })
}
const promise2Add = () => {
    return {
        type: actionTypes.ADD1,
        payload: new Promise((resolve, reject) => {
            setTimeout(() => {
                let random = Math.random();
                if (random > .5) {
                    resolve(random)
                } else {
                    reject(random)
                }
            }, 1000);
        })
    }
}
export default {
    add,
    minus,
    thunkAdd,
    promiseAdd,
    promise2Add
}
