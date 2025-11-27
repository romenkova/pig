interface EmailTemplateProps {
  otp: string;
}

export function OtpEmailTemplate({ otp }: EmailTemplateProps) {
  return (
    <div>
      <h1>Code: {otp}</h1>
    </div>
  );
}
