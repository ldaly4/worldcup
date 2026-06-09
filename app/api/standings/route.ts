import { NextResponse } from 'next/server';
import { getStandings } from '../../../lib/api';

export async function GET() {
  const data = await getStandings();
  return NextResponse.json(data);
}
