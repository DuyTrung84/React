import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import storage from 'redux-persist/lib/storage'; // storage mặc định là localStorage (web)

import {
    FLUSH,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
    REHYDRATE,
    persistReducer,
    persistStore,
} from 'redux-persist';

// Cấu hình redux-persist
// key: tên gốc trong localStorage
// storage: nơi lưu trữ (ở đây là localStorage)
// whitelist: chỉ định reducer nào được lưu lại
const persistConfig = {
    key: 'root',
    storage,
    whitelist: ['cart', "auth"]
}

// Kết hợp tất cả reducer lại thành 1 rootReducer
// sau này import các sliceReducer rồi thêm vào đây
const rootReducer = combineReducers({
    // [pokemonApi.reducerPath]: pokemonApi.reducer,
})

// Chứa các middleware
const middleware: any = [
    // pokemonApi.middleware
]

// Gói rootReducer bằng persistReducer để có thể lưu state vào storage
const persistedReducer = persistReducer(persistConfig, rootReducer)

// Tạo store chính
export const store = configureStore({
    reducer: persistedReducer, // dùng persistedReducer thay vì rootReducer
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                // bỏ qua những action này vì redux-persist có chứa non-serializable value
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }).concat(...middleware), // thêm các middleware khác vào
})

// Tạo persistor để dùng với <PersistGate />
export const persistor = persistStore(store);

// setupListeners giúp RTK Query tự động refetch khi reconnect hoặc khi focus lại window
setupListeners(store.dispatch)

// Kiểu của RootState (toàn bộ state trong store)
export type RootState = ReturnType<typeof store.getState>

// Kiểu dispatch chuẩn để dùng với useDispatch
export type AppDispatch = typeof store.dispatch
