import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Snippet from '@/models/Snippet';
import mongoose from 'mongoose';

// GET snippet by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    await dbConnect();

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid snippet ID' },
        { status: 400 }
      );
    }

    const snippet = await Snippet.findById(id);
    
    if (!snippet) {
      return NextResponse.json(
        { success: false, error: 'Snippet not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: snippet });
  } catch (error) {
    console.error('Error fetching snippet:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch snippet' },
      { status: 500 }
    );
  }
}

// PUT update snippet by ID
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    await dbConnect();
    const body = await request.json();

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid snippet ID' },
        { status: 400 }
      );
    }

    const { title, language, category, code, githubLink, markdownContent } = body;

    // Validate required fields
    if (!title || !language || !category || !code) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const snippet = await Snippet.findByIdAndUpdate(
      id,
      {
        title,
        language,
        category,
        code,
        githubLink: githubLink || undefined,
        markdownContent: markdownContent || undefined,
      },
      { new: true, runValidators: true }
    );

    if (!snippet) {
      return NextResponse.json(
        { success: false, error: 'Snippet not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: snippet });
  } catch (error: any) {
    console.error('Error updating snippet:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update snippet' },
      { status: 400 }
    );
  }
}

// DELETE snippet by ID
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    await dbConnect();

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid snippet ID' },
        { status: 400 }
      );
    }

    const snippet = await Snippet.findByIdAndDelete(id);

    if (!snippet) {
      return NextResponse.json(
        { success: false, error: 'Snippet not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, message: 'Snippet deleted successfully' });
  } catch (error) {
    console.error('Error deleting snippet:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete snippet' },
      { status: 500 }
    );
  }
}
