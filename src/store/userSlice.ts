import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api';
import * as SecureStore from 'expo-secure-store';

export const loginUser = createAsyncThunk('user/login', async (credentials: any, { rejectWithValue }) => {
    try {
        const response = await api.post('/login', credentials);
        if (response.data.token) {
            await SecureStore.setItemAsync('token', response.data.token);
        }
        const { data } = await api.get('/load');
        return data.user;
    } catch (error: any) {
        console.log("LOGIN ERROR IN APP:", error.message, error.response?.data);
        return rejectWithValue(error.response?.data?.message || 'Login failed');
    }
});

export const registerUser = createAsyncThunk('user/register', async (userData: any, { rejectWithValue }) => {
    try {
        const response = await api.post('/register', userData);
        if (response.data.token) {
            await SecureStore.setItemAsync('token', response.data.token);
        }
        const { data } = await api.get('/load');
        return data.user;
    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || 'Registration failed');
    }
});

export const loadUser = createAsyncThunk('user/load', async (_, { rejectWithValue }) => {
    try {
        const { data } = await api.get('/load');
        return data.user;
    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || 'Failed to load user');
    }
});

export const logoutUser = createAsyncThunk('user/logout', async (_, { rejectWithValue }) => {
    try {
        await api.post('/logout');
        await SecureStore.deleteItemAsync('token');
        return true;
    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || 'Logout failed');
    }
});

const userSlice = createSlice({
    name: 'user',
    initialState: {
        loading: false,
        error: null as string | null,
        isAuthenticated: false,
        user: null,
    },
    reducers: {
        clearErrors: (state) => {
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(loginUser.fulfilled, (state, action) => { state.loading = false; state.isAuthenticated = true; state.user = action.payload; })
            .addCase(loginUser.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })

            .addCase(registerUser.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(registerUser.fulfilled, (state, action) => { state.loading = false; state.isAuthenticated = true; state.user = action.payload; })
            .addCase(registerUser.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })

            .addCase(loadUser.pending, (state) => { state.loading = true; })
            .addCase(loadUser.fulfilled, (state, action) => { state.loading = false; state.isAuthenticated = true; state.user = action.payload; })
            .addCase(loadUser.rejected, (state, action) => { state.loading = false; state.isAuthenticated = false; state.user = null; })

            .addCase(logoutUser.fulfilled, (state) => { state.isAuthenticated = false; state.user = null; });
    },
});

export const { clearErrors } = userSlice.actions;
export default userSlice.reducer;
