# Supabaseセットアップガイド

このドキュメントでは、newSShareアプリケーションで使用するSupabaseプロジェクトのセットアップ手順を説明します。

## 1. Supabaseプロジェクトの作成

1. [Supabase](https://supabase.com/)にアクセス
2. 「Start your project」をクリック
3. GitHubアカウントでサインイン
4. 「New Project」をクリック
5. プロジェクト名、データベースパスワード、リージョンを設定
6. 「Create new project」をクリック

## 2. データベーススキーマの設定

1. Supabaseダッシュボードの左サイドバーから「SQL Editor」を選択
2. 「New Query」をクリック
3. `supabase/schema.sql`の内容をコピー&ペーストして実行

これにより以下が作成されます:
- `profiles` テーブル: ユーザープロフィール
- `posts` テーブル: 記事投稿
- `comments` テーブル: コメント
- 各テーブルのRLSポリシー
- 必要なインデックス
- 新規ユーザー登録時のプロフィール自動作成トリガー

## 3. 認証設定

### メール認証の設定

1. 左サイドバーから「Authentication」→「Settings」を選択
2. 「Email Auth」セクションで以下を設定:
   - Enable email confirmations: 本番環境では有効化推奨
   - Secure email change: 有効化推奨

### Google OAuth（オプション）の設定

将来的にGoogle認証を追加する場合:

1. 左サイドバーから「Authentication」→「Providers」を選択
2. 「Google」を選択して有効化
3. Google Cloud Consoleで認証情報を取得して設定

## 4. APIキーの取得

1. 左サイドバーから「Settings」→「API」を選択
2. 以下の情報をコピー:
   - **Project URL**: `NEXT_PUBLIC_SUPABASE_URL`として使用
   - **anon public key**: `NEXT_PUBLIC_SUPABASE_ANON_KEY`として使用

## 5. 環境変数の設定

プロジェクトルートに `.env.local` ファイルを作成:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

## 6. データベース構造

### profiles テーブル

| カラム名 | 型 | 説明 |
|---------|-----|------|
| id | uuid | ユーザーID（主キー） |
| email | text | メールアドレス |
| display_name | text | 表示名（任意） |
| created_at | timestamp | 作成日時 |

### posts テーブル

| カラム名 | 型 | 説明 |
|---------|-----|------|
| id | uuid | 投稿ID（主キー） |
| user_id | uuid | 投稿者ID（外部キー） |
| url | text | 記事URL |
| title | text | 記事タイトル |
| description | text | 記事の説明 |
| image_url | text | サムネイル画像URL |
| created_at | timestamp | 投稿日時 |

### comments テーブル

| カラム名 | 型 | 説明 |
|---------|-----|------|
| id | uuid | コメントID（主キー） |
| post_id | uuid | 投稿ID（外部キー） |
| user_id | uuid | コメント投稿者ID（外部キー） |
| content | text | コメント内容 |
| created_at | timestamp | 投稿日時 |

## 7. Row Level Security (RLS) ポリシー

すべてのテーブルでRLSが有効化されており、以下のルールが適用されます:

### profiles
- すべてのユーザーが閲覧可能
- ユーザーは自分のプロフィールのみ作成・更新可能

### posts
- すべてのユーザーが閲覧可能
- 認証済みユーザーのみ投稿作成可能
- ユーザーは自分の投稿のみ更新・削除可能

### comments
- すべてのユーザーが閲覧可能
- 認証済みユーザーのみコメント投稿可能
- ユーザーは自分のコメントのみ更新・削除可能

## 8. 動作確認

1. 開発サーバーを起動: `npm run dev`
2. ブラウザで `http://localhost:3000` にアクセス
3. 新規登録を試す
4. ログイン後、記事を投稿してみる
5. コメントを投稿してみる

## トラブルシューティング

### "Failed to fetch OGP data" エラー

一部のWebサイトはCORSポリシーによりOGP情報の取得をブロックする場合があります。その場合はサーバーサイドでの取得が必要です（現在の実装で対応済み）。

### 認証エラー

- `.env.local`の環境変数が正しく設定されているか確認
- Supabaseプロジェクトの認証設定を確認
- ブラウザのキャッシュをクリアして再試行

### データベース接続エラー

- Project URLとAnon Keyが正しいか確認
- Supabaseプロジェクトが起動しているか確認
- インターネット接続を確認

## セキュリティのベストプラクティス

1. **環境変数の管理**
   - `.env.local`をGitにコミットしない
   - 本番環境では環境変数を安全に管理

2. **RLSポリシーの確認**
   - データベースへの直接アクセスを防ぐ
   - 適切な権限設定を維持

3. **認証の強化**
   - メール確認を有効化
   - 強力なパスワードポリシーを適用

## 参考リンク

- [Supabase公式ドキュメント](https://supabase.com/docs)
- [Row Level Securityガイド](https://supabase.com/docs/guides/auth/row-level-security)
- [Next.js with Supabase](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
