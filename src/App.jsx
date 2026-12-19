import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/templates/Layout';
import Home from './pages/Home';
import Article from './pages/Article';
import Editor from './pages/Editor';

export default function App() {
    return (
        // アプリ全体でログイン状態を共有する
        <AuthProvider>
            {/* URLに応じて表示するページを切り替える */}
            <BrowserRouter>
                <Routes>
                    {/* 全ページ共通のレイアウトを設定する */}
                    <Route path="/" element={<Layout />}>

                        {/* 記事一覧ページ */}
                        <Route index element={<Home />} />

                        {/* 記事詳細ページ */}
                        <Route path="articles/:id" element={<Article />} />

                        {/* 記事の新規作成ページ */}
                        <Route path="create" element={<Editor />} />

                        {/* 記事の編集ページ */}
                        <Route path="edit/:id" element={<Editor />} />

                    </Route>
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}