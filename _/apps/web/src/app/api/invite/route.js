export async function POST(request) {
  try {
    const { email, childName, childId } = await request.json();

    if (!email || !childName) {
      return Response.json(
        { error: "Email and child name are required" },
        { status: 400 },
      );
    }

    // Construct the invitation link
    // In a real app, this would be a deep link or a web link to the child's view
    const appUrl = process.env.APP_URL || "https://screentime.anything.com";
    const inviteLink = `${appUrl}/child/${childId}`;

    const response = await fetch(
      `${process.env.APP_URL}/api/integrations/resend`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: email,
          subject: `Invitation for ${childName} to join ScreenTime`,
          from: "ScreenTime <onboarding@resend.dev>",
          html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
            <h1 style="color: #8E6FFF; text-align: center;">Hi ${childName}!</h1>
            <p style="font-size: 16px; line-height: 1.5; color: #333;">You've been invited to join ScreenTime. You can track your tasks and earn screen time rewards!</p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="${inviteLink}" style="display: inline-block; padding: 14px 28px; background-color: #8E6FFF; color: white; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px;">Open ScreenTime</a>
            </div>
            <p style="font-size: 14px; color: #666; text-align: center;">If the button doesn't work, copy and paste this link:<br>${inviteLink}</p>
          </div>
        `,
        }),
      },
    );

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Failed to send email: ${error}`);
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Invitation error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}
