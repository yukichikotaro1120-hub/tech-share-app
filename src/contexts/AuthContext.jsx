import { createContext, useState, useContext } from "react";

// ログイン状態を共有するためのContextの器を作成する
const AuthContext = createContext();
// 認証状態を子コンポーネント全体に提供する
export function AuthProvider({ children }) {
    // ログイン状態を管理する
    // 初期値のnullは未ログイン状態を表す
    const [user, setUser] = useState(null);

    // ログイン処理
    // ユーザー名をTech Taroに設定する
    const login = () => {
        setUser({ name: "Tech Taro" });
    };

     // ログアウト処理
    // userをnullに戻して未ログイン状態にする
    const logout = () => {
        setUser(null);
    };

    // ユーザー情報・ログイン機能・ログアウト機能を
    // 子コンポーネント全体で使用できるようにする
    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

// Contextから認証情報を取得するカスタムフック
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);