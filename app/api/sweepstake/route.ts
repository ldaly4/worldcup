import { NextResponse } from 'next/server';
import { getSweepstakeOverview } from '../../../lib/api';

export async function GET() {
  const data = await getSweepstakeOverview();
  return NextResponse.json(data);
}
