import { NextRequest, NextResponse } from 'next/server';

// Placeholder for answer generation API
// In production, this would send to Claude API with a carefully crafted prompt

export async function POST(req: NextRequest) {
  try {
    const { questionId, profile, jd, companyInfo } = await req.json();
    
    if (!questionId || !profile || !jd) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Generate a mock prompt that users can copy to Claude/ChatGPT
    const prompt = `
Based on the following information, generate a professional interview answer:

Resume Profile:
${JSON.stringify(profile, null, 2)}

Job Description:
${JSON.stringify(jd, null, 2)}

Company Information:
${JSON.stringify(companyInfo, null, 2)}

Please provide:
1. English spoken version (conversational, 1.5-2 minutes)
2. Chinese outline version (natural, not machine-translated)

Make sure the answer is:
- Specific to the candidate's background
- Tailored to the job requirements
- Natural and authentic
- Professional but conversational
`;
    
    return NextResponse.json({
      questionId,
      prompt,
      message: 'Copy this prompt to Claude or ChatGPT for answer generation',
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
