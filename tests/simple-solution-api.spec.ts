import { expect, test } from '@playwright/test'
import { StatusCodes } from 'http-status-codes'
import {
  createDefaultProduct,
  createInvalidProduct,
  createProductToDelete,
  createProductToUpdate,
  createUpdatedProduct
} from '../utils/product.factory'

const baseUrl = 'https://backend.tallinn-learning.ee/products'
const headerWithValidKey = {
  'X-API-Key': 'my-secret-api-key',
}

test('should create product', async ({ request }) => {
  const requestBody = createDefaultProduct()

  const response = await request.post(baseUrl, {
    headers: headerWithValidKey,
    data: requestBody,
  })

  expect(response.status()).toBe(StatusCodes.OK)
})

test('should respond 400 for invalid product', async ({ request }) => {
  const requestBody = createInvalidProduct()

  const response = await request.post(baseUrl, {
    headers: headerWithValidKey,
    data: requestBody,
  })

  expect(response.status()).toBe(StatusCodes.BAD_REQUEST)
})

test('should reply 401 for invalid API key', async ({ request }) => {
  const requestBody = createDefaultProduct()
  const invalidHeader = { 'X-API-Key': 'wrong-key' }

  const response = await request.post(baseUrl, {
    headers: invalidHeader,
    data: requestBody,
  })

  expect(response.status()).toBe(StatusCodes.UNAUTHORIZED)
})

test('should get product by id', async ({ request }) => {
  const createResponse = await request.post(baseUrl, {
    headers: headerWithValidKey,
    data: createDefaultProduct(),
  })
  const productId = (await createResponse.json()).id

  const getResponse = await request.get(`${baseUrl}/${productId}`, {
    headers: headerWithValidKey,
  })
  const responseBodyJson = await getResponse.json()

  expect(responseBodyJson.id).toBe(productId)
})

test('should update product successfully', async ({ request }) => {
  const createResponse = await request.post(baseUrl, {
    headers: headerWithValidKey,
    data: createProductToUpdate(),
  })
  const productId = (await createResponse.json()).id

  const updateResponse = await request.put(`${baseUrl}/${productId}`, {
    headers: headerWithValidKey,
    data: createUpdatedProduct(),
  })

  expect(updateResponse.status()).toBe(StatusCodes.OK)
})

test('should respond 400 for PUT with invalid data', async ({ request }) => {
  const createResponse = await request.post(baseUrl, {
    headers: headerWithValidKey,
    data: createProductToUpdate(),
  })
  const productId = (await createResponse.json()).id

  const updateResponse = await request.put(`${baseUrl}/${productId}`, {
    headers: headerWithValidKey,
    data: createInvalidProduct(),
  })

  expect(updateResponse.status()).toBe(StatusCodes.BAD_REQUEST)
})

test('should delete product successfully', async ({ request }) => {
  const createResponse = await request.post(baseUrl, {
    headers: headerWithValidKey,
    data: createProductToDelete(),
  })
  const productId = (await createResponse.json()).id

  const deleteResponse = await request.delete(`${baseUrl}/${productId}`, {
    headers: headerWithValidKey,
  })

  expect([StatusCodes.NO_CONTENT, StatusCodes.OK]).toContain(deleteResponse.status())
})

test('should respond 400 for DELETE non-existing product', async ({ request }) => {
  const deleteResponse = await request.delete(`${baseUrl}/non-existing-id`, {
    headers: headerWithValidKey,
  })

  expect(deleteResponse.status()).toBe(StatusCodes.BAD_REQUEST)
})
