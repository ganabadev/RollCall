export const verifyEmailTemplate = (verifyUrl: string) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light" />
  <title>Verify your RollCall account</title>
</head>

<body style="
  margin: 0;
  padding: 0;
  background-color: #f4f6fa;
  font-family: Arial, Helvetica, sans-serif;
">

  <table width="100%" cellpadding="0" cellspacing="0" border="0"
    style="background-color: #f4f6fa; padding: 40px 16px;">

    <tr>
      <td align="center">

        <table width="100%" cellpadding="0" cellspacing="0" border="0"
          style="
            max-width: 560px;
            background-color: #ffffff;
            border: 1px solid #e5e7eb;
            border-radius: 12px;
            overflow: hidden;
          ">

          <tr>
            <td align="center" style="padding: 30px 24px;">
              <h1 style="
                margin: 0;
                color: #2563eb;
                font-size: 28px;
                font-weight: 700;
                letter-spacing: -1px;
              ">
                RollCall
              </h1>

              <p style="
                margin: 8px 0 0;
                color: #6b7280;
                font-size: 13px;
              ">
                Smarter attendance management
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding: 0 32px;">
              <div style="height: 1px; background-color: #e5e7eb;"></div>
            </td>
          </tr>

          <tr>
            <td style="padding: 36px 32px;">

              <h2 style="
                margin: 0 0 16px;
                color: #111827;
                font-size: 23px;
                font-weight: 700;
                line-height: 1.4;
              ">
                Verify your email address
              </h2>

              <p style="
                margin: 0 0 16px;
                color: #4b5563;
                font-size: 15px;
                line-height: 1.7;
              ">
                Welcome to RollCall!
              </p>

              <p style="
                margin: 0;
                color: #4b5563;
                font-size: 15px;
                line-height: 1.7;
              ">
                Thank you for registering your institution with RollCall.
                To complete your registration and secure your account,
                please verify your email address by clicking the button below.
              </p>

              <table width="100%" cellpadding="0" cellspacing="0" border="0"
                style="margin: 32px 0;">
                <tr>
                  <td align="center">
                    <a href="${verifyUrl}"
                      style="
                        display: inline-block;
                        padding: 15px 32px;
                        background-color: #2563eb;
                        color: #ffffff;
                        font-size: 15px;
                        font-weight: 600;
                        text-decoration: none;
                        border-radius: 8px;
                      ">
                      Verify Email Address
                    </a>
                  </td>
                </tr>
              </table>

              <p style="
                margin: 0 0 10px;
                color: #6b7280;
                font-size: 13px;
                line-height: 1.6;
              ">
                If the button doesn't work, copy and paste the following link
                into your browser:
              </p>

              <p style="
                margin: 0;
                font-size: 13px;
                line-height: 1.6;
                word-break: break-all;
              ">
                <a href="${verifyUrl}"
                  style="color: #2563eb; text-decoration: underline;">
                  ${verifyUrl}
                </a>
              </p>

              <table width="100%" cellpadding="0" cellspacing="0" border="0"
                style="margin-top: 28px; background-color: #eff6ff; border-radius: 8px;">
                <tr>
                  <td style="padding: 14px 16px;">
                    <p style="
                      margin: 0;
                      color: #1e40af;
                      font-size: 13px;
                      line-height: 1.6;
                    ">
                      <strong>Important:</strong> This verification link
                      expires in 1 hour. Please complete your verification
                      before it expires.
                    </p>
                  </td>
                </tr>
              </table>

              <p style="
                margin: 28px 0 0;
                color: #6b7280;
                font-size: 13px;
                line-height: 1.6;
              ">
                If you didn't create a RollCall account, you can safely
                ignore this email.
              </p>

              <p style="
                margin: 24px 0 0;
                color: #374151;
                font-size: 14px;
                line-height: 1.6;
              ">
                Best regards,<br />
                <strong>The RollCall Team</strong>
              </p>

            </td>
          </tr>

          <tr>
            <td align="center"
              style="
                padding: 22px 24px;
                background-color: #f9fafb;
                border-top: 1px solid #e5e7eb;
              ">

              <p style="
                margin: 0 0 6px;
                color: #6b7280;
                font-size: 12px;
              ">
                RollCall — Smarter attendance management.
              </p>

              <p style="
                margin: 0;
                color: #9ca3af;
                font-size: 12px;
              ">
                &copy; ${new Date().getFullYear()} RollCall. All rights reserved.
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
