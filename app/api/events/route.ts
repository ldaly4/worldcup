import { NextResponse } from 'next/server';
import { getEvents } from '../../../lib/api';

export async function GET() {
  const data = await getEvents();
  return NextResponse.json(data);
}
