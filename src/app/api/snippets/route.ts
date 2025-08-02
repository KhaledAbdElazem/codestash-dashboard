import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Snippet from '@/models/Snippet';

// GET all snippets
export async function GET() {
  try {
    await dbConnect();
    const snippets = await Snippet.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: snippets });
  } catch (error) {
    console.error('Error fetching snippets:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch snippets' },
      { status: 500 }
    );
  }
}

// POST new snippet
export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    const body = await request.json();
    
    const { title, language, category, code, githubLink, markdownContent } = body;

    // Validate required fields
    if (!title || !language || !category || !code) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const snippet = await Snippet.create({
      title,
      language,
      category,
      code,
      githubLink: githubLink || undefined,
      markdownContent: markdownContent || undefined,
    });

    return NextResponse.json({ success: true, data: snippet }, { status: 201 });
  } catch (error: any) {
    console.error('Error creating snippet:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create snippet' },
      { status: 400 }
    );
  }
}
