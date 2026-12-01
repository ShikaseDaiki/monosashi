type Domain = {
  id: string
  name: string
  verticalAxisOptionId: string
  horizontalAxisOptionId: string
  items: Item[]
  createdAt: string
  updatedAt: string
}

type Item = {
  id: string
  name: string
  itemCategoryId: string
  domainId: string
  createdAt: string
  updatedAt: string
}