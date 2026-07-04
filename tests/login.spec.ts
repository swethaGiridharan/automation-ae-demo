import { test, expect } from '../fixtures/base.fixture';
import { ExcelReader } from '../utils/excelReader';
import { LoginTestData } from '../utils/testDataInterfaces';

const excelReader = new ExcelReader('./test-data/AETestData.xlsx');
const testData = excelReader.getExecutableRows('Login') as unknown as LoginTestData[];

for (const data of testData) {
  test(`Login - ${data.TestCase}`, async ({ loginPage }) => {
    await loginPage.goto();

    await loginPage.login(data.Email, data.Password);

    if (data.ExpectedResult === 'LoginSuccess') {
      const loggedIn = await loginPage.isLoggedIn();
      expect(loggedIn, `Expected user to be logged in for: ${data.TestCase}`).toBe(true);

      const username = await loginPage.getLoggedInUsername();
      expect(username.length).toBeGreaterThan(0);

      // Logout after success
      await loginPage.logout();

    } else if (data.ExpectedResult === 'LoginFail') {
      const errorVisible = await loginPage.isLoginErrorVisible();
      expect(errorVisible, `Expected login error for: ${data.TestCase}`).toBe(true);
    }
  });
}
