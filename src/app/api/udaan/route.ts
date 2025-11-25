import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const endpoint = searchParams.get('endpoint');
  const beneficiaryId = searchParams.get('beneficiaryId');

  switch (endpoint) {
    case 'credit-score':
      return NextResponse.json({
        beneficiaryId,
        riskScore: 72,
        incomeScore: 68,
        compositeScore: 70,
        category: 'Normal Lending',
        explanations: [
          { factor: 'Utility Payment Consistency', impact: 'Positive', weight: 0.25 },
          { factor: 'Mobile Recharge Frequency', impact: 'Positive', weight: 0.20 },
          { factor: 'EMI History', impact: 'Neutral', weight: 0.30 },
          { factor: 'Income Verification', impact: 'Positive', weight: 0.25 }
        ]
      });

    case 'applications':
      return NextResponse.json({
        applications: [
          { id: 'BEN001', name: 'Rajesh Kumar', score: 72, category: 'Normal Lending', status: 'Pending', risk: 'Low' },
          { id: 'BEN002', name: 'Priya Sharma', score: 85, category: 'Priority Lending', status: 'Approved', risk: 'Very Low' }
        ]
      });

    default:
      return NextResponse.json({ error: 'Invalid endpoint' }, { status: 400 });
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { action, beneficiaryId } = body;

  switch (action) {
    case 'rescore':
      return NextResponse.json({
        success: true,
        message: 'Re-scoring initiated',
        newScore: Math.floor(Math.random() * 100),
        beneficiaryId
      });

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  }
}