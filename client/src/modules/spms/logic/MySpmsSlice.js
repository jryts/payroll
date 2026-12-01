import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../../api';
import { isObject, _decodeData, _catch, _return } from "../../../api/helpers";
import { reset } from "../../../modules/login/logic/LoginSlice";

export const getMySpms = createAsyncThunk(
    'spms/getMySpms', // function name to call in login screen
    async ({ token, body }, thunkAPI) => {
        try {
            const response = await api.post(`spms/getMySpms`, body, token);
            let data = await response.json();
            if (response.status === 200) {
                return _return(data);
            } else {
                // call logout hhere
                return thunkAPI.dispatch(reset({}));
            }
        } catch (e) {
            return _catch(thunkAPI);
        }
    },
);
export const getSpms = createAsyncThunk(
    'spms/getSpms', // function name to call in login screen
    async ({ token, body }, thunkAPI) => {
        try {
            console.log(body);
            const response = await api.post(`spms/getSpms`, body, token);
            let data = await response.json();
            if (response.status === 200) {
                return _return(data);
            } else {
                // call logout hhere
                return thunkAPI.dispatch(reset({}));
            }
        } catch (e) {
            return _catch(thunkAPI);
        }
    },
);

export const getSpmsTypes = createAsyncThunk(
    'spms/getSpmsTypes', // function name to call in login screen
    async ({ token }, thunkAPI) => {
        try {
            const response = await api.get(`spms/getSpmsTypes`, token);
            let data = await response.json();
            if (response.status === 200) {
                return _return(data);
            } else {
                // call logout hhere
                return thunkAPI.dispatch(reset({}));
            }
        } catch (e) {
            return _catch(thunkAPI);
        }
    },
);

//////////////////////////////////////

const initialState = {
    mySpmsLists: [],
    spmsTypes: [],
    isFetching: false,
    isError: false
}


const MySpmsSlice = createSlice({
    name: 'mySpms',
    initialState: initialState,
    reducers: {
        // non async reducer
        ADD_STATE: (state, action) => {
            // "data" object key is required from your component method
            // adding of object to array state
            const data = action.payload.data
            state[action.payload.slicekey].push(data)
        },
        UPDATE_STATE: (state, action) => {
            // updating of states using array index or object value (unique id from DB)
            // if is_idx===true the where param is an array index else where is an  object value of array (unique id from DB)
            const { slicekey, is_idx, where, objkey, where_value } = action.payload
            if (is_idx && isObject(objkey)) {
                for (const [key, value] of Object.entries(objkey)) {
                    state[slicekey][where][key] = value;
                }
            } else {
                const init_update = state[slicekey].find(init_update => init_update[where] === where_value)
                if (init_update && isObject(objkey)) {
                    for (const [key, value] of Object.entries(objkey)) {
                        init_update[key] = value
                    }
                }
            }
        },
        FETCH_STATE: (state, action) => {
            // fetching of json updates from db
            // or asigning of multiple json objects to states (will override the current states )
            const { slicekey, data } = action.payload
            state[slicekey] = data;
        },
        REMOVE_STATE: (state, action) => {
            // removing of states using array index or object value (unique id from DB)
            // if is_idx===true the where param is an array index else where is an  object value of array (unique id from DB)
            const { slicekey, where, objkey, is_idx } = action.payload
            if (is_idx) {
                state = state[slicekey].splice(where, 1);
            } else {
                state[slicekey].map((toRemove, idx) => {
                    if (toRemove[objkey] === where) {
                        state = state[slicekey].splice(idx, 1);
                    }
                })
            }
        },
        TRUE_FALSE_STATE: (state, action) => {
            // TOGGLE TRUE /FALSE
            const { slicekey } = action.payload;
            state[slicekey] = !slicekey
        },
    },
    extraReducers: {
        // async reducers

        //getMySpms
        [getMySpms.fulfilled]: (state, { payload }) => {
            state.isError = false;
            state.mySpmsLists = payload.apiRet;
            state.isFetching = false;
        },
        [getMySpms.rejected]: (state, { payload }) => {
            state.isFetching = false;
            state.isError = true;
        },
        [getMySpms.pending]: (state) => {
            state.isFetching = true;
            state.isError = false;
        },
        //getSpms
        [getSpms.fulfilled]: (state, { payload }) => {
            state.isError = false;
            state.mySpmsLists = payload.apiRet;
            state.isFetching = false;
        },
        [getSpms.rejected]: (state, { payload }) => {
            state.isFetching = false;
            state.isError = true;
        },
        [getSpms.pending]: (state) => {
            state.isFetching = true;
            state.isError = false;
        },
        //getSpmsTypes
        [getSpmsTypes.fulfilled]: (state, { payload }) => {
            state.isError = false;
            state.spmsTypes = payload.apiRet;
            state.isFetching = false;
        },
        [getSpmsTypes.rejected]: (state, { payload }) => {
            state.isFetching = false;
            state.isError = true;
        },
        [getSpmsTypes.pending]: (state) => {
            state.isFetching = true;
            state.isError = false;
        },
    },
});

export const { ADD_STATE, UPDATE_STATE, FETCH_STATE, REMOVE_STATE, TRUE_FALSE_STATE } = MySpmsSlice.actions;

export default MySpmsSlice.reducer;

export const updateStatus = async ({ token, count, status, reviewedBy }) => {
    const body = JSON.stringify({ count: count, status: status, reviewedBy: reviewedBy });
    const response = await api.post('spms/updateStatus', body, token);
    if (response.status === 200) {
        let data = await response.json();
        let _data = await _return(data);
        console.log(_data);
        if (_data.status) {
            return true;
        } else {
            return false;
        }

    } else {
        return 401;
    }
}


export const updateInfo = async ({ token, count, body }) => {
    const _body = JSON.stringify(body);

    console.log(_body);
    const response = await api.post('spms/updateInfo', _body, token);
    if (response.status === 200) {
        let data = await response.json();
        let _data = await _return(data);
        console.log(_data);
        if (_data.status) {
            return true;
        } else {
            return false;
        }

    } else {
        return 401;
    }
}

export const getUser = async ({ token, count }) => {
    const response = await api.get(`users/id/${count}`, token);
    let data = await response.json();
    if (response.status === 200) {
        let _data = await _decodeData(data);
        return {
            status: 200,
            data: _data
        };
    } else if (response.status === 400) {
        return {
            status: 400,
        };
    } else {
        return {
            status: 401,
        };
    }
}
