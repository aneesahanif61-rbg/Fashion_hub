// simulator = test payments (no real money). Live mode is added in Part D
export const EASYPAISA_MODE = process.env.EASYPAISA_MODE || "simulator";

// The simulator is never allowed on a production server
export const isSimulator = () =>
  EASYPAISA_MODE === "simulator" && process.env.NODE_ENV !== "production";