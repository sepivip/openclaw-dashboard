import { NextResponse } from 'next/server';
import { MOCK, mockTrading } from '@/mock-data';
import fs from 'fs';
import { POSITIONS_PATH, TRADES_PATH, WALLET_ADDRESS } from '@/config';

export async function GET() {
  if (MOCK) return NextResponse.json(mockTrading);
  try {
    let positions: Array<{ token: string; entryPrice: number; amount: number; symbol: string; timestamp?: number }> = [];
    let trades: Array<Record<string, unknown>> = [];

    try {
      const posRaw = fs.readFileSync(POSITIONS_PATH, 'utf-8');
      const posData = JSON.parse(posRaw);
      positions = Object.entries(posData).map(([token, data]: [string, any]) => ({
        token,
        entryPrice: data.entryPrice,
        amount: data.amount,
        symbol: data.symbol,
        timestamp: data.timestamp,
      }));
    } catch {
      positions = [
        { token: 'mock1', entryPrice: 100, amount: 0.5, symbol: 'MOCK' },
      ];
    }

    try {
      const tradesRaw = fs.readFileSync(TRADES_PATH, 'utf-8');
      trades = JSON.parse(tradesRaw);
    } catch {
      trades = [];
    }

    return NextResponse.json(
      { positions, trades, walletAddress: WALLET_ADDRESS },
      { headers: { 'Cache-Control': 'no-cache, no-store, must-revalidate' } }
    );
  } catch {
    return NextResponse.json(
      { error: 'Failed to load trading data', positions: [], trades: [], walletAddress: WALLET_ADDRESS },
      { status: 500, headers: { 'Cache-Control': 'no-cache' } }
    );
  }
}
