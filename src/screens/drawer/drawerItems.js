export const driverItems = [
  {
    text: "Parking History",
    navigateTo: "ParkingHistory",
    image: require("../../../assets/parking-history-white.png"),
  },
  {
    text: "Terms & Conditions",
    navigateTo: "TermsAndCondition",
    image: require("../../../assets/terms-white.png"),
  },
  {
    text: "Privacy Policy",
    navigateTo: "PrivacyPolicyScreen",
    image: require("../../../assets/privacy-policy-white.png"),
  },
  {
    text: "Help",
    navigateTo: "HelpScreen",
    image: require("../../../assets/help-white.png"),
  },
];

export const ownerItems = [
  {
    text: "Dashboard",
    navigateTo: "OwnerDashboard",
    image: require("../../../assets/dashboard.png"),
  },
  {
    text: "My Profile",
    navigateTo: "MyProfile",
    image: require("../../../assets/user-white.png"),
    children: [
      {
        text: "Personal Info",
        navigateTo: "MyProfile",
      },
      {
        text: "Address",
        navigateTo: "MyProfile",
      },
      {
        text: "Car Size",
        navigateTo: "MyProfile",
      },
    ],
  },
  {
    text: "Time Slot",
    navigateTo: "TimeSlot",
    image: require("../../../assets/time-slot-white.png"),
  },
  {
    text: "Add Bank Details",
    navigateTo: "AddBankDetails",
    image: require("../../../assets/museum-white.png"),
  },
  {
    text: "Withdraw Funds",
    navigateTo: "WithdrawFunds",
    image: require("../../../assets/atm-machine-white.png"),
  },
  {
    text: "Referral Transactions",
    navigateTo: "ReferralFunds",
    image: require("../../../assets/atm-machine-white.png"),
  },
  {
    text: "Drivers",
    navigateTo: "Drivers",
    image: require("../../../assets/seatbelt-white.png"),
  },
  {
    text: "Change Password",
    navigateTo: "OwnerChangePassword",
    image: require("../../../assets/change-password.png"),
  },
  {
    text: "Terms & Conditions",
    navigateTo: "TermsAndCondition",
    image: require("../../../assets/terms-white.png"),
  },
  {
    text: "Privacy Policy",
    navigateTo: "PrivacyPolicyScreen",
    image: require("../../../assets/privacy-policy-white.png"),
  },
  {
    text: "Help",
    navigateTo: "HelpScreen",
    image: require("../../../assets/help-white.png"),
  },
];
