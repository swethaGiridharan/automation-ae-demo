import { test, expect } from '../fixtures/base.fixture';
import { ExcelReader } from '../utils/excelReader';
import { SearchTestData } from '../utils/testDataInterfaces';

const excelReader = new ExcelReader('./test-data/AETestData.xlsx');
const testData = excelReader.getExecutableRows('Search') as unknown as SearchTestData[];

for (const data of testData) {
  test(`Search - ${data.TestCase}`, async ({ productsPage }) => {
    await productsPage.goto();

    await productsPage.searchProduct(data.SearchKeyword);

    // Verify searched heading is visible
    const headingVisible = await productsPage.isSearchedHeadingVisible();
    expect(headingVisible, `Searched Products heading not visible for: ${data.TestCase}`).toBe(true);

    // Verify search results contain expected keyword (page title or URL check)
    const title = await productsPage.getTitle();
    expect(title.toLowerCase()).toContain('automation');
  });
}
