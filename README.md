# newSShare - そのニュース、みんなで話そう。

ニュース記事を共有し、建設的な議論を行うコミュニティプラットフォームです。

## 🎯 コンセプト

インターネット上に溢れるニュース記事を起点に、ユーザー同士が知見を共有し、建設的な議論を行うためのコミュニティプラットフォーム。共有するコンテンツを「ニュース記事」に限定することで、情報のノイズを減らし、本質的な対話と学びの場を創出します。

## ✨ 主な機能

- **ユーザー認証**: メールアドレス/パスワードでの登録・ログイン
- **記事共有**: URLを入力するだけで自動的にOGP情報を取得して投稿
- **タイムライン**: 共有された記事を新着順で一覧表示
- **コメント機能**: 各記事に対して意見や感想を投稿・閲覧

## 🛠️ 技術スタック

- **フロントエンド**: Next.js 15 (App Router), React 18, TypeScript
- **スタイリング**: Tailwind CSS
- **バックエンド/認証/DB**: Supabase
- **OGP取得**: open-graph-scraper

## 📦 セットアップ手順

### 1. リポジトリのクローン

```bash
git clone <repository-url>
cd news_share
```

### 2. 依存関係のインストール

```bash
npm install
```

### 3. Supabaseプロジェクトの作成

1. [Supabase](https://supabase.com/)にアクセスし、新しいプロジェクトを作成
2. Project Settings > API から以下の情報を取得:
   - `Project URL`
   - `anon/public key`

### 4. データベースのセットアップ

Supabase SQL Editorで以下を実行（`supabase/schema.sql`の内容を使用）:

```sql
-- プロフィールテーブル
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  display_name text,
  created_at timestamp with time zone default now()
);

-- 投稿テーブル
create table posts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  url text not null,
  title text not null,
  description text,
  image_url text,
  created_at timestamp with time zone default now()
);

-- コメントテーブル
create table comments (
  id uuid default gen_random_uuid() primary key,
  post_id uuid references posts(id) on delete cascade not null,
  user_id uuid references profiles(id) on delete cascade not null,
  content text not null,
  created_at timestamp with time zone default now()
);

-- RLSポリシーの有効化
alter table profiles enable row level security;
alter table posts enable row level security;
alter table comments enable row level security;

-- プロフィールのポリシー
create policy "Profiles are viewable by everyone" on profiles for select using (true);
create policy "Users can insert their own profile" on profiles for insert with check (auth.uid() = id);
create policy "Users can update their own profile" on profiles for update using (auth.uid() = id);

-- 投稿のポリシー
create policy "Posts are viewable by everyone" on posts for select using (true);
create policy "Authenticated users can create posts" on posts for insert with check (auth.uid() = user_id);
create policy "Users can update their own posts" on posts for update using (auth.uid() = user_id);
create policy "Users can delete their own posts" on posts for delete using (auth.uid() = user_id);

-- コメントのポリシー
create policy "Comments are viewable by everyone" on comments for select using (true);
create policy "Authenticated users can create comments" on comments for insert with check (auth.uid() = user_id);
create policy "Users can update their own comments" on comments for update using (auth.uid() = user_id);
create policy "Users can delete their own comments" on comments for delete using (auth.uid() = user_id);
```

### 5. 環境変数の設定

`.env.local`ファイルを作成し、Supabaseの情報を設定:

```bash
cp .env.local.example .env.local
```

`.env.local`を編集:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 6. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

## 📁 プロジェクト構造

```
news_share/
├── app/                      # Next.js App Router
│   ├── api/                  # APIルート
│   │   ├── auth/            # 認証関連API
│   │   ├── posts/           # 投稿関連API
│   │   └── comments/        # コメント関連API
│   ├── posts/[id]/          # 記事詳細ページ
│   ├── login/               # ログインページ
│   ├── signup/              # 新規登録ページ
│   ├── layout.tsx           # ルートレイアウト
│   ├── page.tsx             # トップページ（タイムライン）
│   └── globals.css          # グローバルスタイル
├── components/              # Reactコンポーネント
│   ├── Header.tsx           # ヘッダー
│   ├── PostCard.tsx         # 投稿カード
│   ├── PostForm.tsx         # 投稿フォーム
│   ├── CommentList.tsx      # コメント一覧
│   ├── CommentForm.tsx      # コメント投稿フォーム
│   ├── LoginForm.tsx        # ログインフォーム
│   └── SignupForm.tsx       # 新規登録フォーム
├── lib/                     # ユーティリティ
│   └── supabase/           # Supabaseクライアント
│       ├── client.ts        # クライアントサイド
│       ├── server.ts        # サーバーサイド
│       └── middleware.ts    # ミドルウェア
├── types/                   # TypeScript型定義
│   └── database.ts          # データベース型定義
└── supabase/               # Supabaseスキーマ
    └── schema.sql          # データベーススキーマ
```

## 🚀 デプロイ

### Vercelへのデプロイ

1. GitHubにリポジトリをプッシュ
2. [Vercel](https://vercel.com/)にログイン
3. 新しいプロジェクトをインポート
4. 環境変数を設定:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. デプロイ

## 📝 使い方

### 新規登録

1. 画面右上の「新規登録」ボタンをクリック
2. メールアドレスとパスワードを入力
3. （任意）表示名を入力
4. 「登録する」ボタンをクリック

### 記事を共有

1. ログイン後、トップページに表示される投稿フォームにニュース記事のURLを入力
2. 「投稿する」ボタンをクリック
3. 自動的にOGP情報（タイトル、説明、画像）が取得され、タイムラインに表示されます

### コメントを投稿

1. タイムラインから記事カードをクリックして詳細ページへ移動
2. コメント入力フォームに意見や感想を入力
3. 「コメントする」ボタンをクリック

## 🔒 セキュリティ

- Supabase Row Level Security (RLS)を使用してデータアクセスを制御
- パスワードは自動的にハッシュ化されて保存
- 認証されたユーザーのみが投稿とコメントを作成可能

## 📄 ライセンス

MIT

## 🤝 コントリビューション

プルリクエストを歓迎します！大きな変更の場合は、まずissueを開いて変更内容を議論してください。
