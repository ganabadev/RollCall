export const resetPasswordTemplate = (resetUrl: string) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reset Your RollCall Password</title>
</head>

<body style="
  margin: 0;
  padding: 0;
  background-color: #f4f6fa;
  font-family: Arial, Helvetica, sans-serif;
">

  <table width="100%" cellpadding="0" cellspacing="0"
    style="background-color: #f4f6fa; padding: 30px 15px;">
    <tr>
      <td align="center">

        <table width="600" cellpadding="0" cellspacing="0"
          style="
            max-width: 600px;
            width: 100%;
            background-color: #ffffff;
            border-radius: 12px;
            overflow: hidden;
            border: 1px solid #e5e7eb;
          ">

          <!-- Header -->
          <tr>
            <td align="center" style="
              background-color: #2563eb;
              padding: 28px 20px;
            ">
              <h1 style="
                margin: 0;
                color: #ffffff;
                font-size: 30px;
                font-weight: 700;
                letter-spacing: -1px;
              ">
                RollCall
              </h1>

              <p style="
                margin: 8px 0 0;
                color: #dbeafe;
                font-size: 13px;
              ">
                Smart Attendance Management
              </p>
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td style="padding: 40px 35px;">

              <h2 style="
                margin: 0 0 18px;
                color: #111827;
                font-size: 24px;
                font-weight: 700;
              ">
                Reset your password
              </h2>

              <p style="
                margin: 0 0 18px;
                color: #4b5563;
                font-size: 15px;
                line-height: 1.8;
              ">
                We received a request to reset the password associated
                with your RollCall account.
              </p>

              <p style="
                margin: 0 0 25px;
                color: #4b5563;
                font-size: 15px;
                line-height: 1.8;
              ">
                If you made this request, click the button below to
                create a new password.
              </p>

              <!-- Reset Button -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding: 10px 0 30px;">
                    <a href="${resetUrl}" style="
                      display: inline-block;
                      background-color: #2563eb;
                      color: #ffffff;
                      padding: 15px 35px;
                      border-radius: 7px;
                      text-decoration: none;
                      font-size: 15px;
                      font-weight: 700;
                    ">
                      Reset Password
                    </a>
                  </td>
                </tr>
              </table>

              <p style="
                margin: 0 0 10px;
                color: #6b7280;
                font-size: 13px;
                line-height: 1.7;
              ">
                If the button doesn't work, copy and paste this link
                into your browser:
              </p>

              <p style="
                margin: 0;
                word-break: break-all;
                font-size: 13px;
                line-height: 1.7;
              ">
                <a href="${resetUrl}" style="color: #2563eb;">
                  ${resetUrl}
                </a>
              </p>

              <!-- Expiration Notice -->
              <table width="100%" cellpadding="0" cellspacing="0"
                style="margin-top: 30px;">
                <tr>
                  <td style="
                    background-color: #eff6ff;
                    border-left: 4px solid #2563eb;
                    padding: 15px;
                    border-radius: 4px;
                  ">
                    <p style="
                      margin: 0;
                      color: #1e40af;
                      font-size: 13px;
                      line-height: 1.7;
                    ">
                      <strong>Security notice:</strong> This password
                      reset link expires in 1 hour.
                    </p>
                  </td>
                </tr>
              </table>

              <p style="
                margin: 25px 0 0;
                color: #6b7280;
                font-size: 13px;
                line-height: 1.7;
              ">
                If you didn't request a password reset, you can safely
                ignore this email. Your password will remain unchanged.
              </p>

              <p style="
                margin: 25px 0 0;
                color: #4b5563;
                font-size: 14px;
                line-height: 1.7;
              ">
                Best regards,<br>
                <strong style="color: #111827;">The RollCall Team</strong>
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="
              background-color: #f9fafb;
              border-top: 1px solid #e5e7eb;
              padding: 22px 20px;
            ">
              <p style="
                margin: 0 0 8px;
                color: #6b7280;
                font-size: 13px;
              ">
                RollCall — Smart Attendance Management
              </p>

              <p style="
                margin: 0;
                color: #9ca3af;
                font-size: 12px;
              ">
                &copy; ${new Date().getFullYear()} RollCall.
                All rights reserved.
              </p>
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>
`;
