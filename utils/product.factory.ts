import { ProductDto } from '../dto/product-dto'

export function createDefaultProduct() {
  return new ProductDto('default-product', 100)
}

export function createProductToUpdate() {
  return new ProductDto('product-to-update', 100)
}

export function createUpdatedProduct() {
  return new ProductDto('updated-name', 200)
}

export function createProductToDelete() {
  return new ProductDto('product-to-delete', 150)
}

export function createInvalidProduct() {
  return new ProductDto('', -50)
}
