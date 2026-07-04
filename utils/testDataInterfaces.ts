// ─── Login Test Data ─────────────────────────────────────────────────────────
export interface LoginTestData {
  Execute: string;
  TestCase: string;
  Email: string;
  Password: string;
  ExpectedResult: string;
}

// ─── Search Test Data ─────────────────────────────────────────────────────────
export interface SearchTestData {
  Execute: string;
  TestCase: string;
  SearchKeyword: string;
  ExpectedResultContains: string;
}

// ─── Cart Test Data ────────────────────────────────────────────────────────────
export interface CartTestData {
  Execute: string;
  TestCase: string;
  ProductId: number;
  ExpectedProductName: string;
  ExpectedPrice: string;
}

// ─── Signup Test Data ─────────────────────────────────────────────────────────
export interface SignupTestData {
  Execute: string;
  TestCase: string;
  Name: string;
  Email: string;
  ExpectedResult: string;
}
