const XLSX = require('xlsx');
const path = require('path');
const fs = require('fs');

// ─── Login Sheet Data ────────────────────────────────────────────────────────
const loginData = [
  { Execute: 'Y', TestCase: 'TC_Login_01_ValidCredentials',   Email: 'testuser@demo.com',  Password: 'Test@1234',  ExpectedResult: 'LoginSuccess' },
  { Execute: 'Y', TestCase: 'TC_Login_02_InvalidPassword',    Email: 'testuser@demo.com',  Password: 'WrongPass',  ExpectedResult: 'LoginFail'    },
  { Execute: 'Y', TestCase: 'TC_Login_03_InvalidEmail',       Email: 'wrong@email.com',    Password: 'Test@1234',  ExpectedResult: 'LoginFail'    },
  { Execute: 'N', TestCase: 'TC_Login_04_EmptyCredentials',   Email: '',                   Password: '',           ExpectedResult: 'LoginFail'    },
];

// ─── Search Sheet Data ───────────────────────────────────────────────────────
const searchData = [
  { Execute: 'Y', TestCase: 'TC_Search_01_SearchTshirt',     SearchKeyword: 'Tshirt',   ExpectedResultContains: 'Tshirt' },
  { Execute: 'Y', TestCase: 'TC_Search_02_SearchDress',      SearchKeyword: 'Dress',    ExpectedResultContains: 'Dress'  },
  { Execute: 'Y', TestCase: 'TC_Search_03_SearchJeans',      SearchKeyword: 'Jeans',    ExpectedResultContains: 'Jeans'  },
  { Execute: 'N', TestCase: 'TC_Search_04_SearchInvalidItem', SearchKeyword: 'XYZABC123', ExpectedResultContains: ''     },
];

// ─── Cart Sheet Data ─────────────────────────────────────────────────────────
const cartData = [
  { Execute: 'Y', TestCase: 'TC_Cart_01_AddBlueTop',       ProductId: 1,  ExpectedProductName: 'Blue Top',    ExpectedPrice: 'Rs. 500' },
  { Execute: 'Y', TestCase: 'TC_Cart_02_AddMenTshirt',     ProductId: 2,  ExpectedProductName: 'Men Tshirt',  ExpectedPrice: 'Rs. 400' },
  { Execute: 'N', TestCase: 'TC_Cart_03_AddSleevelessDress', ProductId: 3, ExpectedProductName: 'Sleeveless Dress', ExpectedPrice: 'Rs. 1000' },
];

// ─── Signup Sheet Data ───────────────────────────────────────────────────────
const signupData = [
  { Execute: 'Y', TestCase: 'TC_Signup_01_NewUser',         Name: 'Test User One',  Email: 'newuser1@test.com',   ExpectedResult: 'SignupSuccess' },
  { Execute: 'N', TestCase: 'TC_Signup_02_ExistingEmail',   Name: 'Test User Two',  Email: 'testuser@demo.com',   ExpectedResult: 'SignupFail'    },
];

// ─── Build Workbook ───────────────────────────────────────────────────────────
const wb = XLSX.utils.book_new();

XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(loginData),  'Login');
XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(searchData), 'Search');
XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(cartData),   'Cart');
XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(signupData), 'Signup');

const outputPath = path.join(__dirname, '..', 'test-data', 'AETestData.xlsx');
XLSX.writeFile(wb, outputPath);

console.log(`✅ AETestData.xlsx created at: ${outputPath}`);
