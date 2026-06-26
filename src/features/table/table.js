import { createAsyncThunk, createSelector, createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [],
  loading: false,
  error: false,
};

const sleep = (time) => new Promise((res) => setTimeout(res, time));

export const fetchUsers = createAsyncThunk(
  'user/fetch', async () => {

      const response = await fetch(
        "https://api.escuelajs.co/api/v1/users"
      );

      const data = await response.json();
      return data;

  }
)

export const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    setUsers: (state, action) => {
      state.users = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(fetchUsers.pending, (state, data) => {
      state.loading = true;
      state.error = false;
    });
    builder.addCase(fetchUsers.rejected, (state, data) => {
      state.loading = false;
      state.error = true;
      state.data = [];
    });
    builder.addCase(fetchUsers.fulfilled, (state, data) => {
      state.loading = false;
      state.error = false;
      state.users = [
        ...(data?.payload || [])
      ]
    });
  } 
});

export const userRootSelector = (state => state.users);

export const getUsers = createSelector(
  [userRootSelector],
  (userState) => {
    return userState?.users || [];
  }
)

export const getIsUsersLoading = createSelector(
  [userRootSelector],
  (userState) => {
    console.log('userState = ', userState);
    return userState.loading;
  }
)

export const getIsUsersFailed = createSelector(
  [userRootSelector],
  (userState) => {
    return userState.error;
  }
)

export const { setUsers } = userSlice.actions;
export default userSlice.reducer;