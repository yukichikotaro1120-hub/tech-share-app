import { useState, useMemo } from 'react';

export function useSearch(initialArticles) {
    // 検索ワードを管理する
    const [searchQuery, setSearchQuery] = useState('');

    // 検索条件に一致する記事を絞り込む
    const filteredArticles = useMemo(() => {
        // 検索ワードが空欄の場合は全記事を返す
        if (!searchQuery) return initialArticles;

        // 検索ワードを小文字に変換する
        const lowerQuery = searchQuery.toLowerCase();

        // タイトルまたは本文に検索ワードが含まれる記事を返す
        return initialArticles.filter(
            (article) =>
                article.title.toLowerCase().includes(lowerQuery) ||
                article.content.toLowerCase().includes(lowerQuery)
        );
    }, [searchQuery, initialArticles]);

    // 検索ワード・更新関数・絞り込み後の記事を返す
    return { searchQuery, setSearchQuery, filteredArticles };
}