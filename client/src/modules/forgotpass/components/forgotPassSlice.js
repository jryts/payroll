import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {api} from '../../../api';

export const verifyEmail = createAsyncThunk(
  'login/verifyEmail', // function name to call in login screen
  async ({body}, thunkAPI) => {
    try {
      const response = await api.auth('login/login', body);
      console.log('response',response);
      let data = await response.json();
      console.log('data',data);
      if (response.status === 200) {
        return {
          status: true,
          msg: 'Vrification Success',
          apiRet: data,
        };
      } else {
        return thunkAPI.rejectWithValue({
          status: false,
          msg: 'Vrification failed',
          apiRet: data,
        });
      }
    } catch (e) {
      return thunkAPI.rejectWithValue({
        status: false,
        msg: 'Vrification failed',
        apiRet: {errors:[]},
      });
    }
  },
);

// Slice

const initState ={
  is_loggedin: false,
  logindata: [],
  isFetching: false,
  isError: false,
  errorMessage: [],
  isWelcomed: false,
  return: null,
}

const forgotPassSlice = createSlice({
  name: 'forgotpass',
  initialState: initState,
  reducers: {
    logoutSuccess: (state, action) => {
      state.is_loggedin = false;
      state.isError = false;
      state.isWelcomed = false;
      state.logindata = [];
    },
    assignState: (state, action) => {
      const {slicekey, value} = action.payload;
      state[slicekey] = value;
    },
    reset: state => initState
  },
  extraReducers: {
    [verifyEmail.fulfilled]: (state, {payload}) => {
      state.is_loggedin = true;
      state.isError = false;
      state.logindata = payload.apiRet;
      state.isFetching = false;
      state.return = null;
    },
    [verifyEmail.rejected]: (state, {payload}) => {
      state.isFetching = false;
      state.isError = true;
      state.return = payload.apiRet;
    },
    [verifyEmail.pending]: (state) => {
      state.isFetching = true;
      state.isError = false;
      state.return = null;
    },
  },
});

export const { setIsError, assignState,reset} = forgotPassSlice.actions;
export default forgotPassSlice.reducer;
