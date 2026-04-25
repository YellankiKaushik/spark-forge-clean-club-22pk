import { NextRequest, NextResponse } from 'next/server';
import { authMiddleware, getCurrentUserId } from 'lyzr-architect';

import getSchemeEnrollmentModel from '@/models/SchemeEnrollment';

export const dynamic = 'force-dynamic';

export const GET = authMiddleware(async (req: NextRequest) => {
  try {
    const Model = await getSchemeEnrollmentModel();
    const docs = await Model.find();
    return NextResponse.json({ success: true, data: docs });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
});

export const POST = authMiddleware(async (req: NextRequest) => {
  try {
    const body = await req.json();
    const Model = await getSchemeEnrollmentModel();
    const doc = await Model.create({ ...body, owner_user_id: getCurrentUserId() });
    return NextResponse.json({ success: true, data: doc });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
});

export const PUT = authMiddleware(async (req: NextRequest) => {
  try {
    const body = await req.json();
    const { id, ...update } = body;
    const Model = await getSchemeEnrollmentModel();
    const doc = await Model.findByIdAndUpdate(id, update, { new: true });
    return NextResponse.json({ success: true, data: doc });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
});
