import { test, expect } from '../fixtures/base.fixture';
import { ExcelReader } from '../utils/excelReader';
import { CartTestData } from '../utils/testDataInterfaces';

const excelReader = new ExcelReader('./test-data/AETestData.xlsx');
const testData = excelReader.getExecutableRows('Cart') as unknown as CartTestData[];

for (const data of testData) {
  test(`Cart - ${data.TestCase}`, async ({ productsPage, cartPage }) => {

    // Step 1: Go to products and add item
    await productsPage.goto();
    await productsPage.addProductToCartByIndex(Number(data.ProductId));

    // Step 2: Continue shopping or go to cart
    const modalVisible = await productsPage.isCartModalVisible();
    expect(modalVisible, `Cart modal not shown for ProductId: ${data.ProductId}`).toBe(true);

    await productsPage.viewCartFromModal();

    // Step 3: Validate cart
    const rowCount = await cartPage.getCartRowCount();
    expect(rowCount).toBeGreaterThan(0);

    const productName = await cartPage.getProductNameAtRow(1);
    expect(productName.trim()).toContain(data.ExpectedProductName.trim());

    const price = await cartPage.getProductPriceAtRow(1);
    expect(price.trim()).toBe(data.ExpectedPrice.trim());
  });
}
