type AxisOption = {
  id: string;
  name: string;
  isPositive: boolean;
};

type Domain = {
  id: string;
  name: string;
  verticalAxisOptionId: string;
  horizontalAxisOptionId: string;
  verticalAxisOption: AxisOption;
  horizontalAxisOption: AxisOption;
  items: Item[];
  createdAt: string;
  updatedAt: string;
};

type Item = {
  id: string;
  name: string;
  itemCategoryId: string;
  domainId: string;
  createdAt: string;
  updatedAt: string;
};

type ItemCategory = {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
};

type ItemPageParams = {
  params: Promise<{ id: string }>;
};
