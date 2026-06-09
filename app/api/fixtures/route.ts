import { NextResponse } from 'next/server';
import { getFixtures } from '../../../lib/api';

export async function GET() {
  const data = await getFixtures();
  return NextResponse.json(data);
}
