import { NextRequest, NextResponse } from 'next/server'
import { FRAME_CONFIG } from '@/lib/constants'

export async function GET() {
  return NextResponse.json({
    message: 'EcoStyle Frame API',
    version: '1.0.0',
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { untrustedData, trustedData } = body

    // Validate frame data
    if (!untrustedData || !trustedData) {
      return NextResponse.json(
        { error: 'Invalid frame data' },
        { status: 400 }
      )
    }

    const buttonIndex = untrustedData.buttonIndex
    const fid = untrustedData.fid

    // Handle different button actions
    switch (buttonIndex) {
      case 1:
        // "Discover Sustainable Fashion" button
        return new NextResponse(
          `<!DOCTYPE html>
          <html>
            <head>
              <meta property="fc:frame" content="vNext" />
              <meta property="fc:frame:image" content="${FRAME_CONFIG.baseUrl}/images/style-quiz-frame.png" />
              <meta property="fc:frame:button:1" content="Take Style Quiz" />
              <meta property="fc:frame:button:1:action" content="post" />
              <meta property="fc:frame:button:2" content="Browse Items" />
              <meta property="fc:frame:button:2:action" content="post" />
              <meta property="fc:frame:post_url" content="${FRAME_CONFIG.baseUrl}/api/frame/quiz" />
              <title>EcoStyle - Style Quiz</title>
            </head>
            <body>
              <h1>EcoStyle Style Quiz</h1>
              <p>Discover your sustainable fashion style!</p>
            </body>
          </html>`,
          {
            status: 200,
            headers: {
              'Content-Type': 'text/html',
            },
          }
        )

      default:
        return NextResponse.json(
          { error: 'Invalid button index' },
          { status: 400 }
        )
    }
  } catch (error) {
    console.error('Frame API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
