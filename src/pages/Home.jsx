import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSearch } from "../hooks/useSearch";

export default function Home() {
    const [articles, setArticles] = useState([]);

    // カスタムフックを使って検索処理を行う
    const { searchQuery, setSearchQuery, filteredArticles } = useSearch(articles);

    // APIから記事を全件取得する
    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL}/articles`)
            .then((res) => res.json())
            .then((data) => setArticles(data))
            .catch((error) => console.error(error));
    }, []);

    return (
        <div>
            {/* 検索ワードの入力欄 */}
            <input
                type="text"
                placeholder="記事を検索..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-1/2 px-4 py-2 mb-6 border rounded-lg bg-white"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredArticles.map((article) => (
                    <Link
                        key={article.id}
                        to={`/articles/${article.id}`}
                        className="block bg-white p-6 rounded-lg shadow hover:shadow-md transition"
                    >
                        <h2 className="text-xl font-bold mb-2 text-gray-800">
                            {article.title}
                        </h2>

                        <p className="text-gray-500 text-sm mb-4">
                            {article.author}・{article.createdAt}
                        </p>

                        <p className="text-gray-600 line-clamp-3">
                            {article.content}
                        </p>
                    </Link>
                ))}

                {/* 検索結果が0件の場合にメッセージを表示する */}
                {filteredArticles.length === 0 && (
                    <p className="text-gray-500">記事が見つかりません。</p>
                )}
            </div>
        </div>
    );
}