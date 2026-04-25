import { NextRequest, NextResponse } from 'next/server';
import { authMiddleware, getCurrentUserId } from 'lyzr-architect';

import getFarmerProfileModel from '@/models/FarmerProfile';

export const dynamic = 'force-dynamic';

export const GET = authMiddleware(async (req: NextRequest) => {
  try {
    const Model = await getFarmerProfileModel();
    const docs = await Model.find();
    return NextResponse.json({ success: true, data: docs });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
});

export const POST = authMiddleware(async (req: NextRequest) => {
  try {
    const body = await req.json();
    const Model = await getFarmerProfileModel();
    const userId = getCurrentUserId();
    const doc = await Model.create({ ...body, user_id: userId, owner_user_id: userId });
    return NextResponse.json({ success: true, data: doc });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
});

export const PUT = authMiddleware(async (req: NextRequest) => {
  try {
    const body = await req.json();
    const { id, ...update } = body;
    const Model = await getFarmerProfileModel();
    const doc = await Model.findByIdAndUpdate(id, update, { new: true });
    return NextResponse.json({ success: true, data: doc });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
});

export const DELETE = authMiddleware(async (req: NextRequest) => {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    const Model = await getFarmerProfileModel();
    await Model.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
});
