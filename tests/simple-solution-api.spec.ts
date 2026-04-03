import { expect, test } from '@playwright/test'

import { StatusCodes } from 'http-status-codes'
import { ProductDto } from '../dto/product-dto'

const baseUrl = 'https://backend.tallinn-learning.ee/products'

test('should create product ', async ({ request }) => {
  const requestBody = new ProductDto('playwright-product', 555)

  // lets define a header for X-Api-Key
  const header = {
    'X-API-Key': 'my-secret-api-key',
  }

  // Send a POST request to the server
  const response = await request.post(baseUrl, {
    headers: header,
    data: requestBody,
  })

  const statusCode = response.status()
  expect(statusCode).toBe(StatusCodes.OK)
})

test('should reply 401 gor invalid api-key  ', async ({ request }) => {
  const requestBody = new ProductDto('playwright-product', 555)

  // lets define a header for X-Api-Key
  const header = {
    'X-API-Key': 'my-key',
  }

  // Send a POST request to the server
  const response = await request.post(baseUrl, {
    headers: header,
    data: requestBody,
  })

  const statusCode = response.status()
  expect(statusCode).toBe(StatusCodes.UNAUTHORIZED)
})
