import { NextRequest, NextResponse } from 'next/server';
import ogs from 'open-graph-scraper';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { url } = await request.json();

    if (!url) {
      return NextResponse.json(
        { error: 'URL is required' },
        { status: 400 }
      );
    }

    // OGP情報を取得
    const { result, error: ogsError } = await ogs({ url });

    if (ogsError) {
      return NextResponse.json(
        { error: 'Failed to fetch OGP data' },
        { status: 400 }
      );
    }

    const title = result.ogTitle || result.dcTitle || 'タイトルなし';
    const description = result.ogDescription || result.dcDescription || null;
    const imageUrl = result.ogImage?.[0]?.url || null;

    // 投稿をデータベースに保存
    const { data: post, error: insertError } = await supabase
      .from('posts')
      .insert({
        user_id: user.id,
        url,
        title,
        description,
        image_url: imageUrl,
      })
      .select()
      .single();

    if (insertError) {
      console.error('Insert error:', insertError);
      return NextResponse.json(
        { error: 'Failed to create post' },
        { status: 500 }
      );
    }

    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    console.error('Error creating post:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
