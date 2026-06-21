// POST /api/auth — simple password authentication
export async function POST(request) {
  const { password } = await request.json();
  const correctPassword = process.env.LOGIN_PASSWORD || 'trading2026';
  
  if (password === correctPassword) {
    // Create a simple session token
    const token = Buffer.from(`authenticated:${Date.now()}`).toString('base64');
    return Response.json({ success: true, token });
  }
  
  return Response.json({ success: false, error: 'Wrong password' }, { status: 401 });
}
