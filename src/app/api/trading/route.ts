import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const POSITIONS_PATH = 'E:\\GIT\\jupiter-swing-bot\\data\\positions.json';
const TRADES_PATH = 'E:\\GIT\\jupiter-swing-bot\\data\\trades.json';
const WALLET_ADDRESS = '6cKATXGVd8Fu49dejBBtUgya3Bgw9xXDtUSDQs8hBpT';

export async function GET() {
  try {
    let positions: Array<{ token: string; entryPrice: number; amount: number; symbol: string }> = [];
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
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to load trading data', positions: [], trades: [], walletAddress: WALLET_ADDRESS },
      { status: 500, headers: { 'Cache-Control': 'no-cache' } }
    );
  }
}
