const otpStore = new Map<string, string>();

export const generateOTP = (mobile: string) => {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore.set(mobile, otp);

  console.log(`OTP for ${mobile} is ${otp}`); // Fake OTP (console)

  return otp;
};

export const verifyOTP = (mobile: string, otp: string) => {
  const storedOtp = otpStore.get(mobile);

  if (storedOtp === otp) {
    otpStore.delete(mobile);
    return true;
  }

  return false;
};
