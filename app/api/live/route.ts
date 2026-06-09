import { NextResponse } from 'next/server';
import { getLive } from '../../../lib/api';

export async function GET() {
  const data = await getLive();
  return NextResponse.json(data);
}
